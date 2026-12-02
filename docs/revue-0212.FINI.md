# Revue 02/12/2026 — edna-student-hub-showcase : terminé

- Branche : https://github.com/anthohunt/edna-student-hub-showcase/tree/revue-0212
- Run CI vert (tests + contrôles du dépôt + liens externes) : https://github.com/anthohunt/edna-student-hub-showcase/actions/runs/46907567045
- Audit complet (40 critiques, 7 Haute, 15 Moyenne, 18 Basse) : [docs/audit-0212.md](audit-0212.md)
- `main` n'a pas été touchée ; aucun réglage GitHub n'a été modifié ; la branche `refonte` n'a pas été touchée.

## Ce qui a été fait (commits sur `revue-0212`)

1. `.claude/settings.json` retiré, `.gitignore` ajouté (`.claude/`, fichiers d'éditeur et d'OS).
2. Les 6 captures PNG de la v1 (plateforme vide, masquage incomplet, 1,5 Mo) remplacées par les fichiers finaux de `refonte`, **sans son historique** (donc sans les liens Google Drive) : enregistrement d'écran réel avec personnes et labos fictifs (EN et FR), schéma d'architecture sobre (EN et FR).
3. README anglais et français réécrits : titre, phrase d'accroche, lien vers la démo en tête ; ce que contient le dépôt ; problème ; utilisation ; architecture ; mon rôle ; état et limites ; auteur en pied de page. Chiffres non prouvés retirés (89 tests, 87 histoires, 322/322, sept scénarios). Jargon retiré. Version FR qui montre d'abord l'enregistrement et le schéma en français.
4. `LICENSE` : tous droits réservés sur les textes, l'enregistrement et le schéma.
5. `scripts/check-showcase.mjs` + `test/check-showcase.test.mjs` (7 tests, Node seul, sans dépendance) et `.github/workflows/checks.yml` : liens, images, ancres, texte alternatif, URL nues, symétrie EN/FR, poids des images, licence, données privées (e-mails, chemins, IP, clés, liens Drive, `.claude/`), liens externes avec lychee.

## Suivi des 40 critiques

