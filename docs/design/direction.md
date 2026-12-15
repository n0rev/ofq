# Direction de design — On Fait Quoi (OFQ)

_Vision · session de co-design du 2026-12-15 · 10 décisions sur 12 · Journal détaillé : [`.agents/vision-pair.md`](../../.agents/vision-pair.md)_

## Résumé

OFQ est un répertoire d'activités au Québec, sélectionnées à la main, pour sortir de chez soi entre amis ou en famille, en toute saison. Le design suit l'esprit d'un **carnet de terrain** : vraies photos du lieu, une seule couleur vert forêt, des titres en serif, et une fiche qui permet de décider en quelques secondes. On cherche une **région**, on choisit **ce qu'on veut faire**, on ouvre une fiche, on part. Le site est statique au lancement.

## Mission et périmètre

- **Mission** : être ancré dans la réalité et donner envie de **sortir entre amis ou en famille**. Pas de mise en relation entre inconnus : ni profils publics, ni abonnements, ni messagerie.
- **Dans le périmètre** : des activités durables (sentiers, lieux, pratiques), toutes saisons.
- **Hors périmètre** : les événements datés.
- **Tâche principale** : trouver une activité dans une région où l'on habite ou que l'on visitera.
- **Contraintes** :
  - site statique (coût et technologie) : pas de géolocalisation ni de distances au lancement ;
  - interface en français d'abord, `lang="fr-CA"` (Loi 96 : à valider avec un juriste) ;
  - le nom « On Fait Quoi » est provisoire : l'identité ne repose pas sur le logotype ;
  - WCAG 2.2 AA minimum.

## Principes

1. **Choisi, pas compilé.** Chaque activité est là pour une raison, et on l'écrit (« Pourquoi on l'aime »).
2. **Le vrai lieu, sous son meilleur jour.** La fiche montre le lieu exact, bien photographié mais sans tricher. Le Journal montre le vécu, tel quel.
3. **Prêt à partir.** Durée, difficulté, prix, moments de la journée, accès et stationnement se voient sans chercher.
4. **Toute l'année.** Chaque fiche dit comment l'activité se vit selon la saison, quand ça change vraiment.

Évolution prévue : voix éditoriale OFQ au lancement → fiches signées par des curateur·rices → confirmations courtes et récentes (« Sentier dégagé, confirmé cette semaine »). Les emplacements sont réservés dans la fiche dès maintenant, masqués au lancement.

## Décisions de la session

| #   | Sujet                  | Choix                                                                                            | Options écartées                          |
| --- | ---------------------- | ------------------------------------------------------------------------------------------------ | ----------------------------------------- |
| 1   | Ambiance               | Carnet de terrain, structure liste et carte ; inspiré de TripAdvisor en minimaliste, sélectionné | Vivant et communautaire                   |
| 2   | Principes              | Voix éditoriale OFQ → signée → confirmée                                                         | —                                         |
| 3   | Couleur et typographie | Vert forêt fixe ; serif système pour les titres, sans-serif système pour le texte                | Accent saisonnier ; immersion saisonnière |
| 4   | Mise en page           | La liste d'abord, la carte sur demande, sur tous les écrans                                      | Côte à côte ; carte d'abord               |
| 5   | Fiche                  | « Prêt à partir » et bloc « Selon la saison »                                                    | Récit d'abord ; organisée par saison      |
| 6   | Mouvement              | Discret, 150–250 ms, seulement pour se repérer                                                   | Aucun ; expressif                         |
| 7   | Recherche              | Région → catégorie ; « Affiner » : prix et moments de la journée                                 | Pastilles de filtres ; phrase à compléter |
| 8   | Ton                    | Tutoiement, clair et chaleureux, français québécois standard                                     | Très familier ; vouvoiement               |
| 9   | Régions                | 17 régions administratives, recherche hybride (municipalités, noms touristiques)                 | Régions touristiques seules               |
| 10  | Photo                  | Fiche : soignée (B) + externe (C) avec garde-fous ; Journal : documentaire (A)                   | —                                         |

