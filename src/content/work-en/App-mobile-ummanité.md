---
title: Ummanité mobile app
publishDate: 2023-04-01 00:00:00
img: /assets/ramasse-cover-en.jpg
img_alt: Mockup of the Ramasse mobile app for the Ummanité charity, showing the driver and admin screens
description: |
  This is the project I'm proudest of. I'm building a mobile app for the Ummanité charity, which I started during my work-study program and keep developing as a volunteer in my free time. I'm still grateful for the trust they placed in me.
tags:
  - React Native / Expo
  - Node.js / Express
  - MongoDB
  - Cloudinary
order: 1
---

### The Ummanité charity

Ummanité is a non-profit that helps people in precarious situations, through three branches: **social** (street outreach, food parcels), **health** and **water** (wells and boreholes).

Learn more: [ummanite.org](https://ummanite.org/).

---

### The need

The charity collects unsold food from partners such as **Carrefour** and **Leclerc**, then sorts and redistributes it. In French this is called *la ramasse*. Every pickup must be declared with a contract, and until now everything was tracked on paper and over the phone.

### The app

- **Contract scanning**: the driver takes a photo of the contract, the image is stored on Cloudinary and the text is extracted with OCR.
- **Real-time GPS tracking of the truck**: volunteers at the warehouse know when it's coming back and can get ready to sort.
- **Admin area**: rounds, partners, accounts and statistics.

### My role

I run the project from start to finish: **needs analysis and meetings with the charity, mockups, development, testing, deployment and field testing** with the drivers. The project means a lot to me, so I keep moving it forward in my free time.

One example: the AI-generated OCR code made up text on blurry photos instead of returning an error. I added an image quality check upstream to **test what the AI didn't test**.

### Project status

The app is still in development and currently in **internal testing on the Google Play Console**. The mockups (image above) have been approved by the charity and serve as the reference for the rest of the development. It's an internal tool for the charity, so the code isn't public.

Alongside the app, I also built a small side project for the charity: an [automation of the volunteer schedule](/en/work/automatisation-planning-benevoles) on WhatsApp.

**Stack**: React Native (Expo), Node.js / Express, MongoDB, Cloudinary, Figma.
