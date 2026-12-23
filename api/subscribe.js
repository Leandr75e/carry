import { createHash } from 'node:crypto';
import { readJSON, writeJSON, remove, listPaths } from '../lib/blob.js';
import { send } from '../lib/push.js';

// On n'envoie qu'aux services push connus
const HOSTS = [/^web\.push\.apple\.com$/, /(^|\.)push\.apple\.com$/, /^fcm\.googleapis\.com$/, /^updates\.push\.services\.mozilla\.com$/, /\.notify\.windows\.com$/];
const valid = sub => {
  try {
    const u = new URL(sub.endpoint);
    return u.protocol === 'https:' && HOSTS.some(h => h.test(u.hostname)) && typeof sub.keys?.p256dh === 'string' && typeof sub.keys?.auth === 'string' && JSON.stringify(sub).length < 2000;
  } catch { return false; }
};

export default async function handler(req, res) {
  if (!['POST', 'DELETE'].includes(req.method)) return res.status(405).json({ error: 'Méthode non autorisée' });
  const b = req.body || {};
  if (!valid(b.sub)) return res.status(400).json({ error: 'Abonnement invalide' });
  const path = `subs/${createHash('sha256').update(b.sub.endpoint).digest('hex')}.json`;
  try {
    if (req.method === 'DELETE') { await remove(path); return res.status(200).json({ ok: true }); }
    const old = await readJSON(path);
    if (!old && (await listPaths('subs/')).length >= 20) return res.status(429).json({ error: 'Nombre maximal d’appareils atteint.' });
    const rec = {
      sub: { endpoint: b.sub.endpoint, keys: { p256dh: b.sub.keys.p256dh, auth: b.sub.keys.auth } },
      slot: [8, 12, 18, 21].includes(b.slot) ? b.slot : 18,
      name: String(b.name || '').slice(0, 20),
      done: /^\d{4}-\d{2}-\d{2}$/.test(b.done) ? b.done : '',
      streak: Math.max(0, Math.min(9999, Number(b.streak) || 0)),
      lastSent: old?.lastSent || '', lastTest: old?.lastTest || 0,
    };
    if (b.test) {
      if (Date.now() - rec.lastTest < 20000) return res.status(429).json({ error: 'Attends quelques secondes avant un nouveau test.' });
      rec.lastTest = Date.now();
      await send(rec.sub, { title: 'Carry', body: 'Les rappels fonctionnent. À demain sur le marché.' });
    }
    await writeJSON(path, rec);
    res.status(200).json({ ok: true });
  } catch (e) { console.error(e); res.status(500).json({ error: 'Le serveur de rappels a échoué.' }); }
}
