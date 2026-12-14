import { posts } from '$lib/posts';
import { SITE_URL } from '$lib/site';

export const prerender = true;

// Every page route in the project, found at build time.
const pageFiles = Object.keys(import.meta.glob('/src/routes/**/+page.{svelte,svx}'));

export function GET() {
	const listedPosts = new Map(posts.map((post) => [post.path as string, post.date]));

	const paths = pageFiles
		.map((file) => file.replace('/src/routes', '').replace(/\/\+page\.(svelte|svx)$/, '') || '/')
		// Skip dynamic routes, and blog pages that are not on the /blog list.
		.filter((path) => !path.includes('['))
		.filter((path) => !path.startsWith('/blog/') || listedPosts.has(path))
		.sort((a, b) => {
			const rank = (p: string) => (p === '/' ? 0 : p === '/blog' ? 1 : listedPosts.has(p) ? 2 : 3);
			return (
				rank(a) - rank(b) ||
				(listedPosts.get(b) ?? '').localeCompare(listedPosts.get(a) ?? '') ||
				a.localeCompare(b)
			);
		});

	const urls = paths
		.map((path) => {
			const lastmod = listedPosts.get(path);
			return `\t<url>\n\t\t<loc>${SITE_URL}${path}</loc>${lastmod ? `\n\t\t<lastmod>${lastmod}</lastmod>` : ''}\n\t</url>`;
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
	return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
