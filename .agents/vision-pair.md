# Vision — journal de co-design (pair)

Démarré : 2026-12-15 · **Clôturé : 2026-12-15** (10 décisions sur 12) · Document de direction : [`docs/design/direction.md`](../docs/design/direction.md)

## Plan des décisions

0. Cadrage — ✅ verrouillé
1. Ambiance générale — ✅ verrouillé
2. Principes de design (3–5) — ✅ verrouillé
3. Couleur et typographie — ✅ verrouillé
4. Mise en page et densité — ✅ verrouillé
5. Concept de l'écran clé (fiche d'activité) — ✅ verrouillé
6. Interaction et mouvement — ✅ verrouillé
7. Recherche et filtres — ✅ verrouillé
8. Ton de voix — ✅ verrouillé
9. Découpage des régions — ✅ verrouillé
10. Direction photo — ✅ verrouillé

## D0 — Cadrage (verrouillé 2026-12-15)

- **Produit** : « On Fait Quoi » (OFQ, nom de travail, pourra changer). Répertoire d'activités au Québec pour sortir de chez soi, en toute saison.
- **Hors périmètre** : les événements datés. OFQ répertorie des activités durables (lieux, pratiques, sorties).
- **Mission** : être ancré dans la réalité et donner envie de **sortir entre amis** (ou en famille). OFQ ne cherche pas à créer des liens entre inconnus : pas de profils publics, d'abonnements ni de mise en relation. Le « social » se limite à aider un groupe qui se connaît déjà à choisir et à partager une sortie. _(Précisé le 2026-12-15.)_
- **Tâche principale** : trouver des activités près de chez soi, ou près d'un lieu qu'on visitera bientôt.
- **Contraintes** : marché québécois, donc interface en français d'abord (Charte de la langue française / Loi 96, à valider avec un conseiller juridique). Le nom peut changer, alors l'identité ne doit pas reposer sur le logotype. WCAG 2.2 AA minimum.
- **Mesures de succès proposées** :
  - Taux de réussite « trouver une activité pertinente près de X » ≥ 85 % (test d'utilisabilité)
  - Temps avant la première fiche d'activité pertinente ≤ 30 s
  - Part des visites qui ouvrent une fiche puis demandent l'itinéraire, le site ou les coordonnées (intention réelle de sortir)
  - Visites de retour sur 30 jours, au fil des saisons

## Décisions

### D1 — Ambiance (verrouillé 2026-12-15)

- **Choix** : A « Carnet de terrain » (vraies photos de lieux, palette terreuse qui varie selon la saison), avec en appui la structure B « carte d'abord » (recherche par lieu, carte et liste, filtres clairs).
- **Référence** : TripAdvisor pour la structure (fiche de lieu, photos, infos pratiques, localisation), en beaucoup plus minimaliste.
  - À garder : la fiche de lieu comme unité centrale, les photos, l'accès et les infos pratiques.
  - À écarter : publicité, réservation poussée, surcharge d'avis, classements « n° 1 sur 347 ».
- **Positionnement** : liste sélectionnée à la main, la qualité avant la quantité.
- **Activité exemple** : une marche en forêt.
- **Conséquence de design** : comme la liste est sélectionnée, il y aura souvent peu de résultats près d'un lieu. Prévoir dès le départ un état « peu ou pas de résultats » qui reste utile (élargir le rayon, montrer les plus proches).
- **Mesures** : taux d'ouverture des fiches depuis les résultats ; temps avant la première fiche pertinente ≤ 30 s ; visites de retour d'une saison à l'autre.
- **Accessibilité** : voile ou bandeau plein pour le texte sur photo (4,5:1) ; contraste vérifié par palette saisonnière ; vue en liste équivalente à la carte ; catégories jamais distinguées par la couleur seule.

### D2 — Principes (verrouillé 2026-12-15)

- **Choix** : A « La voix éditoriale OFQ » au lancement, conçu pour évoluer vers B (fiches signées par des curateur·rices locaux·ales) puis C (confirmations courtes et récentes de la communauté).
- **Principes** :
  1. **Choisi, pas compilé** : chaque activité est là pour une raison, et on l'écrit (« Pourquoi on l'aime »).
  2. **Le vrai lieu, sous son meilleur jour** : la fiche montre le lieu exact, bien photographié mais sans tricher ; le Journal montre le vécu, tel quel. _(Reformulé le 2026-12-15 à la suite de D10 ; ancienne formulation : « Le vrai avant le joli ».)_
  3. **Prêt à partir** : durée, difficulté, accès, coût et stationnement visibles sans chercher.
  4. **Toute l'année** : chaque fiche dit comment l'activité se vit selon la saison.
