<script lang="ts">
	import { page } from '$app/stores';
	import { browser } from '$app/environment';
	import { beforeNavigate, afterNavigate } from '$app/navigation';
	import { onMount } from 'svelte';
	import { theme, nextTheme, themeLabel } from '$lib/stores/theme';
	import { vimMode, vimPending, vimHelpOpen } from '$lib/stores/vim';

	let time = $state(new Date());
	let isNavigating = $state(false);
	let online = $state(true);
	let copied = $state(false);

	// Navigation indicator (must be registered during component init)
	beforeNavigate(() => (isNavigating = true));
	afterNavigate(() => (isNavigating = false));

	onMount(() => {
		const timer = setInterval(() => (time = new Date()), 1000);

		online = navigator.onLine;
		const onOn = () => (online = true);
		const onOff = () => (online = false);
		window.addEventListener('online', onOn);
		window.addEventListener('offline', onOff);

		return () => {
			clearInterval(timer);
			window.removeEventListener('online', onOn);
			window.removeEventListener('offline', onOff);
		};
	});

	const currentTheme = $derived($theme);

	async function copyCurrentPath() {
		if (!browser) return;
		try {
			await navigator.clipboard?.writeText($page.url.pathname);
			copied = true;
			setTimeout(() => (copied = false), 1200);
		} catch (error) {
			console.warn('Failed to copy the current path to the clipboard.', error);
		}
	}
</script>

<div class="statusbar" role="contentinfo" aria-label="Barra de estado" class:loading={isNavigating}>
	<div class="sb-left">
		<span class="seg seg-mode" class:seg-mode-hint={$vimMode === 'HINT'}>{$vimMode}</span>
		{#if $vimPending}
			<span class="seg seg-pending" aria-live="polite">{$vimPending}</span>
		{/if}
		<span class="seg seg-title">Caffeine Overflow</span>
	</div>
	<div class="sb-center truncate">
		<button
			class="seg seg-path clickable truncate"
			title={copied ? 'Copiado ✓' : 'Copiar ruta'}
			aria-live="polite"
			onclick={copyCurrentPath}
		>
			{$page.url.pathname}
		</button>
	</div>
	<div class="sb-right">
		<span class="seg seg-net" title={online ? 'Conexión en línea' : 'Conexión perdida'}>
			<span class={`seg-dot ${online ? 'online' : 'offline'}`} aria-hidden="true"></span>
			<span class="sr-only">{online ? 'Online' : 'Offline'}</span>
			<span class="seg-net-label" aria-hidden="true">{online ? 'Online' : 'Offline'}</span>
		</span>
		<button
			class="seg seg-theme clickable"
			title={`Cambiar tema: ${themeLabel(currentTheme)}`}
			onclick={nextTheme}
		>
			{themeLabel(currentTheme)}
		</button>
		<button
			class="seg seg-help clickable"
			title="Atajos de teclado (?)"
			aria-haspopup="dialog"
			onclick={() => vimHelpOpen.update((open) => !open)}
		>
			?
		</button>
		<span class="seg seg-time" aria-live="polite">
			{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
		</span>
	</div>
	<div class="sb-border" aria-hidden="true"></div>
</div>
