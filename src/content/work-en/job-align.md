---
title: JobAlign — Resume / job offer analysis with local AI
publishDate: 2026-05-27 00:00:00
img: /assets/jobalign-cover.jpg
img_alt: JobAlign, a resume and job offer analyzer powered by local AI
description: |
  A resume and job offer analyzer powered by local AI, with a match score and cover letter generation.
tags:
  - Python / FastAPI
  - Local AI (Ollama)
  - TypeScript
order: 4
---

## Matching a resume with a job offer, without relying on an external API

> Context

JobAlign is a group project that answers a very practical question: how well does my resume actually match a job offer before I apply? What makes it stand out is that the AI runs **entirely locally** with Ollama, without sending any data to a third-party API (resumes are personal data): text extraction from the resume and offer PDFs, NLP analysis to identify technical skills, soft skills and experience, then a semantic similarity score between the two documents using embeddings.

> My contribution

On this three-person project, my work focused on two things: **automatic cover letter generation** (using the local LLM and building on the match analysis already computed between the resume and the offer, to produce a well-argued, personalized letter), and part of the **front end** (TypeScript/Vite), where users upload their documents and view the analysis results.

The rest of the team built the FastAPI API, PDF extraction, NLP (spaCy) and the embeddings/similarity computation (sentence-transformers).

> Tech stack

- **Back end**: Python, FastAPI
- **AI**: Ollama (local LLM)
- **Front end**: TypeScript, Vite
- **Deployment**: Docker / Docker Compose

You can browse the project on <a href="https://github.com/armanceau/JobAlign">GitHub</a>.