- **Évolution prévue** : la fiche réserve dès maintenant un emplacement pour une signature (B) et pour les confirmations (C), masqués tant que le contenu et l'audience ne suffisent pas à les faire paraître vivants.
- **Mesures** : taux de passage de la fiche à l'itinéraire (A) ; plus tard, les visites de retour (B) et la part des fiches confirmées dans les 30 derniers jours (C).
- **Accessibilité** : signatures, badges et confirmations en vrai texte lisible par les lecteurs d'écran ; dates relatives doublées d'une date précise accessible.

### D3 — Couleur et typographie (verrouillé 2026-12-15)

- **Choix** : B « Forêt fixe ». Une seule couleur de marque toute l'année ; les saisons passent par les photos et par le contenu des fiches.
- **Couleurs (direction des tokens, valeurs à finaliser par Muse)** :
  - `surface/papier` #F7F4EE (fond)
  - `texte/encre` #1F2421 (14,4:1 sur papier)
  - `texte/secondaire` #5E625C (5,7:1 sur papier)
  - `marque/foret` #1F4D36 (8,8:1 sur papier ; texte blanc dessus 9,7:1)
  - Toujours passer par des tokens sémantiques, jamais par des valeurs en dur.
- **Typographie (piles système pour débuter, aucun téléchargement de police)** :
  - Titres en serif : `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif`
  - Texte en sans-serif : `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`
  - Une police de marque pourra remplacer ces piles plus tard ; les tokens `font/titre` et `font/texte` rendent le changement indolore.
- **Points de vigilance** :
  - `ui-serif` ne fonctionne que dans Safari (New York) ; Chrome et Firefox tombent sur Georgia. Le rendu des titres variera donc selon le navigateur : c'est accepté pour débuter.
  - Georgia utilise des chiffres elzéviriens (de hauteurs inégales). Garder les chiffres (distances, durées, prix) en sans-serif.
  - Le code actuel charge Geist dans `app/layout.tsx`, et `app/globals.css` force Arial sur `body`. Les deux seront remplacés par ces tokens au moment de l'implémentation.
- **Mesure** : temps avant la première fiche pertinente ≤ 30 s ; poids de police chargé = 0 Ko (affichage du texte plus rapide).
- **Accessibilité** : couleurs conformes WCAG 2.2 AA (texte ≥ 4,5:1) ; texte courant ≥ 16 px ; interligne ≥ 1,5.

### D4 — Mise en page et densité (verrouillé 2026-12-15)

