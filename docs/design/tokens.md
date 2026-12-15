# Tokens de design — OFQ

_Muse · 2026-12-15 · Source unique : [`app/globals.css`](../../app/globals.css) · Direction : [direction.md](direction.md)_

Décisions du 2026-12-15 : **thème clair seulement**, nommé pour accueillir un thème sombre plus tard ; **CSS écrit à la main** (Tailwind 4 `@theme`), sans fichier DTCG ni Style Dictionary.

## Règles d'usage

- Les composants utilisent **uniquement les utilitaires Tailwind** listés ici (`bg-brand`, `text-fg-muted`, `rounded-card`…). Jamais de primitive `--ofq-*` ni de valeur brute (`#…`, `px` arbitraires).
- Les palettes, tailles de texte, rayons et ombres par défaut de Tailwind sont **désactivés** : `bg-zinc-50`, `text-sm`, `rounded-lg` ou `shadow-md` ne génèrent rien.
- Trois couches : primitives `--ofq-*` → sémantiques (`--bg`, `--fg`, `--brand`…) → utilitaires. Un thème sombre ne redéfinira que la couche sémantique.

## Couleurs

| Utilitaire                | Variable           | Primitive          | Valeur  | Contraste                                       | Statut |
| ------------------------- | ------------------ | ------------------ | ------- | ----------------------------------------------- | ------ |
| `bg-bg`                   | `--bg`             | `--ofq-paper-100`  | #F7F4EE | fond de page                                    | ADOPT  |
| `bg-surface`              | `--surface`        | `--ofq-paper-50`   | #FFFFFF | cartes                                          | ADOPT  |
| `text-fg`                 | `--fg`             | `--ofq-stone-900`  | #1F2421 | 14,4:1 papier · 15,8:1 surface                  | ADOPT  |
| `text-fg-muted`           | `--fg-muted`       | `--ofq-stone-700`  | #5E625C | 5,7:1 papier · 6,2:1 surface                    | ADOPT  |
| `bg-brand` / `text-brand` | `--brand`          | `--ofq-forest-700` | #1F4D36 | 8,8:1 papier · 9,7:1 surface                    | ADOPT  |
| `bg-brand-hover`          | `--brand-hover`    | `--ofq-forest-800` | #173D2A | texte blanc 12,1:1                              | ADOPT  |
| `text-on-brand`           | `--on-brand`       | `--ofq-paper-50`   | #FFFFFF | 9,7:1 sur forêt                                 | ADOPT  |
| `border-border`           | `--border`         | `--ofq-paper-300`  | #E3DED3 | décoratif seulement (1,2:1)                     | ADOPT  |
| `border-border-control`   | `--border-control` | `--ofq-stone-500`  | #858981 | 3,3:1 papier · 3,6:1 surface (≥ 3:1 composants) | ADOPT  |
| `outline-focus`           | `--focus`          | `--ofq-forest-700` | #1F4D36 | 8,8:1 papier                                    | ADOPT  |

`border-border` ne doit jamais être le seul repère d'un contrôle interactif : utiliser `border-border-control` pour les champs et les boutons secondaires.

## Typographie

| Utilitaire     | Valeur                                                                                                 |
| -------------- | ------------------------------------------------------------------------------------------------------ |
| `font-heading` | `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif` (h1–h3 par défaut, graisse 500)          |
| `font-body`    | `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` (corps par défaut) |

Échelle Major Third (×1,25) à partir de 16 px :

| Utilitaire      | Taille             | Interligne | Usage                                                              |
| --------------- | ------------------ | ---------- | ------------------------------------------------------------------ |
| `text-display`  | 2,441 rem (39 px)  | 1,15       | Titre d'accueil                                                    |
| `text-title`    | 1,953 rem (31 px)  | 1,2        | h1 de fiche                                                        |
| `text-title-sm` | 1,5625 rem (25 px) | 1,25       | h2, titre de carte                                                 |
| `text-lead`     | 1,25 rem (20 px)   | 1,45       | Chapeau                                                            |
| `text-body`     | 1 rem (16 px)      | 1,6        | Texte courant (défaut)                                             |
| `text-caption`  | 0,875 rem (14 px)  | 1,45       | Métadonnées ; écart assumé à l'échelle (12,8 px serait trop petit) |

Les chiffres (distances, durées, prix) restent en `font-body` : Georgia a des chiffres de hauteurs inégales.

## Espacement, tailles, rayons, ombres

- **Espacement** : multiplicateur Tailwind de 4 px conservé. Pas autorisés : `1` (4 px, appariements serrés seulement), `2`, `4`, `6`, `8`, `12`, `16` (64 px). Grille de 8 px.
- **Cible tactile** : `h-touch` / `min-h-touch` / `w-touch` = 44 px.
- **Rayons** : `rounded-control` 8 px, `rounded-card` 12 px (`rounded-full` reste disponible).
- **Ombres** : aucune. L'élévation passe par les bordures.

## Mouvement

Variables CSS (pas d'utilitaires) ; `0ms` quand `prefers-reduced-motion: reduce` :

| Variable                 | Valeur                       |
| ------------------------ | ---------------------------- |
| `--motion-duration-fast` | 150 ms                       |
| `--motion-duration-base` | 200 ms                       |
| `--motion-duration-slow` | 250 ms                       |
| `--motion-ease-out`      | `cubic-bezier(0.2, 0, 0, 1)` |

Usage : `duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)]`. La chorégraphie (transitions de vue) revient à Flow.

## Focus

Style global `:focus-visible` : contour de 3 px `--focus`, décalé de 2 px. Ne pas le retirer (`outline-none`) sans le remplacer par un équivalent.

## Ajouter un thème sombre plus tard

1. Ajouter des primitives sombres (`--ofq-…`).
2. Ajouter un bloc `[data-theme="dark"]` et/ou `@media (prefers-color-scheme: dark)` qui redéfinit **seulement** les variables sémantiques et `color-scheme: dark`.
3. Vérifier les contrastes (texte 4,5:1, composants 3:1), éviter le noir pur (#121212 minimum), proposer Système / Clair / Sombre.

Aucun composant n'a à changer.
