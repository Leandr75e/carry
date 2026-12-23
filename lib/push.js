import webpush from 'web-push';
import { readJSON, writeJSON } from './blob.js';

// Les clés VAPID sont générées au premier appel et ne quittent jamais le stockage privé
export async function vapid() {
  let k = await readJSON('config/vapid.json');
  if (!k) {
    try { await writeJSON('config/vapid.json', webpush.generateVAPIDKeys(), false); } catch {}
    k = await readJSON('config/vapid.json');
  }
  return k;
}
export async function send(sub, message) {
  const k = await vapid();
  const subject = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://vercel.app';
  return webpush.sendNotification(sub, JSON.stringify(message), { vapidDetails: { subject, ...k }, TTL: 3600 });
}
export const paris = (d = new Date()) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(d).map(x => [x.type, x.value]));
  return { day: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour) };
};
