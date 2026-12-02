[English](README.md) · **Français**

# eDNA Student Hub

**Une carte partagée des méthodes de l'ADN environnemental, et des chercheurs qui les utilisent.**

[Version de test en ligne](https://ingevision.cloud/edna/app/) · [Fiche du projet](https://ingevision.cloud/?p=edna-student-hub) · [Auteur](#auteur)

Ce dépôt est une vitrine. Il contient cette description, un enregistrement d'écran et un schéma d'architecture. Le code de l'application appartient au laboratoire de recherche client et reste privé. Dans l'application, le produit s'appelle *eDNA Hub*.

[![Enregistrement d'écran : le globe de l'accueil, la carte ouverte sur l'étape labo, une fiche de méthode, le filtre par chercheur, une question du forum, puis l'anglais et le thème clair](docs/demo.fr.webp)](https://ingevision.cloud/edna/app/)

<details><summary>Le même enregistrement avec l'interface en anglais</summary>

![Enregistrement d'écran avec l'interface en anglais](docs/demo.webp)

</details>

*Enregistré sur la version de test le 17 novembre 2026. Les personnes et les labos montrés sont fictifs. La version en ligne a depuis changé l'en-tête et le menu de l'accueil.*

## Le problème

Des doctorants et des chercheurs travaillent sur l'ADN environnemental (ADNe) prélevé dans l'air, le sol, l'eau ou des échantillons anciens. Chaque labo a ses méthodes, et personne ne voit d'un coup d'œil qui utilise quelle méthode à quelle étape du protocole. La plateforme réunit méthodes, personnes, labos, questions et séminaires en un seul endroit, consultable sans compte.

## Utilisation

- **Carte des méthodes.** Six étapes, de la question écologique aux statistiques. Un clic ouvre une étape, puis un groupe de méthodes, puis la fiche d'une méthode avec ses articles de référence.
- **Filtres.** Par milieu (air, sol, eau douce, marin, microbiome, ADN ancien), par chercheur ou par labo.
- **Personnes et labos.** Un annuaire des chercheurs avec les méthodes qu'ils utilisent, et une page par labo.
- **Forum et séminaires.** Questions rangées par étape ; séminaires mensuels, avec un fichier d'agenda à télécharger.
- **Comptes.** La lecture se fait sans compte. Un étudiant demande l'accès et un responsable de labo l'accepte ; les membres proposent des méthodes et les responsables les valident.
- **Console d'administration.** Actualités, séminaires, rôles et droits, import du tableur, et le décompte mensuel des articles publiés par méthode, tiré d'OpenAlex.

## Architecture

![Architecture : le navigateur charge l'application depuis le VPS, lit et écrit la base Supabase selon le rôle de l'utilisateur, importe les publications d'ORCID et de Crossref et compte les articles sur OpenAlex ; les e-mails sortants attendent dans une file](docs/architecture.fr.svg)

- **Interface.** Une application monopage en React 19 et TypeScript, construite avec Vite, servie en fichiers statiques par nginx derrière Traefik sur un VPS.
- **Données et droits.** Supabase (PostgreSQL, authentification, stockage de fichiers), hébergé dans l'UE. Les règles d'accès sont appliquées dans la base par des droits par ligne : chaque rôle ne lit et n'écrit que ce qui lui est permis.
- **3D.** Three.js dessine le globe de l'accueil et la carte des étapes ; une version sans 3D existe.
- **Sources externes.** ORCID et Crossref pour importer les publications d'un chercheur par DOI ; OpenAlex pour compter les articles par méthode.
- **Tests.** Tests unitaires avec Vitest et tests de bout en bout avec Playwright, dans le dépôt privé.

## Mon rôle

J'ai conçu l'application avec le labo sur une maquette interactive, puis je l'ai construite et déployée en cinq jalons, chacun contrôlé sur l'application déployée avant de passer au suivant.

## État et limites

- **Version.** Version de test en ligne depuis le 10 novembre 2026, non indexée par les moteurs de recherche, en attente des retours du labo.
- **E-mails.** Les e-mails sortants sont mis en file et ne partent pas tant que le labo n'a pas choisi d'adresse d'expédition.
- **Code.** Privé : ce dépôt ne se construit pas et ne s'exécute pas.

## Auteur

**Anthony Hunt**, ingénieur IA à Albi · [ingevision.cloud](https://ingevision.cloud/?p=edna-student-hub) · [LinkedIn](https://www.linkedin.com/in/anthony-hunt-3948a9196) · [GitHub](https://github.com/anthohunt)

Textes, enregistrement et schéma : tous droits réservés, voir [LICENSE](LICENSE).
