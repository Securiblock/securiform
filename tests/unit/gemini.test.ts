import { beforeEach, describe, expect, it, vi } from "vitest";
import { GEMINI_MODEL, appelerGemini } from "@/lib/gemini";

const OPTIONS = { delaiTotalMs: 1500, delaiEssaiMs: 1000 };

function reponse(statut: number, corps: object = {}) {
  return new Response(JSON.stringify(corps), { status: statut });
}

function texte(parts: object[], finishReason = "STOP") {
  return reponse(200, { candidates: [{ finishReason, content: { parts } }] });
}

// Modèle appelé par chaque requête, dans l'ordre.
function modelesAppeles(fetchMock: ReturnType<typeof vi.fn>): string[] {
  return fetchMock.mock.calls.map(([url]) => String(url).match(/models\/([^:]+):/)?.[1] ?? "?");
}

describe("appelerGemini", () => {
  beforeEach(() => {
    vi.stubEnv("GEMINI_API_KEY", "cle");
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  it("modèle principal surchargé (503) → réponse d'un modèle de secours", async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce(reponse(503)).mockResolvedValueOnce(texte([{ text: "Bonjour" }]));
    vi.stubGlobal("fetch", fetchMock);

    expect(await appelerGemini({}, OPTIONS)).toBe("Bonjour");
    const [premier, second] = modelesAppeles(fetchMock);
    expect(premier).toBe(GEMINI_MODEL);
    expect(second).not.toBe(GEMINI_MODEL);
  });

  it("autre erreur (clé invalide…) → échec immédiat, sans autre modèle", async () => {
    const fetchMock = vi.fn().mockResolvedValue(reponse(400, { error: { message: "API key not valid" } }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(appelerGemini({}, OPTIONS)).rejects.toThrow("Échec de l'appel à Gemini (400)");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("tous les modèles surchargés jusqu'au délai → message clair", async () => {
    const fetchMock = vi.fn().mockImplementation(async () => reponse(503));
    vi.stubGlobal("fetch", fetchMock);

    await expect(appelerGemini({}, OPTIONS)).rejects.toThrow("Gemini est indisponible en ce moment (503)");
    // Un tour complet, chaque modèle une seule fois : la pause avant le tour
    // suivant dépasserait le délai.
    const modeles = modelesAppeles(fetchMock);
    expect(modeles.length).toBeGreaterThan(1);
    expect(new Set(modeles).size).toBe(modeles.length);
  });

  it("ignore la réflexion du modèle et ne garde que la réponse", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(texte([{ text: "je réfléchis", thought: true }, { text: "Réponse" }])));
    expect(await appelerGemini({}, OPTIONS)).toBe("Réponse");
  });

  it("réponse tronquée (MAX_TOKENS) → erreur plutôt qu'un texte coupé", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(texte([{ text: '{"title": "Début' }], "MAX_TOKENS")));
    await expect(appelerGemini({}, OPTIONS)).rejects.toThrow("tronquée (MAX_TOKENS)");
  });
});
