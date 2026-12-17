# Forge — journal du projet OFQ

## 2026-12-16 — Prototype de l'accueil (jetable)

Hypothèse : avec la question « On fait quoi ? », un champ « Où ? » hybride (régions, municipalités, noms touristiques) et des tuiles de catégories qui affichent le nombre d'activités, on arrive à une liste pertinente en ≤ 30 s, sans cul-de-sac.

Plan-skip : direction et tokens déjà verrouillés (direction.md, tokens.md), prototype jetable ; Artisan repasse par une phase de plan pour la production.

### Hypothèses fictives (à valider)

- 6 catégories provisoires : Marcher, Glisser, Pagayer, Pédaler, Se baigner, Découvrir (question ouverte 4).
- ~40 municipalités sur ~1 100 ; 10 synonymes touristiques ; 14 activités dans 2 régions (Estrie, Capitale-Nationale).
- Les 15 autres régions affichent « Bientôt » : au lancement, faut-il les montrer ?
- Choisir une catégorie avant le lieu change la question en « Où veux-tu marcher ? » puis mène directement aux résultats.

## 2026-12-16 — Itération 2 : accueil plus visuel

Retour de l'utilisateur : la v1 « ressemble à un site de support », il faut faire rêver et donner envie de partir. Première réponse : une grande photo d'accueil.

- Hero plein écran (`min-h-svh`, 88 svh dès `sm`) : photo, voile sombre en dégradé, titre, accroche et champ « Où ? » posés en bas ; légende et crédit de la photo en pied.
- Photo : vallée de la Jacques-Cartier depuis le sentier Les Loups (Capitale-Nationale), Wikimedia Commons, **CC0**, liée à distance via `next/image` (`remotePatterns` thumb.wikimedia.org). À remplacer par une photo OFQ du même lieu. Servie en WebP, 135 Ko à 1080 px.
- Contraste mesuré sur la photo (95e centile de luminance sous chaque texte, voile appliqué) : ≥ 4,7:1 avant renfort ; voile renforcé au milieu (30 %) pour garder de la marge.
- Tokens ajoutés, **à confirmer par Muse** : `on-photo` (texte sur photo), `scrim` (voile), `text-hero` (3,815 rem, ×1,25² au-dessus de display).

## 2026-12-16 — Itération 3 : tuiles de catégories en photo

- Chaque catégorie a une photo (`Category.photo`), carte en 4:5 avec voile en bas et libellé blanc ; soulignement au survol, contour forêt quand la catégorie est choisie avant le lieu.
- Photos Wikimedia Commons, à remplacer : Acropole des Draveurs (Marcher), Camp Mercier (Glisser), lac Cascapédia (Pagayer), Pointe-Taillon (Pédaler), plage du lac Stukely (Se baigner), Petit-Champlain (Découvrir). Licences CC BY-SA 2.0/4.0 : crédits obligatoires, listés en pied de page (« Crédits photo »).
- Photos décoratives dans les tuiles (`alt=""`) : le verbe est le texte du lien ; textes alternatifs rédigés dans les données pour la future fiche.
- Catégorie sans activité dans la région choisie : photo en niveaux de gris + « Rien pour l'instant » (pas d'information par la couleur seule).
- Contraste mesuré (95e centile sous le texte) : ≥ 4,4:1 pour les libellés (gros texte, seuil 3:1), ≥ 6,5:1 pour les sous-titres ; voile renforcé ensuite. 140 Ko pour les 6 tuiles sur mobile.
- Colonne de contenu élargie à `max-w-5xl` (tuiles, régions, pied de page) pour laisser de la place aux photos.

## 2026-12-16 — Itération 4 : rangée « Envie de partir ? »

