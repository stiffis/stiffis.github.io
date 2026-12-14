<script>
	import { page } from '$app/state';
	import ShareButtons from '$lib/components/ShareButtons.svelte';
	import TableOfContents from '$lib/components/TableOfContents.svelte';
	import { language } from '$lib/i18n';
	import { posts } from '$lib/posts';
	import { SITE_URL } from '$lib/site';

	let { children } = $props();

	let isBlogPostPage = $derived(
		page.url.pathname !== '/blog' && page.url.pathname.startsWith('/blog/')
	);
	let post = $derived(posts.find((p) => p.path === page.url.pathname));
</script>

<div class="blog-layout">
	{@render children?.()}

	{#if post}
		<div class="share-wrap">
			<ShareButtons url={SITE_URL + post.path} title={post.title[$language]} />
		</div>
	{/if}

	{#if isBlogPostPage}
		<TableOfContents />
	{/if}
</div>

<style>
	.blog-layout {
		position: relative;
	}

	/* Same column as the post text */
	.share-wrap {
		width: min(65ch, 100% - 2rem);
		margin: -1rem auto 0;
		padding-bottom: 3rem;
	}
</style>
