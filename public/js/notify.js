import { state, save, liveStreak } from './store.js';
export const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
export const supported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

const b64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - s.length % 4) % 4)), c => c.charCodeAt(0));
const api = async (path, opts) => {
  const r = await fetch(path, opts && { ...opts, headers: { 'content-type': 'application/json' } });
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || `Erreur ${r.status}`);
  return r.json();
};
const current = async () => (await navigator.serviceWorker.ready).pushManager.getSubscription();
const payload = (sub, extra) => JSON.stringify({ sub: sub.toJSON(), slot: state().notif.slot, name: state().name, done: state().lastValid, streak: liveStreak(), ...extra });

export async function enable(slot) {
  if (!supported()) throw new Error(isIOS() && !isStandalone() ? 'Ajoute d’abord Carry à ton écran d’accueil, puis ouvre-la depuis son icône.' : 'Ce navigateur ne gère pas les notifications.');
  const perm = await Notification.requestPermission(); // doit suivre directement le toucher
  if (perm !== 'granted') throw new Error('Notifications refusées. Tu peux les réactiver dans Réglages > Notifications > Carry.');
  const reg = await navigator.serviceWorker.ready;
  const { publicKey } = await api('/api/key');
  const sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(publicKey) });
  state().notif = { slot, on: true };
  await api('/api/subscribe', { method: 'POST', body: payload(sub) });
  save();
}
export async function disable() {
  const sub = supported() && await current();
  state().notif.on = false; save();
  if (sub) { await api('/api/subscribe', { method: 'DELETE', body: JSON.stringify({ sub: sub.toJSON() }) }).catch(() => {}); await sub.unsubscribe(); }
}
export async function sync() {
  if (!state().notif.on || !supported()) return;
  try { const sub = await current(); if (sub) await api('/api/subscribe', { method: 'POST', body: payload(sub) }); } catch {}
}
export async function test() {
  const sub = await current();
  if (!sub) throw new Error('Active d’abord les rappels.');
  await api('/api/subscribe', { method: 'POST', body: payload(sub, { test: true }) });
}
// Plan B : un événement quotidien dans le calendrier
export function calendar(slot) {
  const d = new Date(), pad = n => String(n).padStart(2, '0');
  const day = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Carry//FR', 'BEGIN:VEVENT', `UID:carry-${Date.now()}@carry`, `DTSTAMP:${day}T000000Z`,
    `DTSTART:${day}T${pad(slot)}0000`, 'DURATION:PT10M', 'RRULE:FREQ=DAILY', 'SUMMARY:Carry : ta séance du jour', `URL:${location.origin}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Ta série t’attend', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'carry-rappel.ics'; a.click();
}
