import { vapid } from '../lib/push.js';
export default async function handler(req, res) {
  try { res.status(200).json({ publicKey: (await vapid()).publicKey }); }
  catch (e) { console.error(e); res.status(500).json({ error: 'Stockage des rappels indisponible.' }); }
}