## Parcours et composition

```
Accueil                 Région + catégorie            Fiche
┌────────────────────┐  ┌────────────────────────┐   ┌────────────────────────┐
│ On fait quoi ?     │  │ Estrie · Marcher [Carte]│  │      photo 3:2          │
│ Où ? [ Magog     ] │  │ 8 activités  [Affiner] │   │ Sentier des Érables    │ serif, h1
│  Magog — Estrie    │  │ ┌────────────────────┐ │   │ Magog · Estrie         │
│ ┌──────┐┌──────┐   │  │ │    photo 3:2       │ │   │ ┌────────────────────┐ │
│ │Marcher││Glisser│  │  │ │ Sentier des Érables│ │   │ │4 km 1 h 30 Facile  │ │
│ └──────┘└──────┘   │  │ │ Magog · Gratuit    │ │   │ │Gratuit Matin, apr.-│ │
│ ┌──────┐┌──────┐   │  │ │ Pourquoi on l'aime…│ │   │ │midi Stationnement ✓│ │
│ │Pagayer││Découvrir│ │  │ └────────────────────┘ │   │ └────────────────────┘ │
│ └──────┘└──────┘   │  │ ┌────────────────────┐ │   │ [  Itinéraire  ]       │
│ Liste des régions  │  │ │ …                  │ │   │ [Envoyer à un ami][Site↗]│
└────────────────────┘  └────────────────────────┘   │ Pourquoi on l'aime     │
                                                     │ Selon la saison        │
                                                     │ Accès et carte         │
                                                     └────────────────────────┘
```

| Aspect                  | Décision                                                                                             | Justification                                                                  |
| ----------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Premier écran (accueil) | Question « On fait quoi ? », champ « Où ? », tuiles de catégories                                    | La tâche commence par un lieu ; la question est celle qu'on se pose entre amis |
| Visuel principal        | Photo réelle du lieu exact, format 3:2                                                               | Principe 2 ; confiance                                                         |
| Mise en page            | Grandes cartes de résultats, 1 colonne sur mobile, 2–3 sur ordinateur ; bordures fines, pas d'ombres | Sélection restreinte : peu de résultats qui doivent avoir l'air choisis        |
| Fiche, premier écran    | Photo, nom, lieu, bloc d'infos pratiques, « Itinéraire » visibles sans défiler sur 375 × 667         | Principe 3 ; mesure fiche → itinéraire                                         |
| Peu ou pas de résultats | Toujours une suite : autres catégories ou « ce qu'on aime dans la région »                           | Éviter les culs-de-sac avec une petite sélection                               |
| Mouvement               | 3 transitions seulement (voir plus bas)                                                              | Se repérer, rien de décoratif                                                  |

## Fondation des tokens

Valeurs à formaliser par Muse au format DTCG ; aucune valeur en dur dans les composants.

| Domaine          | Décision                                                                                               | Notes                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| Couleur          | `surface/papier` #F7F4EE · `texte/encre` #1F2421 · `texte/secondaire` #5E625C · `marque/foret` #1F4D36 | Contrastes vérifiés : encre 14,4:1, secondaire 5,7:1, forêt 8,8:1 sur papier ; blanc sur forêt 9,7:1                |
| Saisons          | Pas de couleur saisonnière ; la saison passe par les photos et le contenu                              | D3                                                                                                                  |
| Typo, titres     | `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif`                                          | Safari affiche New York, les autres Georgia : accepté. Pas de chiffres dans les titres serif (chiffres elzéviriens) |
| Typo, texte      | `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`                    | 0 Ko de police chargée ; texte ≥ 16 px, interligne ≥ 1,5                                                            |
| Espacement       | Échelle sur une base de 4 px (4, 8, 12, 16, 24, 32, 48, 64)                                            | **Par défaut, non décidé en session** : à confirmer par Muse                                                        |
| Rayons et ombres | Rayons modestes (8 px contrôles, 12 px cartes) ; pas d'ombres sauf l'anneau de focus                   | **Par défaut** : cohérent avec le minimalisme de D1                                                                 |
| Mouvement        | 150–250 ms, courbe de décélération ; fondu ou rien avec `prefers-reduced-motion`                       | D6                                                                                                                  |

