---
title: App mobile Ummanité
publishDate: 2023-04-01 00:00:00
img: /assets/ramasse-cover.jpg
img_alt: Maquette de l'application mobile Ramasse pour l'association Ummanité, avec les écrans chauffeur et administrateur
description: |
  Ce projet est ma plus grande fierté. Je développe une application mobile pour l'association Ummanité, commencée pendant mon alternance et que je continue bénévolement sur mon temps libre. Je les remercie encore de m'avoir fait confiance.
tags:
  - React Native / Expo
  - Node.js / Express
  - MongoDB
  - Cloudinary
order: 1
---

### L'association Ummanité

Ummanité est une association à but non lucratif qui vient en aide aux personnes en situation de précarité, autour de trois pôles : **social** (maraudes, colis alimentaires), **santé** et **eau** (forages et puits).

Pour en savoir plus : [ummanite.org](https://ummanite.org/).

---

### Le besoin

L'association récupère auprès de partenaires comme **Carrefour** ou **Leclerc** des denrées invendues, qui sont ensuite triées et redistribuées : c'est la **ramasse**. Chaque collecte doit être déclarée par un contrat, et le suivi se faisait jusqu'ici avec du papier et des appels.

### L'application

- **Scan des contrats** : le chauffeur photographie le contrat, l'image est stockée sur Cloudinary et le texte extrait par OCR.
- **Suivi GPS du camion en temps réel** : les bénévoles au local savent quand il revient et préparent le tri.
- **Espace administrateur** : tournées, partenaires, comptes et statistiques.

### Mon rôle

Je porte le projet sur toute sa durée : **analyse du besoin et réunions avec l'association, maquettes, développement, tests, déploiement et tests sur le terrain** avec les chauffeurs. Le projet me tient à cœur, alors je continue de le faire avancer sur mon temps libre.

Un exemple : l'OCR généré avec l'IA inventait du texte sur les photos floues au lieu de renvoyer une erreur. J'ai ajouté un contrôle de qualité de l'image en amont pour **tester ce que l'IA ne testait pas**.

### Où en est le projet

L'application est toujours en développement et actuellement en **test interne sur le Google Play Console**. Les maquettes (image ci-dessus) ont été validées avec l'association et servent de référence pour la suite du développement. C'est un outil interne à l'association, le code n'est donc pas public.

À côté de l'application, j'ai aussi développé un petit projet annexe pour l'association : une [automatisation du planning des bénévoles](/work/automatisation-planning-benevoles) sur WhatsApp.

**Stack** : React Native (Expo), Node.js / Express, MongoDB, Cloudinary, Figma.