- 4 sorties réelles (`featured` dans `lib/mock/data.ts`, champ `Activity.feature`) : chute Montmorency, plaines d'Abraham en hiver, gorge de Coaticook, la Jacques-Cartier en kayak. Ordre et choix à valider ; « en toute saison » plutôt qu'une sélection saisonnière.
- Carte = première version de la « Carte de résultat » (P1) : photo 3:2, catégories, nom (serif), lieu, « Pourquoi on l'aime », « Selon la saison ». Toute la carte est cliquable (lien du titre étiré en `::after`), elle mène à la liste région × première catégorie (pas encore de fiche).
- Mobile : rangée horizontale à défilement aimanté, carte suivante visible à 15 % ; dès `sm`, grille 2 × 2. Pas de débordement horizontal de la page.
- Textes « Pourquoi on l'aime » rédigés par Forge à partir de faits publics (83 m, passerelle à ~50 m, pain de sucre…) : à relire par Prose et à vérifier avant toute mise en ligne.
- Photo des plaines remplacée en cours de route : la première (« … 067 ») montrait une patinoire de hockey la nuit, pas le texte. Leçon : regarder chaque photo en grand, pas seulement en planche-contact.
- Renommages de données fictives : « Glissades des Plaines » → « Plaines d'Abraham en hiver » ; « Rivière Jacques-Cartier en canot » → « La Jacques-Cartier en kayak » (accord avec la photo).
- 191 Ko pour les 4 photos sur mobile, chargées en différé.

## 2026-12-16 — Itération 5 : recherche « où/quoi » et nouveau parcours

Retours de l'utilisateur : barre de recherche plus étroite que le texte ; « On fait quoi » en double ; enchaînement lieu → tuile maladroit ; la recherche doit être « où/quoi » ; un type d'activité doit mener à une page intermédiaire des lieux.

- **Écart avec la direction (D7, pages région × catégorie)** : le parcours n'est plus « région puis catégorie ». Une seule recherche ; un lieu mène à `/ou/[lieu]` (région ou municipalité), une activité à `/quoi/[quoi]` (catégorie ou type). Le filtre de type vit dans l'URL (`/ou/bromont?quoi=ski-alpin`). À faire valider par Vision et refléter dans direction.md avant Artisan.
- **Nouveau niveau de données** : 12 types d'activité (ski alpin, raquette, kayak…) rattachés aux 6 verbes, avec mots-clés de recherche (« ski » → Ski alpin, Ski de fond). Activités : `types`, `blurb` (extrait), municipalité en slug. 23 activités dans 3 régions (Laurentides ajoutées pour l'exemple du ski).
- **Page `/quoi`** : bandeau photo de la catégorie, pastilles pour préciser le type, un bloc par municipalité (2 extraits + « et N autres ») et le lien « Ski alpin à Bromont → » vers le lieu avec le type présélectionné.
- **Page `/ou`** : pastilles de filtre (Tout + verbes présents, + le type demandé s'il est plus fin), cartes d'activité, état vide qui renvoie vers `/quoi` ou « Tout voir », lien vers la région pour une municipalité.
- **Accueil** : nom affiché une seule fois (le h1) ; titre, accroche et recherche sur la même colonne (`max-w-3xl`) ; suggestions groupées « Activités » puis « Lieux » ; Entrée prend la meilleure suggestion ; les tuiles mènent à `/quoi/[verbe]`.
- Les cartes d'activité sans photo restent des cartes texte (pas de photo d'illustration trompeuse) : les photos des lieux sont le prochain manque visible.

## BUILDER FRICTION

- Next 16.5 (`cacheComponents` + `partialPrefetching`) : lire `params` hors `<Suspense>` déclenche l'erreur `instant-shell-url-data`, même avec `generateStaticParams`. Les pages provisoires `/[region]` et `/[region]/[categorie]` utilisent `export const instant = false` ; les vraies pages doivent lire `params` dans un enfant sous `<Suspense>`.
- oxlint `jsx-a11y` refuse le motif combobox ARIA 1.2 (`ul role=listbox` / `li role=option`) : désactivé au niveau du fichier avec justification. À revoir si on adopte une primitive (Base UI / Radix) pour le combobox.
- Les types `PageProps` / `LayoutProps` n'existent qu'après `next dev` ou `next build` : `tsc --noEmit` seul échoue sur un dépôt neuf.
- Pas de couleur « survol de liste » dans les tokens : l'option active du combobox utilise `bg-bg` sur `bg-surface`. À trancher par Muse.
- Un champ clair posé dans une zone `text-on-photo` hérite du blanc : la liste de suggestions doit fixer `text-fg` elle-même (bogue trouvé au test mobile).
- Wikimedia refuse (403) les requêtes sans User-Agent ; l'optimiseur d'images de Next passe. Ne pas compter sur le lien à distance en production.
- Dans le panneau de prévisualisation, Next garde la page précédente cachée dans le DOM (navigation arrière) : compter des éléments avec `querySelectorAll` après une navigation client donne de faux résultats. Recharger la page avant de mesurer.