- **Choix** : B « La liste d'abord, la carte quand on la demande », sur toutes les tailles d'écran, ordinateur compris.
- **Résultats** : grandes fiches éditoriales (photo, titre, infos pratiques clés, municipalité et région (pas de distance au lancement, voir D7), « Pourquoi on l'aime »). Une colonne sur mobile, deux ou trois sur ordinateur.
- **Carte** : un bouton « Carte » toujours visible ouvre une vue carte des mêmes résultats ; on revient à la liste sans perdre la position ni les filtres.
- **Peu ou pas de résultats** : l'état vide propose d'élargir le rayon et montre les activités les plus proches, pour qu'un petit nombre de résultats ait l'air d'un choix et non d'un manque.
- **Compromis accepté** : la répartition géographique n'est pas visible d'un coup d'œil ; la planification de voyage demande un geste de plus (ouvrir la carte).
- **Mesure** : taux d'ouverture des fiches depuis les résultats ; réussite à la tâche « trouver près de X » ≥ 85 %.
- **Accessibilité** : la carte a toujours la liste comme équivalent ; ses repères sont utilisables au clavier ; zones cliquables ≥ 24 × 24 px (critère 2.5.8) ; aucun défilement horizontal à 320 px (critère 1.4.10) ; le passage liste ↔ carte garde le focus à un endroit logique.

### D5 — Fiche d'activité (verrouillé 2026-12-15)

- **Choix** : A « Prêt à partir », complété par un bloc « Selon la saison » inspiré de C.
- **Ordre de la fiche (mobile)** :
  1. Grande photo réelle du lieu
  2. Nom de l'activité (h1, serif) ; municipalité et région (pas de temps de trajet au lancement, voir D7)
  3. Bloc d'infos pratiques : longueur du parcours, durée, difficulté, prix, moments de la journée, stationnement, animaux, saisons praticables
  4. Actions : « Itinéraire » (action principale) et « Site ↗ »
  5. « Pourquoi on l'aime » : 2–3 phrases en serif, la voix éditoriale OFQ
  6. « Selon la saison » : uniquement les saisons où l'expérience change vraiment (ex. « Hiver : en raquettes, 1 h 45, stationnement déneigé »)
  7. Accès et carte
  8. (Réservé, masqué au lancement) signature de curateur·rice (D2-B) et confirmations récentes (D2-C)
- **Contenu minimum par fiche** : 1 photo réelle, les infos pratiques, 2–3 phrases « Pourquoi on l'aime » ; le bloc saisons est optionnel.
- **Mesure** : taux de passage de la fiche à l'itinéraire ; décision possible sans défiler (infos et action visibles au premier écran sur un téléphone de 375 × 667).
- **Accessibilité** : h1 pour le nom, h2 pour chaque section ; texte alternatif qui décrit le lieu ; icônes ✓ toujours accompagnées de texte ; bouton « Itinéraire » ≥ 44 px de haut ; liens externes annoncés comme tels.

### D6 — Mouvement (verrouillé 2026-12-15)

- **Choix** : B « Un mouvement discret qui aide à se repérer ». Le mouvement sert uniquement à montrer d'où vient un élément et où il va.
- **Transitions retenues (150–250 ms, courbe de décélération)** :
  - la photo de la carte de résultat s'agrandit pour devenir la photo de la fiche (élément partagé) ;
  - la vue carte apparaît en fondu par-dessus la liste, et inversement ;
  - les résultats se réorganisent en douceur quand on filtre.
- **Exclu** : effet de profondeur au défilement, apparitions en cascade, repères de carte animés, tout mouvement automatique.
- **Implémentation** : privilégier les transitions de vue natives de Next.js et React ; lire d'abord le guide de la version installée (`node_modules/next/dist/docs/`), comme l'exige AGENTS.md.
- **Mesures** : INP < 200 ms ; aucun décalage de mise en page causé par une animation (CLS < 0,1) ; en test d'utilisabilité, retour à la liste depuis une fiche sans perte de repère.
- **Accessibilité** : avec `prefers-reduced-motion`, les transitions deviennent un simple fondu ou disparaissent ; rien ne bouge seul plus de 5 s (critère 2.2.2) ; aucune animation ne déplace le contenu pendant la lecture.

### D7 — Recherche et filtres (verrouillé 2026-12-15)

- **Choix** : C « Le lieu, puis de grandes catégories », ajusté aux contraintes techniques ci-dessous.
- **Contraintes techniques (nouvelles)** :
  - Site **statique** pour des raisons de technologie et de coût : aucun calcul de position ni de distance au lancement. La géolocalisation (« Près de moi », distances, temps de trajet) viendra plus tard.
  - La **région** est l'ancre principale de localisation.
- **Modèle de données qui en découle** (par activité) :
  - une région (et une municipalité pour l'affichage) ;
  - **plusieurs catégories** (verbes d'action : Marcher, Glisser, Pagayer…) ;
  - un **prix** (au minimum : Gratuit / payant ; échelle à définir) ;
  - des **moments de la journée** (ex. matin, après-midi, soir, tard), plusieurs possibles.
- **Parcours** : choisir une région → choisir une catégorie → liste de résultats → fiche.
  - Titre de l'accueil : « On fait quoi ? » (la question vit dans le texte, pas dans la structure, pour survivre à un changement de nom).
  - « Affiner » (repliable) : prix et moment de la journée ; d'autres critères plus tard. N'apparaît que s'il y a assez de résultats pour que filtrer ait du sens.
  - Comme une activité a plusieurs catégories, elle peut apparaître sous plusieurs tuiles : c'est voulu.
- **Opportunités du statique** :
  - générer une page par région et par couple région × catégorie (ex. `/cantons-de-l-est/marcher`) : URL partageables, chargement instantané, bon référencement ;
  - filtres « Affiner » appliqués côté navigateur sur les données de la page, avec l'état reflété dans l'URL.
- **Répercussions sur les décisions précédentes** : D4 et D5 affichent la municipalité et la région au lieu d'une distance ou d'un temps de trajet ; « Près de moi » est retiré du lancement.
- **Mesures** : part des parcours région → catégorie qui finissent à zéro résultat < 5 % ; temps avant la première fiche pertinente ≤ 30 s ; réussite à la tâche « trouver une activité dans la région X » ≥ 85 %.
- **Accessibilité** : sélecteur de région avec une vraie étiquette, utilisable au clavier (liste ou champ avec suggestions) ; tuiles de catégories = vrais liens ou boutons, état sélectionné indiqué autrement que par la couleur ; nombre de résultats annoncé aux lecteurs d'écran quand il change ; zones cliquables ≥ 24 × 24 px.
- **Question ouverte** : quel découpage régional (touristique ou administratif) ? À trancher en D9.

### D8 — Ton de voix (verrouillé 2026-12-15)

- **Choix** : C « Clair et chaleureux, au tutoiement, en français québécois standard ».
- **Règles** :
  - Tutoiement partout ; la marque parle en « on » (« Pourquoi on l'aime », « ce qu'on aime dans la région »).
  - Vocabulaire d'ici (sentier damé, dépanneur, cabane à sucre), sans argot ni anglicismes.
  - Phrases courtes ; le concret avant l'adjectif (« 4 km sous les érables » plutôt que « magnifique sentier »).
  - Boutons : un verbe ou un nom court qui dit ce qu'il fait (« Itinéraire », « Voir le site », « Affiner »).
  - État vide : jamais d'excuse ni de cul-de-sac ; toujours une suggestion (« Rien dans cette catégorie ici pour l'instant. Voici ce qu'on aime dans la région. »).
- **Exemples de référence** :
  - Fiche : « Une boucle tranquille de 4 km sous les érables. L'hiver, sors les raquettes : le sentier est damé. »
  - Bouton principal : « Itinéraire »
- **Mesures** : taux de passage de la fiche à l'itinéraire ; compréhension en test (« Qu'est-ce que tu ferais ensuite ? »).
- **Accessibilité** : `lang="fr-CA"` ; langage clair, niveau de lecture visé secondaire 3 environ (critère 3.1.5) ; libellés d'action explicites ; aucune abréviation non expliquée.
- **Délégation future** : Prose (guide de rédaction et microtextes).

### D9 — Découpage des régions (verrouillé 2026-12-15)

- **Choix** : C « Régions administratives dans les données, recherche hybride ».
- **Structure** : les 17 régions administratives du Québec servent de modèle de données et d'adresses de pages (ex. `/estrie/marcher`). Chaque activité appartient à une seule région, déduite de sa municipalité.
- **Recherche « Où ? »** accepte :
  - un nom de région administrative (« Estrie ») ;
  - un nom de municipalité (« Magog » → Estrie), à partir d'une liste statique d'environ 1 100 municipalités ;
  - un nom touristique courant (« Cantons-de-l'Est » → Estrie), à partir d'une table de synonymes tenue à la main.
- **Règle à fixer dans la table de synonymes** : quand un nom touristique ne correspond qu'à une partie d'une région administrative (ex. Charlevoix dans la Capitale-Nationale), il mène à la page de cette région administrative ; plus tard, éventuellement, avec un filtre de secteur.
- **Préparation de l'avenir** : les limites administratives existent en données ouvertes, ce qui facilitera « Près de moi » (déduire la région d'une position) sans changer la structure.
- **Mesures** : part des saisies qui trouvent une région ≥ 95 % ; réussite à la tâche « trouver une activité dans la région X » ≥ 85 %.
- **Accessibilité** : modèle « combobox » ARIA (flèches, Entrée, Échap, nombre de suggestions annoncé) ; une liste simple des 17 régions toujours disponible sans rien taper ; recherche insensible aux accents et à la casse (« levis » trouve Lévis).

### D10 — Direction photo (verrouillé 2026-12-15)

- **Choix** : un mélange des trois, réparti selon le type de contenu.
  - **Fiche d'activité (côté informatif)** : B en priorité (photos éditoriales soignées), C en appoint (sources externes) pour remplir le catalogue.
  - **Journal (fonctionnalité future, côté magazine)** : A en priorité (documentaire, pris sur place). Ton éditorial et décontracté : « j'y suis allé·e, et voici ce que j'ai vu ».
- **Nouvelle fonctionnalité notée : le Journal**
  - Récits signés liés à une ou plusieurs activités ; c'est le prolongement naturel de l'évolution D2-B (curateur·rices).
  - La fiche reste informative ; elle mènera au Journal (« Lire le journal ») quand il existera. « Pourquoi on l'aime » reste court (2–3 phrases) et ne devient pas un article.
  - Réserver dans la fiche un emplacement pour ce lien, masqué au lancement.
- **Garde-fous pour les photos B et C sur la fiche** (pour ne pas trahir « ancré dans la réalité ») :
  - toujours le lieu exact, jamais une image générique ;
  - conditions représentatives d'une visite normale (pas de lieu vidé artificiellement, pas de ciel remplacé ni de retouche qui change le lieu) ;
  - saison et année de la photo affichées (« Photo : octobre 2026 ») ;
  - photos C : licence vérifiée, attribution affichée si exigée, marquées « à remplacer » dans les données.
- **Règles communes** : format unique 3:2 (résultats et fiche) ; jamais de texte incrusté ; personnes reconnaissables seulement avec consentement écrit (Code civil du Québec, art. 36 ; *Aubry c. Éditions Vice-Versa*, 1998 ; à valider avec un juriste).
- **Implémentation** : en export statique, l'optimisation d'images par défaut de Next.js ne s'applique pas telle quelle ; générer les tailles (AVIF/WebP) à la construction. Vérifier dans `node_modules/next/dist/docs/` pour la version installée.
- **Mesures** : en test, ≥ 80 % répondent « oui » à « Est-ce que ça ressemble à ce que tu trouveras sur place ? » ; LCP de la photo principale ≤ 2,5 s sur mobile 4G ; passage de la fiche à l'itinéraire.
- **Accessibilité** : texte alternatif qui décrit le lieu et ses conditions ; texte alternatif vide pour les photos décoratives ; aucune information présente seulement dans l'image.
- **Principe 2 reformulé** (confirmé 2026-12-15) : « Le vrai lieu, sous son meilleur jour ».

### Amendement — Mission « sortir entre amis » (confirmé 2026-12-15)

- La mission « connecter les gens » signifie **sortir entre amis ou en famille**, pas rencontrer des inconnus.
- **Conséquences** :
  - D1 : l'option C « Vivant et communautaire » (signaux sociaux du type « 12 personnes y sont allées ») reste écartée ; aucun profil public, abonnement ni messagerie entre inconnus.
  - D2 : les évolutions restent valides. B (fiches signées) est une voix éditoriale, pas une mise en relation ; C (confirmations récentes) est de l'information pratique, affichée sans profil.
  - Le geste social principal devient **« Envoyer à un ami »** sur la fiche : partage natif du téléphone (Web Share API, compatible avec un site statique), sinon copie du lien. Action secondaire, à côté de « Itinéraire ».
  - Pistes futures cohérentes : une liste d'idées partageable par lien (« nos sorties possibles »), une indication de taille de groupe adaptée sur la fiche.
  - Le nom « On fait quoi ? » devient la question qu'on se pose entre amis : le titre d'accueil et le bouton de partage en tirent parti.
- **Mesure ajoutée** : part des fiches partagées (« Envoyer à un ami »), et part des visites qui arrivent par un lien partagé.
- **Accessibilité** : le bouton de partage a un libellé texte, pas seulement une icône ; confirmation « Lien copié » annoncée aux lecteurs d'écran.
