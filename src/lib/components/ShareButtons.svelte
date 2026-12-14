<script lang="ts">
	import { faLinkedin, faWhatsapp, faXTwitter } from '@fortawesome/free-brands-svg-icons';
	import { faCheck, faLink, faShareNodes } from '@fortawesome/free-solid-svg-icons';
	import type { IconDefinition } from '@fortawesome/free-solid-svg-icons';
	import { onMount } from 'svelte';
	import { t } from '$lib/i18n';

	let { url, title }: { url: string; title: string } = $props();

	// The native share sheet only exists on some browsers (mostly phones).
	let canShare = $state(false);
	let copied = $state(false);
	let copiedTimer: ReturnType<typeof setTimeout> | undefined;

	onMount(() => {
		canShare = typeof navigator.share === 'function';
		return () => clearTimeout(copiedTimer);
	});

	const links = $derived([
		{
			label: 'WhatsApp',
			icon: faWhatsapp,
			href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`
		},
		{
			label: 'X',
			icon: faXTwitter,
			href: `https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`
		},
		{
			label: 'LinkedIn',
			icon: faLinkedin,
			href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
		}
	]);

	async function copyLink() {
		try {
			await navigator.clipboard.writeText(url);
			copied = true;
			clearTimeout(copiedTimer);
			copiedTimer = setTimeout(() => (copied = false), 2000);
		} catch {
			// The clipboard can be blocked (e.g. on plain http); the other buttons still work.
		}
	}

	async function shareNative() {
		try {
			await navigator.share({ title, url });
		} catch {
			// The user closed the share sheet.
		}
	}

	function viewBox(icon: IconDefinition) {
		return `0 0 ${icon.icon[0]} ${icon.icon[1]}`;
	}

	function pathData(icon: IconDefinition) {
		const d = icon.icon[4];
		return Array.isArray(d) ? d.join(' ') : d;
	}
</script>

{#snippet glyph(icon: IconDefinition)}
	<svg class="share-icon" viewBox={viewBox(icon)} aria-hidden="true">
		<path d={pathData(icon)} fill="currentColor" />
	</svg>
{/snippet}

<section class="share" aria-label={$t.share.title}>
	<p class="share-title">{$t.share.title}</p>
	<div class="share-buttons">
		{#if canShare}
			<button type="button" class="share-btn" onclick={shareNative}>
				{@render glyph(faShareNodes)}
				<span>{$t.share.native}</span>
			</button>
		{/if}
		<button type="button" class="share-btn" onclick={copyLink}>
			{@render glyph(copied ? faCheck : faLink)}
			<span>{copied ? $t.share.copied : $t.share.copy}</span>
		</button>
		{#each links as link (link.label)}
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external share URL -->
			<a class="share-btn" href={link.href} target="_blank" rel="noopener noreferrer">
				{@render glyph(link.icon)}
				<span>{link.label}</span>
			</a>
		{/each}
	</div>
	<p class="sr-only" aria-live="polite">{copied ? $t.share.copied : ''}</p>
</section>

<style>
	.share {
		padding-top: 1.5rem;
		border-top: 1px solid color-mix(in srgb, var(--c-text) 15%, transparent);
		font-family: var(--font-mono);
	}

	.share-title {
		margin-bottom: 0.75rem;
		font-size: 0.875rem;
		color: var(--c-subtext0);
	}

	.share-buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.share-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.45rem 0.85rem;
		border: 1px solid color-mix(in srgb, var(--c-accent) 55%, transparent);
		border-radius: 0.5rem;
		background: transparent;
		color: var(--c-accent);
		font-size: 0.875rem;
		text-decoration: none;
		cursor: pointer;
		transition:
			background-color 0.15s ease,
			color 0.15s ease;
	}

	.share-btn:hover,
	.share-btn:focus-visible {
		background: var(--c-accent);
		color: var(--c-base);
	}

	.share-icon {
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
	}
</style>
