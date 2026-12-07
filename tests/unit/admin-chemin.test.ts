import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import { CHEMIN_ADMIN } from "@/lib/admin";

// Garde-fou sur l'adresse secrète de l'admin (lib/admin.ts). Elle est écrite à
// trois endroits qui doivent concorder : si le dossier change sans le matcher de
// proxy.ts, l'admin se retrouve en ligne sans mot de passe.

const RACINE = join(__dirname, "..", "..");

function fichiersSource(dossier: string): string[] {
  return readdirSync(dossier).flatMap((nom) => {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) return nom === "node_modules" ? [] : fichiersSource(chemin);
    return /\.tsx?$/.test(chemin) ? [chemin] : [];
  });
}

describe("adresse de l'admin", () => {
  it("est longue et imprévisible", () => {
    expect(CHEMIN_ADMIN).toMatch(/^\/[a-z0-9-]{30,}$/);
  });

  it("correspond au dossier app/(admin)", () => {
    expect(readdirSync(join(RACINE, "app", "(admin)"))).toEqual([CHEMIN_ADMIN.slice(1)]);
  });

  it("est protégée par le mot de passe de proxy.ts", () => {
    const proxy = readFileSync(join(RACINE, "proxy.ts"), "utf8");
    const matcher = proxy.slice(proxy.indexOf("matcher:"), proxy.indexOf("]", proxy.indexOf("matcher:")));
    expect(matcher).toContain(`"${CHEMIN_ADMIN}/:path*"`);
  });

  it("n'est importée que par l'admin et le code serveur", () => {
    // Importée ailleurs (un composant du site public…), elle partirait dans le
    // JavaScript envoyé aux visiteurs.
    const autorises = ["lib/blog/auto-generate.ts", "tests/unit/admin-chemin.test.ts"];
    const importeurs = ["app", "components", "lib", "tests"]
      .flatMap((dossier) => fichiersSource(join(RACINE, dossier)))
      .map((chemin) => relative(RACINE, chemin).replaceAll("\\", "/"))
      .filter((fichier) => /from "(@\/lib|\.\.?)\/admin"/.test(readFileSync(join(RACINE, fichier), "utf8")));
    expect(importeurs.filter((f) => !f.startsWith("app/(admin)/") && !autorises.includes(f))).toEqual([]);
  });
});
