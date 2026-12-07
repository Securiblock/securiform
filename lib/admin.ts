// Adresse de l'admin du blog. Volontairement longue et imprévisible, pour que les
// robots qui testent /admin, /wp-admin… ne la trouvent pas. Le mot de passe
// (proxy.ts) reste la vraie protection.
//
// Pour la changer, modifier ensemble (tests/unit/admin-chemin.test.ts vérifie
// qu'ils concordent) :
// - cette constante ;
// - le nom du dossier app/(admin)/… ;
// - le matcher de proxy.ts (Next n'y accepte qu'une chaîne écrite en dur).
//
// À n'importer que depuis l'admin et le code serveur : un composant du site public
// qui l'importerait publierait l'adresse dans le JavaScript envoyé aux visiteurs
// (voir lib/espace-admin.ts). Ne pas la mettre non plus dans robots.txt.
export const CHEMIN_ADMIN = "/gestion-kr7m4zu76mqmxj35dij7msiqydbcgye5";