Remplaçable plus tard : `font/titre` et `font/texte` permettent de passer à une police de marque sans toucher aux composants.

## Modèle de contenu (par activité)

- Nom, municipalité, **région administrative** (déduite de la municipalité)
- **Catégories** multiples, formulées en verbes (Marcher, Glisser, Pagayer, Découvrir…)
- **Prix** (au minimum gratuit ou payant ; échelle à définir)
- **Moments de la journée** multiples (matin, après-midi, soir, tard)
- Infos pratiques : longueur, durée, difficulté, stationnement, animaux, saisons praticables
- « Pourquoi on l'aime » (2–3 phrases)
- « Selon la saison » (optionnel, seulement pour les saisons où ça change)
- Photo(s) : saison et année, source, licence, attribution, drapeau « à remplacer »
- Réservé pour plus tard : signature, confirmations, lien vers le Journal

Données d'appui : liste des ~1 100 municipalités avec leur région ; table de synonymes touristiques (« Cantons-de-l'Est » → Estrie ; un nom qui ne couvre qu'une partie d'une région mène à cette région).

Pages statiques : une par région et une par couple région × catégorie (ex. `/estrie/marcher`) ; filtres « Affiner » appliqués dans le navigateur, état dans l'URL.

## Composants prioritaires

| Priorité | Composant                                                                                | Complexité | Responsable                               |
| -------- | ---------------------------------------------------------------------------------------- | ---------- | ----------------------------------------- |
| P1       | Champ « Où ? » (combobox : régions, municipalités, synonymes) + liste simple des régions | L          | Forge → Artisan, Palette                  |
| P1       | Tuiles de catégories                                                                     | S          | Forge → Artisan                           |
| P1       | Carte de résultat                                                                        | M          | Forge → Artisan                           |
| P1       | Fiche d'activité (bloc infos pratiques, actions)                                         | L          | Forge → Artisan                           |
| P1       | États peu ou pas de résultats                                                            | S          | Prose, Forge                              |
| P2       | « Affiner » (prix, moments de la journée)                                                | M          | Artisan, Palette                          |
| P2       | Vue carte (liste ↔ carte)                                                                | L          | Artisan ; fournisseur de tuiles à choisir |
| P2       | « Envoyer à un ami » (Web Share API, sinon copie du lien)                                | S          | Artisan                                   |
| P2       | Bloc « Selon la saison »                                                                 | S          | Artisan                                   |
| P3       | Journal (côté magazine), signatures, confirmations                                       | L          | Plus tard                                 |

## Mesures de succès

| Mesure                                                               | Cible                                            |
| -------------------------------------------------------------------- | ------------------------------------------------ |
| Réussite à la tâche « trouver une activité dans la région X » (test) | ≥ 85 %                                           |
| Temps avant la première fiche pertinente                             | ≤ 30 s                                           |
| Parcours région → catégorie qui finissent à zéro résultat            | < 5 %                                            |
| Saisies « Où ? » qui trouvent une région                             | ≥ 95 %                                           |
| Passage fiche → itinéraire                                           | Mesure de référence au lancement, puis en hausse |
| Fiches partagées et visites arrivant par un lien partagé             | Mesure de référence au lancement                 |
| « Est-ce que ça ressemble à ce que tu trouveras sur place ? » (test) | ≥ 80 % de oui                                    |
| LCP de la photo principale, mobile 4G                                | ≤ 2,5 s                                          |
| INP / CLS                                                            | < 200 ms / < 0,1                                 |

## Plan de délégation

Vision n'écrit pas de code. Ordre conseillé :

