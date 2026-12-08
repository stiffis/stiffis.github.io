<script lang="ts">
	import '../app.css';
	import { afterNavigate } from '$app/navigation';
	import favicon from '$lib/assets/favicon.svg';
	import Navigation from '$lib/components/Navigation.svelte';
	import StatusBar from '$lib/components/StatusBar.svelte';
	import VimKeys from '$lib/components/VimKeys.svelte';

	let { children } = $props();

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
</svelte:head>

<div class="terminal-bg min-h-screen">
	<Navigation />
	<main class="pb-14">
		{@render children?.()}
	</main>
	<StatusBar />
	<VimKeys />
</div>