| # | Gravité | Critique | Statut |
|---|---|---|---|
| A1 | Haute | `.claude/settings.json` publié | **fait** (fichier retiré, ignoré, bloqué par la CI). Le commit `dcb38ce` qui l'ajoute reste dans l'historique de `revue-0212` : **à valider par Anthony** → fusionner en *squash*. |
| A2 | Moyenne | Liens Google Drive dans l'historique de `refonte` | **à valider par Anthony** : vérifier que les deux vidéos Drive sont privées ou supprimées, puis supprimer la branche `refonte` (son contenu est repris sans historique ici). |
| A3 | Moyenne | Masquage incomplet dans `05-seminars.png` | **fait** (capture retirée du dépôt ; elle reste dans l'historique de `main`). |
| A4 | Moyenne | Masquage par libellés génériques | **fait** (enregistrement avec données fictives, écrit sous l'image). |
| A5 | Basse | Commits non signés | **à valider par Anthony** (nécessite sa clé SSH/GPG). |
| A6 | Haute | Captures d'une ancienne version | **en partie** : l'enregistrement est daté (17/11/2026) et le README dit que l'en-tête et le menu ont changé depuis. **Non fait** : nouvel enregistrement de la version en ligne (raison : la base Supabase de la démo est bloquée depuis cet environnement, la démo s'y affiche vide). |
| A7 | Haute | Deux noms (« eDNA Student Hub » / « eDNA Hub ») | **en partie** : le README dit que l'appli s'appelle *eDNA Hub*. **À valider par Anthony** : choisir un nom unique (dépôt, fiche, appli). |
| A8 | Haute | `refonte` jamais fusionnée | **fait sur `revue-0212`** (contenu repris et amélioré). **À valider** : fusion dans `main`. |
| A9 | Moyenne | Adresses FR dans la démo EN, pas de page 404 | **non fait** (code de l'appli privé, hors de ce dépôt) → geste de production ci-dessous. |
| A10 | Moyenne | Filtres de l'annuaire en français dans la démo EN | **non fait** (code privé) → production. |
| A11 | Moyenne | Fautes d'anglais dans la démo | **non fait** (code privé) → production. |
| A12 | Basse | Aucun message si la base est injoignable | **non fait** (code privé) → production. |
| A13 | Basse | Pas de méta description / Open Graph | **non fait** (code privé) → production. Le README dit maintenant « not indexed by search engines ». |
| A14 | Haute | Captures d'une plateforme vide | **fait** (l'enregistrement montre labos, chercheurs, discussions). |
| A15 | Moyenne | Chiffres incohérents entre captures | **fait** (captures retirées, plus de chiffre de méthodes dans le README). |
| A16 | Moyenne | Capture téléphone qui dément « usable on a phone » | **fait côté dépôt** (capture et affirmation retirées). Le défaut d'affichage mobile reste à corriger dans l'appli → production. |
| A17 | Basse | Défauts d'interface sur les captures | **fait** (captures retirées). |
| A18 | Basse | Fiche « DNA metabarcoding » mal classée | **fait côté dépôt** (capture retirée) ; taxonomie à valider avec le client. |
| A19 | Basse | Images lourdes (1,5 Mo de PNG) | **fait** (deux enregistrements WebP < 500 Ko ; limite de 600 Ko contrôlée par la CI). |
| A20 | Basse | Pas de thème clair ni de français ; 1440 px | **fait** (l'enregistrement montre le français et le thème clair ; affirmation 1280/390/360 retirée). |
| A21 | Haute | Lien de démo enfoui ; champ « Website » | **fait** dans le README (ligne 7). Champ « Website » : **proposé** ci-dessous. |
| A22 | Haute | Chiffres non prouvés | **fait** (retirés). **À valider par Anthony** : publier un extrait anonymisé du rapport de tests pour pouvoir les remettre. |
| A23 | Moyenne | Ni architecture, ni rôle, ni limites | **fait**. |
| A24 | Moyenne | Ordre de lecture inversé | **fait** (titre, accroche, liens, visuel ; auteur en bas). |
| A25 | Moyenne | Jargon | **fait**. |
| A26 | Basse | Contradiction sur la propriété du code | **fait** (« belongs to the client research lab »). |
| A27 | Basse | Espace avant le point après l'URL | **fait** (+ contrôle « URL nue » dans la CI). |
| A28 | Basse | Versions EN/FR non symétriques | **fait** (+ contrôle du nombre de sections dans la CI). |
| A29 | Basse | Anglicismes dans la version FR | **fait** (« application », « plateforme », « e-mails » ; plus de « pipeline »). |
| A30 | Basse | Pas d'appel à l'action ni de contact | **en partie** (section « Author » avec liens, ancre en tête). **À valider par Anthony** : ajouter une adresse de contact ou « disponible pour des missions ». |
| A31 | Moyenne | Pas de licence | **fait** (`LICENSE`, tous droits réservés). **À valider par Anthony** si une licence ouverte (ex. CC BY-NC) est préférée. |
| A32 | Moyenne | Ni release ni tag | **proposé** ci-dessous (geste GitHub). |
| A33 | Basse | Topics trop maigres | **proposé** ci-dessous. |
| A34 | Basse | Issues désactivées sans autre canal | **en partie** (liens de contact en pied de README). Activation des issues **proposée**. |
| A35 | Moyenne | Branches de travail publiques | **à valider par Anthony** : supprimer `refonte` et `revue-0212` après fusion. |
| A36 | Basse | Messages de commit en deux langues | **fait** pour les nouveaux commits (anglais, un commit par intention) ; l'historique de `main` n'est pas réécrit. |
| A37 | Basse | Dépôt de 8,2 Mo à cause des binaires remplacés | **non fait** (réécrire l'historique est interdit) ; une fusion en *squash* de `revue-0212` évite d'y ajouter les binaires de `refonte`. |
| A38 | Moyenne | Aucune CI | **fait** (run vert ci-dessus). |
| A39 | Basse | Aucun élément technique vérifiable | **non fait** (raison : un extrait du code ou un test demande l'accord du labo client). |
| A40 | Basse | En retrait des vitrines de référence | **fait** (visuel cliquable vers la démo, barre de liens, phrase « ce dépôt contient »). |

## Réglages GitHub proposés (non appliqués)

- **Description** : `Showcase of eDNA Hub, a web app that maps environmental DNA methods and the researchers who use them. React, TypeScript, Supabase, Three.js. Code is private.`
- **Site (homepage)** : `https://ingevision.cloud/edna/app/` (la démo ; la fiche projet est déjà liée en tête du README).
- **Topics** : `environmental-dna`, `edna`, `bioinformatics`, `react`, `typescript`, `supabase`, `threejs`, `vite`, `web-app`, `showcase`, `portfolio`.
- **Issues** : les activer, ou laisser désactivées (le README donne les liens de contact).
- **Release** : `v1.0` sur le commit de fusion, titre « Version 1 (test version, November 2026) », notes : version de test en ligne depuis le 10/11/2026, e-mails en file.

Commandes exactes, à lancer par Anthony s'il valide :

```sh
gh api -X PATCH repos/anthohunt/edna-student-hub-showcase \
  -f description='Showcase of eDNA Hub, a web app that maps environmental DNA methods and the researchers who use them. React, TypeScript, Supabase, Three.js. Code is private.' \
  -f homepage='https://ingevision.cloud/edna/app/'
gh api -X PUT repos/anthohunt/edna-student-hub-showcase/topics \
  -f 'names[]=environmental-dna' -f 'names[]=edna' -f 'names[]=bioinformatics' -f 'names[]=react' \
  -f 'names[]=typescript' -f 'names[]=supabase' -f 'names[]=threejs' -f 'names[]=vite' \
  -f 'names[]=web-app' -f 'names[]=showcase' -f 'names[]=portfolio'
```

## Gestes à valider par Anthony

1. **Fusion** : fusionner `revue-0212` dans `main` en *squash* (le commit `.claude/settings.json` n'entre pas dans `main`). Avant, retirer `docs/audit-0212.md` et ce fichier si la vitrine ne doit pas les montrer.
2. **Branches** : supprimer `refonte` (après avoir vérifié que les deux vidéos Google Drive citées dans son historique sont privées ou supprimées), puis `revue-0212`.
3. **Release** `v1.0` et réglages ci-dessus.
4. **Nouvel enregistrement** de la version en ligne actuelle, avec les mêmes données fictives, puis mise à jour de la phrase de date sous l'image.
5. **Nom** : choisir entre « eDNA Student Hub » et « eDNA Hub » (dépôt, fiche ingevision.cloud, appli).

## Gestes de production (appli privée, hors de ce dépôt)

- Adresses en anglais ou neutres (`/map`, `/directory`…) et page « introuvable » (A9).
- Libellés des filtres de l'annuaire traduits (A10).
- Pluriels et fautes : « 0 people », « No upcoming seminar », « Free to join », « DESIGN AND BUILD: » (A11).
- Message « données indisponibles, réessayer » quand la base ne répond pas (A12).
- `meta description` et balises Open Graph (A13).
- Étiquettes du globe et bouton « Feedback » sur téléphone (A16).
