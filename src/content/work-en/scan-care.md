---
title: Scan Care — Medication reminders from a scanned prescription
publishDate: 2026-01-23 00:00:00
img: /assets/scancare-cover.jpg
img_alt: Scan Care, a mobile app that sets medication reminders by scanning a prescription
description: |
  A mobile app that scans a medical prescription and notifies users so they never forget their treatment, using OCR and AI.
tags:
  - React Native
  - TypeScript
  - Expo
  - AI / OCR (Mistral)
  - Firebase
order: 3
---

## Never forget to take your medication again

> Context

Scan Care starts from a simple, universal problem: people forget to take their medication, or can't always read a handwritten prescription. The app lets you take a photo of your prescription and automatically identifies the prescribed medications and their frequency, then schedules matching reminders.

> My contribution: the technical core of the project

On this group project, I was responsible for the most critical part: the **recognition pipeline**. Concretely, I built the prescription photo capture and file upload, the call to the **Mistral** AI API to interpret the document, the OCR step to extract the raw text, then a **matching** script that compares the detected text (often imperfect) against a reference database of medications, to reliably identify each one despite reading errors. Everything returns a structured JSON response that the app then uses. I also took part in a refactoring pass on this pipeline and in part of the React Native front end.

The rest of the team worked on authentication (Firebase), reminders and notifications, and part of the interface.

> Tech stack

- **Mobile front end**: React Native, Expo, TypeScript, React Navigation
- **AI / OCR**: Mistral AI API
- **Back end**: Firebase (authentication, storage)

You can browse the project on <a href="https://github.com/armanceau/scan-care">GitHub</a>.
