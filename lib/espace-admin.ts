import { useSelectedLayoutSegment } from "next/navigation";

// Vrai sur les pages de l'admin, rangées dans le groupe de routes app/(admin).
// Sert au header, au footer, au chat et à la bannière cookies pour s'effacer dans
// l'admin. On teste le groupe et non l'adresse : l'adresse de l'admin est secrète
// (lib/admin.ts) et ce code part dans le JavaScript de toutes les pages publiques.
export function useEspaceAdmin(): boolean {
  return useSelectedLayoutSegment() === "(admin)";
}
