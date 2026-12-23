# Carry

Finance de marché et Python en jouant : PWA pour iPhone, hébergée sur Vercel.

- `public/` : l'application (HTML, CSS, JavaScript sans étape de build)
- `public/js/content/` : les questions, leçons et exercices (à enrichir librement)
- `public/js/arcade/` : la tour, les boss et les jeux à niveaux (`models.js` contient la logique, testée dans `tests/`)
- `api/`, `lib/` : les rappels quotidiens (Web Push + Vercel Cron + Blob privé)

## Mise en ligne
Projet Vercel (framework : aucun, dossier de sortie : `public`), relié à un store Vercel Blob **privé**.
Les clés de notification sont générées automatiquement au premier appel.

## Tester en local
`npm test` vérifie le contenu, l'équilibrage des jeux et exécute les corrigés Python.

`python3 -m http.server -d public` puis ouvrir http://localhost:8000 (sans notifications).
