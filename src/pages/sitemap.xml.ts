import type { APIRoute } from 'astro';

// /sitemap.xml renvoie vers le sitemap généré par @astrojs/sitemap (toujours à jour,
// avec les versions française et anglaise). On garde cette adresse car c'est celle
// déclarée dans Google Search Console.
export const GET: APIRoute = ({ site }) => {
	const index = new URL('sitemap-0.xml', site).href;
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${index}</loc></sitemap>
</sitemapindex>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
