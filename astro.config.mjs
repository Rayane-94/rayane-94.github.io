import { defineConfig } from 'astro/config';

import icon from "astro-icon";

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://rayane-94.github.io',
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
