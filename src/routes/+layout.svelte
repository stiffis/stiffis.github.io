<script lang="ts">
	import '../app.css';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import favicon from '$lib/assets/favicon.svg';
	import Navigation from '$lib/components/Navigation.svelte';
	import StatusBar from '$lib/components/StatusBar.svelte';
	import VimKeys from '$lib/components/VimKeys.svelte';
	import { language } from '$lib/i18n';
	import { posts } from '$lib/posts';
	import { SITE_AUTHOR, SITE_NAME, SITE_TAGLINE, SITE_URL } from '$lib/site';

	let { children } = $props();

	// Link previews (WhatsApp, Instagram, X…) and search engines read these tags
	// from the prerendered HTML, which is in Spanish.
	const post = $derived(posts.find((p) => p.path === page.url.pathname));
	const url = $derived(SITE_URL + page.url.pathname);
	const image = $derived(`${SITE_URL}/og/${post ? post.slug : 'default'}.png`);
	const previewTitle = $derived(post ? post.title[$language] : SITE_NAME);
	const previewDescription = $derived(post ? post.excerpt[$language] : SITE_TAGLINE[$language]);

	// Structured data so search engines know a post is an article, and when it was written.
	const jsonLd = $derived(
		post
			? '<script type="application/ld+json">' +
					JSON.stringify({
						'@context': 'https://schema.org',
						'@type': 'BlogPosting',
						headline: post.title[$language],
						description: post.excerpt[$language],
						datePublished: post.date,
						inLanguage: $language,
						image,
						url,
						author: { '@type': 'Person', name: SITE_AUTHOR },
						keywords: post.hashtags.map((tag) => tag.slice(1)).join(', ')
					}).replace(/</g, '\\u003c') +
					'</' +
					'script>'
			: ''
	);

	// GoatCounter counts the first load by itself; count client-side navigations here.
	afterNavigate(({ type, to }) => {
		if (type === 'enter' || !to) return;
		const gc = (window as Window & { goatcounter?: { count: (o: { path: string }) => void } })
			.goatcounter;
		gc?.count({ path: to.url.pathname + to.url.search });
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="canonical" href={url} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:type" content={post ? 'article' : 'website'} />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={previewTitle} />
	<meta property="og:description" content={previewDescription} />
	<meta property="og:locale" content={$language === 'es' ? 'es_ES' : 'en_US'} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={previewTitle} />
	<meta name="twitter:card" content="summary_large_image" />
	{#if post}
		<meta property="article:published_time" content={post.date} />
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON built above from our own post list, with "<" escaped -->
		{@html jsonLd}
	{/if}
</svelte:head>

<div class="terminal-bg min-h-screen">
	<Navigation />
	<main class="pb-14">
		{@render children?.()}
	</main>
	<StatusBar />
	<VimKeys />
</div>
