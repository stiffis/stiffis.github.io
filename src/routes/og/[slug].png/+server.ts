import { error } from '@sveltejs/kit';
import { posts } from '$lib/posts';
import { renderOgImage } from '$lib/server/og';
import { SITE_TAGLINE } from '$lib/site';
import type { EntryGenerator, RequestHandler } from './$types';

export const prerender = true;

// One image per listed post, plus a default one for every other page.
export const entries: EntryGenerator = () => [
	{ slug: 'default' },
	...posts.map((post) => ({ slug: post.slug }))
];

export const GET: RequestHandler = ({ params }) => {
	const post = posts.find((p) => p.slug === params.slug);
	if (!post && params.slug !== 'default') error(404, 'Not found');

	const png = renderOgImage(
		post ? { title: post.title.es, tags: post.hashtags } : { title: SITE_TAGLINE.es, tags: [] }
	);
	return new Response(png as BodyInit, { headers: { 'Content-Type': 'image/png' } });
};
