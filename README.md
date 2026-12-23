# Carry

Finance de marché et Python en jouant : PWA pour iPhone, hébergée sur Vercel.

- `public/` : l'application (HTML, CSS, JavaScript sans étape de build)
- `public/js/content/` : les questions, leçons et exercices (à enrichir librement)
- `api/`, `lib/` : les rappels quotidiens (Web Push + Vercel Cron + Blob privé)

## Mise en ligne
Projet Vercel (framework : aucun, dossier de sortie : `public`), relié à un store Vercel Blob **privé**.
Les clés de notification sont générées automatiquement au premier appel.

## Tester en local
`python3 -m http.server -d public` puis ouvrir http://localhost:8000 (sans notifications).
