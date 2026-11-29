import type { APIRoute } from 'astro';

// Généré à partir de `site` (astro.config.mjs) : rien à modifier lors d'un changement de domaine.
export const GET: APIRoute = ({ site }) => {
	const sitemap = new URL('sitemap.xml', site).href;
	return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
