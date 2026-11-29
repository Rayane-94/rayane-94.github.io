---
title: Messenger-style chat app
publishDate: 2025-03-04 00:00:00
img: /assets/messenger-cover-en.jpg
img_alt: Interface of the real-time chat app, with the conversation list and an open conversation
description: |
  A real-time chat app built as a team, with React, NestJS, RabbitMQ and GraphQL.
order: 6
tags:
  - React
  - NestJS
  - GraphQL
---

This was a three-person group project. It's a real-time chat app, inspired by Messenger, that lets users sign up, log in, start one-to-one conversations and exchange messages instantly.

We built the back end with NestJS, using GraphQL for queries and mutations, and RabbitMQ to handle messages asynchronously. Messages are stored in a database through Prisma, then broadcast in real time with GraphQL subscriptions.

The front end, built with React and TypeScript, uses Apollo Client to talk to the GraphQL API and receive messages instantly over WebSocket.

This web project, built as a team at the end of the school year in just over a week, helped me strengthen my full stack skills by putting into practice most of the technologies covered at EFREI. It also helped me grow as a team player, by taking an active part in designing a modern, functional and well-structured application.

You can browse the full project in this <a href="https://github.com/gyom2003/efrei-projet-web">GitHub</a> repository.
