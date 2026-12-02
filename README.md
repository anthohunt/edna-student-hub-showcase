**English** · [Français](README.fr.md)

# eDNA Student Hub

**A shared map of environmental DNA methods, and of the researchers who use them.**

[Live test version](https://ingevision.cloud/edna/app/) · [Project page](https://ingevision.cloud/?lang=en&p=edna-student-hub) · [Author](#author)

This repository is a showcase. It contains this description, a screen recording and an architecture diagram. The application code belongs to the client research lab and is private. In the app, the product is titled *eDNA Hub*.

[![Screen recording: the home globe, the map opened on the labwork stage, a method sheet, the researcher filter, a forum question, then French and the light theme](docs/demo.webp)](https://ingevision.cloud/edna/app/)

<details><summary>Same recording with the interface in French</summary>

![Screen recording with the interface in French](docs/demo.fr.webp)

</details>

*Recorded on the test version on 17 November 2026. People and labs shown are fictional. The live version has since changed its home page header and menu.*

## The problem

PhD students and researchers work on environmental DNA (eDNA) sampled from air, soil, water or ancient material. Each lab has its own methods, and nobody can see at a glance who uses which method at which stage of the protocol. The hub puts methods, people, labs, questions and seminars in one place that anyone can read without an account.

## Using it

- **Map of methods.** Six stages, from the ecological question to the statistics. A click opens a stage, then a group of methods, then a method sheet with its reference papers.
- **Filters.** By environment (air, soil, freshwater, marine, microbiome, ancient DNA), by researcher or by lab.
- **People and labs.** A directory of researchers with the methods they use, and a page per lab.
- **Forum and seminars.** Questions filed by stage; monthly seminars, with a calendar file to download.
- **Accounts.** Reading needs no account. A student requests access and a lab manager accepts it; members propose methods and managers validate them.
- **Admin console.** News, seminars, roles and rights, spreadsheet import, and a monthly count of published articles per method from OpenAlex.

## Architecture

![Architecture: the browser loads the web app from the VPS, reads and writes the Supabase database according to the user's role, imports publications from ORCID and Crossref and counts articles on OpenAlex; outgoing emails wait in a queue](docs/architecture.svg)

- **Front end.** A single-page app in React 19 and TypeScript, built with Vite, served as static files by nginx behind Traefik on a VPS.
- **Data and rights.** Supabase (PostgreSQL, authentication, file storage), hosted in the EU. Access rules are enforced in the database with row-level security, so each role only reads and writes what it is allowed to.
- **3D.** Three.js draws the home globe and the map of stages; a version without 3D is available.
- **External sources.** ORCID and Crossref to import a researcher's publications by DOI; OpenAlex to count articles per method.
- **Tests.** Unit tests with Vitest and end-to-end tests with Playwright, in the private repository.

## My role

I designed the app with the lab on an interactive mockup, then built and deployed it in five milestones, each one checked on the deployed app before the next started.

## Status and limits

- **Version.** Test version online since 10 November 2026, not indexed by search engines, waiting for the lab's feedback.
- **Emails.** Outgoing emails are queued and not sent until the lab chooses a sending address.
- **Code.** Private: this repository cannot be built or run.

## Author

**Anthony Hunt**, AI engineer in Albi, France · [ingevision.cloud](https://ingevision.cloud/?lang=en&p=edna-student-hub) · [LinkedIn](https://www.linkedin.com/in/anthony-hunt-3948a9196) · [GitHub](https://github.com/anthohunt)

Texts, recording and diagram: all rights reserved, see [LICENSE](LICENSE).
