// Page de remerciement de fin d'année 2026, réservée aux clients (lien envoyé par e-mail).
// Adresse : /message-noel — la page est servie telle quelle, hors de la mise en page du site
// (ni menu ni pied de page), et n'est pas référencée par les moteurs de recherche.
import html from './_html.js';

export function GET() {
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'Cache-Control': 'public, max-age=0, must-revalidate'
    }
  });
}
