import { defineConfig } from 'astro/config';

import icon from "astro-icon";

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://rayane-94.github.io',
  // Astro 7 compresse le HTML en mode « jsx » par défaut, ce qui supprime les espaces
  // entre balises (ex. « SNCF Réseau <span>2 ans</span> »). On garde l'ancien comportement.
  compressHTML: true,
  // Français à la racine (/), anglais sous /en/
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    icon(),
    // Le sitemap relie chaque page à sa traduction (balises hreflang)
    sitemap({
      i18n: {
        defaultLocale: 'fr',
        locales: { fr: 'fr-FR', en: 'en-US' },
      },
    }),
  ],
});