| Étape | Responsable | Tâche                                                                                                                                         | Entrée                        | Sortie                                        |
| ----- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | --------------------------------------------- |
| 1     | **Muse**    | Tokens DTCG (couleurs, piles de polices, échelles d'espacement et de rayons, durées) ; remplacer les variables actuelles de `app/globals.css` | Ce document, section tokens   | Fichier de tokens + thème Tailwind 4          |
| 2     | **Prose**   | Guide de rédaction (tutoiement, vocabulaire, interdits) ; microtextes des P1 ; 3 fiches exemples                                              | D8, modèle de contenu         | Guide + textes                                |
| 3     | **Forge**   | Prototype du parcours accueil → région → catégorie → liste → fiche, avec 10–15 activités fictives dans 2 régions (dont la marche en forêt)    | Étapes 1–2, schémas ci-dessus | Prototype navigable pour test d'utilisabilité |
| 4     | **Flow**    | Les 3 transitions de D6 et leur variante `prefers-reduced-motion`                                                                             | Prototype                     | Spécification et implémentation du mouvement  |
| 5     | **Artisan** | Implémentation de production en export statique ; génération des pages région × catégorie ; images pré-générées                               | Étapes 1–4                    | Site statique                                 |
| 6     | **Palette** | Passe d'utilisabilité sur le combobox, « Affiner » et les états vides                                                                         | Prototype ou production       | Corrections                                   |

Correctifs à inclure dès l'étape 1 ou 5, relevés dans le code actuel :

- `app/layout.tsx` déclare `lang="en"` → `fr-CA` ; titre et description encore ceux de `create-next-app`.
- `app/layout.tsx` charge Geist, que `app/globals.css` écrase avec `font-family: Arial` sur `body`. Les deux sont remplacés par les piles système.
- Avant tout code, lire le guide de la version de Next.js installée (`node_modules/next/dist/docs/`), notamment pour l'export statique, les images et les transitions de vue (AGENTS.md).

## Validation finale

### Pièges de design manipulateurs : aucun relevé

- Aucune demande de localisation au lancement ; plus tard, uniquement sur action explicite, position non conservée.
- Pas de fausse rareté ni de faux signal social ; aucune métrique d'engagement (« temps passé ») n'est un objectif.
- Le partage est déclenché par la personne, jamais automatique.
- Garde-fous photo contre l'écart entre l'image et la réalité (lieu exact, conditions représentatives, date de la photo affichée).
- **Risque à surveiller** : si OFQ se monétise un jour par des placements payés, toute activité commanditée doit être identifiée clairement. Une sélection « choisie à la main » qui cache des placements payés détruirait le principe 1.

### WCAG 2.2 AA : conforme sur papier, trois points à préciser

- Conforme : contrastes du texte et de la marque ; zones cliquables ≥ 24 px (44 px pour « Itinéraire ») ; reflow à 320 px ; liste équivalente à la carte ; combobox ARIA ; nombre de résultats annoncé ; textes alternatifs décrivant le lieu ; mouvement réduit ; aucune information portée par la couleur seule.
- **À préciser par Muse et Palette** : le style de focus visible (proposition : anneau `marque/foret` de 2 px avec un espace de 2 px, ≥ 3:1 sur papier et sur photo) ; l'agrandissement du texte à 200 % sur les cartes et le bloc d'infos ; l'accessibilité clavier des repères de la vue carte selon la bibliothèque choisie.

### Préparation à la passation : prêt pour Muse, Prose et Forge

Questions ouvertes, à régler avant l'étape 5 :

1. ~~**Mode sombre**~~ : **réglé le 2026-12-15** — thème clair seulement au lancement, tokens nommés pour un thème sombre ultérieur ([tokens.md](tokens.md)).
2. **Fournisseur de tuiles de carte** : coût et conditions d'usage compatibles avec un site statique.
3. **Échelle de prix** (gratuit / $ / $$… ou fourchettes en dollars).
4. **Liste définitive des catégories** (6–8 verbes).
5. **Validation juridique** : Loi 96 (langue) et droit à l'image (photos de personnes).
6. ~~**Espacement et rayons**~~ : **réglé le 2026-12-15** par Muse — grille de 8 px (pas de 12 px), rayons 8/12 px, aucune ombre ; focus à 3 px ([tokens.md](tokens.md)).
