<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import Navigation from '$lib/components/Navigation.svelte';
	import StatusBar from '$lib/components/StatusBar.svelte';
	import VimKeys from '$lib/components/VimKeys.svelte';

	let { children } = $props();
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
