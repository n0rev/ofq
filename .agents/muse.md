# Muse — journal du projet OFQ

## 2026-12-15 — Fondation des tokens

- Choix de l'utilisateur : thème clair seulement (prêt pour un sombre), CSS écrit à la main dans `app/globals.css` (pas de DTCG ni de Style Dictionary).
- Palettes, tailles de texte, rayons et ombres par défaut de Tailwind réinitialisés (`--*: initial`) pour interdire les valeurs hors système.
- Piège Tailwind 4 : les variables d'un bloc `@theme inline` ne sont émises que si un utilitaire les utilise. Dans les styles de base, référencer les variables sémantiques de `:root` (`--fg`, `--focus`), pas `--color-*` (sinon le focus retombait sur `currentColor`, blanc sur le bouton forêt).
- Piège du dépôt : les liens `.claude/skills/*` pointent vers `.agents/skills` (857 k fichiers). Tailwind les suivait (build 2,5 min, classes parasites) : `@source not` sur `.agents` et `.claude`. ESLint ignore les deux dossiers.
- À transmettre : « après-midi » se coupe au trait d'union dans les métadonnées ; utiliser un trait d'union insécable (U+2011) ou `whitespace-nowrap` sur chaque valeur.
