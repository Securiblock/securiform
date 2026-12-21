// Vérifie le code à 4 chiffres d'un client et renvoie sa fiche (prénom, nom, société, tutoiement).
// POST /message-noel/code  avec  { "code": "3004" }
//   200 { ok: true, fiche }   404 { ok: false }   429 trop d'essais depuis la même adresse IP
import CLIENTS from '../_clients.js';

const FENETRE = 10 * 60 * 1000; // 10 minutes
const ESSAIS_MAX = 12;          // mauvais codes autorisés par adresse IP et par fenêtre
const essais = new Map();       // adresse IP -> { debut, n }

const SANS_CACHE = { 'Cache-Control': 'no-store' };
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

function adresseIp(req) {
  const fwd = req.headers.get('x-forwarded-for');
  return (fwd ? fwd.split(',')[0] : req.headers.get('x-real-ip') || 'inconnue').trim();
}

export async function POST(req) {
  const ip = adresseIp(req);
  const now = Date.now();
  if (essais.size > 5000) {
    for (const [k, v] of essais) if (now - v.debut > FENETRE) essais.delete(k);
  }
  let e = essais.get(ip);
  if (!e || now - e.debut > FENETRE) {
    e = { debut: now, n: 0 };
    essais.set(ip, e);
  }
  if (e.n >= ESSAIS_MAX) {
    const attente = Math.ceil((e.debut + FENETRE - now) / 1000);
    return Response.json({ ok: false, attente }, { status: 429, headers: { ...SANS_CACHE, 'Retry-After': String(attente) } });
  }

  let code = '';
  try {
    const corps = await req.json();
    code = String((corps && corps.code) || '');
  } catch {
    code = '';
  }
  await pause(300); // ralentit les essais en série

  const fiche = /^\d{4}$/.test(code) && Object.prototype.hasOwnProperty.call(CLIENTS, code) ? CLIENTS[code] : null;
  if (!fiche) {
    e.n += 1;
    return Response.json({ ok: false }, { status: 404, headers: SANS_CACHE });
  }
  return Response.json({ ok: true, fiche }, { headers: SANS_CACHE });
}
