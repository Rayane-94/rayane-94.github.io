---
title: Automatisation du planning bénévoles
publishDate: 2026-11-01 00:00:00
img: /assets/planning-benevoles-cover.jpg
img_alt: Automatisation du planning bénévoles, avec un sondage de présence WhatsApp, une demande de confirmation en privé et le Google Sheet du référent
description: |
  Petit projet annexe à l'application mobile Ummanité : une automatisation qui gère tout le planning des bénévoles dans WhatsApp (annonces, sondages, confirmations de présence, liste finale), pilotée par l'équipe depuis un simple Google Sheet.
tags:
  - Node.js / TypeScript
  - WAHA (API WhatsApp)
  - Google Sheets API
  - Docker
  - VPS Oracle Cloud
order: 2
---

Le code est public sur <a href="https://github.com/Rayane-94/Asso_Planning_benevoles">GitHub</a>.

### Le besoin

En parallèle de l'[application mobile](/work/app-mobile-ummanité), j'ai remarqué qu'une partie importante de l'organisation des bénévoles chez Ummanité reposait sur un travail manuel. Pour chaque action (maraude, collecte, paniers anti-gaspi, tri...), une responsable publiait un sondage dans le groupe WhatsApp, relevait les réponses, envoyait les confirmations une par une et rédigeait la liste finale. Pour une association de cette taille, cette tâche représentait une charge de travail importante et répétitive.

J'ai proposé l'idée d'automatiser ce suivi, nous en avons discuté avec l'équipe, puis je l'ai mis en place. L'objectif : faire gagner du temps à l'équipe et fiabiliser le suivi des présences.

### Ce que fait l'automatisation

Le référent ajoute une action dans le Google Sheet. L'outil s'occupe du reste :

| Quand | Ce qui se passe |
|---|---|
| J-7 | Annonce et sondage dans le groupe (créneaux ou « dispo / pas dispo ») |
| À chaque vote | Inscription ou retrait automatique dans le Sheet |
| J-2 | Demande de confirmation en message privé, avec un sondage Oui / Non |
| J-1 | Liste finale des confirmés publiée dans le groupe |
| Après la liste | Si quelqu'un se désiste, le référent est prévenu |
| Vendredi soir | Récap de la semaine |

Le Google Sheet sert à la fois de **base de données** et d'**interface pour l'équipe** : onglets Présents et Absents mis à jour automatiquement, heures et textes des messages réglables sans toucher au code, et un onglet Commandes pour tout relancer à la main.

### Mon rôle

J'ai mené le projet seul : réunions avec l'équipe pour comprendre le process, choix de l'architecture, développement, tests, tests réels dans un groupe WhatsApp de test, puis déploiement en production.

Quelques choix dont je suis content :

- **Le code métier ne dépend ni de WhatsApp ni de Google.** Il passe par des interfaces (architecture ports et adaptateurs). Si l'API WhatsApp casse, on peut en brancher une autre sans réécrire la logique.
- **Aucun message en double**, même si le serveur redémarre en plein envoi. En cas de doute, l'outil ne fait rien et l'écrit dans un journal.
- **Plus de 300 tests Vitest**, dont la simulation d'une semaine complète avec une horloge simulée, lancés par GitHub Actions à chaque push.
- **Une sentinelle** (petit script Google Apps Script) qui envoie un e-mail si le serveur s'arrête.

### Hébergement

L'outil tourne sur un **VPS Oracle Cloud gratuit** (offre Always Free), avec Docker Compose.

Le projet a d'abord été une version Google Apps Script avec une API WhatsApp payante. Je l'ai abandonnée pour cette version auto-hébergée, gratuite pour l'association et en temps réel.

**Stack** : Node.js 24, TypeScript, Express, WAHA (API WhatsApp), API Google Sheets, Vitest, Docker Compose, GitHub Actions, VPS Oracle Cloud.

Vous pouvez consulter le code sur <a href="https://github.com/Rayane-94/Asso_Planning_benevoles">GitHub</a>.
