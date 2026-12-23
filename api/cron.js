import { readJSON, writeJSON, remove, listPaths } from '../lib/blob.js';
import { send, paris } from '../lib/push.js';

const LINES = [
  ['Ta série de {s} jours est en jeu', 'Dix minutes suffisent pour la garder.'],
  ['{n}le marché a ouvert sans toi', 'Une séance, et ta cote repart.'],
  ['Theta te grignote', 'Le temps passe : encaisse ton carry du jour.'],
  ['Brainteaser du jour disponible', 'Tu le craques en moins de deux minutes ?'],
  ['Appel de marge sur tes neurones', 'Couvre ta position : une séance rapide.'],
];

// Appelé par Vercel Cron ; sans effet hors des heures choisies, et une seule fois par jour
export default async function handler(req, res) {
  try {
    const { day, hour } = paris();
    let sent = 0;
    for (const path of await listPaths('subs/')) {
      const rec = await readJSON(path);
      if (!rec || rec.slot !== hour || rec.done === day || rec.lastSent === day) continue;
      const pool = rec.streak > 1 ? LINES : LINES.slice(1);
      const [t, body] = pool[(new Date(day).getDate() + hour) % pool.length];
      const title = t.replace('{s}', rec.streak).replace('{n}', rec.name ? `${rec.name}, ` : '');
      rec.lastSent = day;
      await writeJSON(path, rec);
      try { await send(rec.sub, { title: title[0].toUpperCase() + title.slice(1), body }); sent++; }
      catch (e) { if (e.statusCode === 404 || e.statusCode === 410) await remove(path); else console.error(e.statusCode, e.body); }
    }
    res.status(200).json({ ok: true, hour, sent });
  } catch (e) { console.error(e); res.status(500).json({ error: 'cron' }); }
}
