// Appel à l'API Gemini, commun au chatbot (lib/chatbot/gemini-chat.ts) et au
// blog (lib/blog/gemini.ts).

// Modèle principal. Si Google le retire, le changer ici ou via GEMINI_MODEL dans
// .env.local (voir https://ai.google.dev/gemini-api/docs/models).
export const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";

// Modèles de secours, essayés dans l'ordre quand le précédent ne répond pas. Les
// alias « -latest » suivent la version courante de Google : ils survivent aux
// retraits de modèles.
const MODELES_SECOURS = ["gemini-flash-lite-latest", "gemini-3.6-flash", "gemini-3.5-flash", "gemini-flash-latest"];

// Réponses pour lesquelles un autre modèle a ses chances : surcharge (503),
// quota du modèle épuisé (429), erreur interne passagère (500), modèle retiré (404).
const STATUTS_MODELE_SUIVANT = new Set([404, 429, 500, 503]);

const PAUSE_MAX_MS = 15_000;

type Options = {
  // Premier modèle essayé (par défaut GEMINI_MODEL), avant les modèles de secours.
  modele?: string;
  // Temps maximal passé à essayer les modèles, et temps maximal par essai.
  delaiTotalMs: number;
  delaiEssaiMs: number;
};

type ReponseGemini = {
  candidates?: { finishReason?: string; content?: { parts?: { text?: string; thought?: boolean }[] } }[];
};

// Un modèle Gemini répond régulièrement 503 « high demand » pendant quelques
// minutes alors que les autres vont bien. On passe donc au modèle suivant ; après
// un tour complet sans réponse, on attend de plus en plus longtemps (2 s, 4 s,
// 8 s… 15 s au plus) avant de refaire un tour, jusqu'au délai total. Les autres
// erreurs (clé invalide, requête refusée…) échouent tout de suite.
export async function appelerGemini(
  corps: object,
  { modele: premier = GEMINI_MODEL, delaiTotalMs, delaiEssaiMs }: Options
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY manquante. Ajoutez-la dans .env.local.");
  }

  const modeles = [...new Set([premier, ...MODELES_SECOURS])];
  const body = JSON.stringify(corps);
  const echeance = Date.now() + delaiTotalMs;
  let derniereErreur = "Gemini n'a pas répondu à temps.";

  for (let essai = 0; ; essai++) {
    if (essai > 0 && essai % modeles.length === 0) {
      const tour = essai / modeles.length;
      const pause = Math.min(2000 * 2 ** (tour - 1), PAUSE_MAX_MS);
      if (Date.now() + pause > echeance - 1000) break;
      await new Promise((r) => setTimeout(r, pause));
    }
    if (Date.now() > echeance - 1000) break;

    const modele = modeles[essai % modeles.length];
    let reponse: Response;
    try {
      reponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${modele}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
          signal: AbortSignal.timeout(Math.min(delaiEssaiMs, echeance - Date.now())),
        }
      );
    } catch {
      derniereErreur = `Gemini (${modele}) n'a pas répondu à temps.`;
      continue;
    }

    if (STATUTS_MODELE_SUIVANT.has(reponse.status)) {
      await reponse.body?.cancel().catch(() => {});
      console.warn(`Gemini : ${modele} indisponible (${reponse.status}), essai d'un autre modèle.`);
      derniereErreur = `Gemini est indisponible en ce moment (${reponse.status}) sur tous les modèles essayés. Réessayez dans quelques minutes.`;
      continue;
    }

    if (!reponse.ok) {
      const errorBody = await reponse.text().catch(() => "");
      throw new Error(`Échec de l'appel à Gemini (${reponse.status}). ${errorBody.slice(0, 300)}`);
    }

    return texteDe(await reponse.json());
  }

  throw new Error(derniereErreur);
}

// Texte de la réponse, sans la « réflexion » des modèles qui en ont une.
function texteDe(data: ReponseGemini): string {
  const candidat = data?.candidates?.[0];
  const texte = candidat?.content?.parts
    ?.filter((p) => !p.thought)
    .map((p) => p.text ?? "")
    .join("");
  if (!texte?.trim() || candidat?.finishReason === "MAX_TOKENS") {
    throw new Error(
      `Réponse Gemini vide, bloquée ou tronquée (${candidat?.finishReason ?? "inconnu"}). Réessayez, au besoin avec une description différente.`
    );
  }
  return texte.trim();
}
