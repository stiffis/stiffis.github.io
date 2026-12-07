<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/stores';
	import { toggleLanguage, t } from '$lib/i18n';
	import { nextTheme, previousTheme } from '$lib/stores/theme';
	import { vimHelpOpen, vimMode, vimPending } from '$lib/stores/vim';

	type Hint = { label: string; element: HTMLElement; x: number; y: number };

	const SEQUENCE_TIMEOUT_MS = 1000;
	const SCROLL_STEP_PX = 80;
	const HINT_ALPHABET = 'asdfghjklqwertyuiopzxcvbnm';
	const HINTABLE =
		'a[href], button:not([disabled]), input:not([type="hidden"]):not([disabled]), textarea, select, [role="button"], [tabindex]:not([tabindex="-1"])';

	let hints: Hint[] = $state([]);
	let typedHint = $state('');
	let pending = '';
	let pendingTimer: ReturnType<typeof setTimeout> | undefined;

	const visibleHints = $derived(hints.filter((hint) => hint.label.startsWith(typedHint)));

	// ---- actions -------------------------------------------------------

	function scrollByAmount(top: number) {
		window.scrollBy({ top });
	}

	function jumpToSection(direction: 1 | -1) {
		const margin = 16;
		const tops = Array.from(document.querySelectorAll<HTMLElement>('.prose h2, .prose h3')).map(
			(heading) => heading.getBoundingClientRect().top + window.scrollY - margin
		);
		const y = window.scrollY;
		const target =
			direction === 1 ? tops.find((top) => top > y + 2) : tops.reverse().find((top) => top < y - 2);
		if (target !== undefined) window.scrollTo({ top: target });
	}

	function goUp() {
		const path = $page.url.pathname;
		if (path.startsWith('/blog/')) goto(resolve('/blog'));
		else if (path.startsWith('/cool-stuff/')) goto(resolve('/cool-stuff'));
		else goto(resolve('/'));
	}

	function focusSearch() {
		const input = document.querySelector<HTMLInputElement>(
			'main input[type="search"], main input[type="text"], main input:not([type])'
		);
		input?.focus();
		input?.select();
	}

	function makeLabels(count: number): string[] {
		const letters = HINT_ALPHABET.split('');
		if (count <= letters.length) return letters.slice(0, count);
		return letters.flatMap((a) => letters.map((b) => a + b)).slice(0, count);
	}

	function startHints() {
		const elements = Array.from(document.querySelectorAll<HTMLElement>(HINTABLE)).filter(
			(element) => {
				const rect = element.getBoundingClientRect();
				if (rect.width === 0 || rect.height === 0) return false;
				if (rect.bottom < 0 || rect.right < 0) return false;
				if (rect.top > window.innerHeight || rect.left > window.innerWidth) return false;
				return getComputedStyle(element).visibility !== 'hidden';
			}
		);
		if (elements.length === 0) return;

		const labels = makeLabels(elements.length);
		hints = elements.map((element, index) => {
			const rect = element.getBoundingClientRect();
			return {
				label: labels[index],
				element,
				x: Math.max(0, rect.left),
				y: Math.max(0, rect.top)
			};
		});
		typedHint = '';
		vimMode.set('HINT');
	}

	function stopHints() {
		hints = [];
		typedHint = '';
		vimMode.set('NORMAL');
	}

	function followHint(hint: Hint) {
		stopHints();
		const { element } = hint;
		if (element.matches('input, textarea, select')) {
			element.focus();
		} else {
			element.click();
		}
	}

	const commands: Record<string, () => void> = {
		j: () => scrollByAmount(SCROLL_STEP_PX),
		k: () => scrollByAmount(-SCROLL_STEP_PX),
		d: () => scrollByAmount(window.innerHeight / 2),
		u: () => scrollByAmount(-window.innerHeight / 2),
		gg: () => window.scrollTo({ top: 0 }),
		G: () => window.scrollTo({ top: document.documentElement.scrollHeight }),
		']]': () => jumpToSection(1),
		'[[': () => jumpToSection(-1),
		H: () => history.back(),
		L: () => history.forward(),
		f: startHints,
		gh: () => goto(resolve('/')),
		gb: () => goto(resolve('/blog')),
		gs: () => goto(resolve('/cool-stuff')),
		gc: () => goto(resolve('/contact')),
		gu: goUp,
		t: nextTheme,
		T: previousTheme,
		i: toggleLanguage,
		'/': focusSearch,
		'?': () => vimHelpOpen.update((open) => !open)
	};

	const commandNames = Object.keys(commands);

	// ---- key handling --------------------------------------------------

	function setPending(value: string) {
		pending = value;
		vimPending.set(value);
		clearTimeout(pendingTimer);
		if (value) pendingTimer = setTimeout(() => setPending(''), SEQUENCE_TIMEOUT_MS);
	}

	function isEditable(target: EventTarget | null) {
		if (!(target instanceof HTMLElement)) return false;
		return target.isContentEditable || target.matches('input, textarea, select');
	}

	function handleHintKey(event: KeyboardEvent) {
		event.preventDefault();
		if (event.key === 'Escape') return stopHints();
		if (event.key === 'Backspace') {
			typedHint = typedHint.slice(0, -1);
			return;
		}
		if (event.key.length !== 1) return;

		typedHint += event.key.toLowerCase();
		const matches = hints.filter((hint) => hint.label.startsWith(typedHint));
		if (matches.length === 0) return stopHints();
		const exact = matches.find((hint) => hint.label === typedHint);
		if (exact) followHint(exact);
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;

		if (hints.length > 0) return handleHintKey(event);

		if (event.key === 'Escape') {
			setPending('');
			if ($vimHelpOpen) vimHelpOpen.set(false);
			else if (isEditable(event.target)) (event.target as HTMLElement).blur();
			return;
		}

		if (isEditable(event.target) || event.key.length !== 1) return;

		const sequence = pending + event.key;
		const command = commands[sequence];
		const isPrefix = commandNames.some(
			(name) => name.length > sequence.length && name.startsWith(sequence)
		);

		if (command) {
			event.preventDefault();
			setPending('');
			command();
		} else if (isPrefix) {
			event.preventDefault();
			setPending(sequence);
		} else {
			setPending('');
		}
	}

	// ---- help ----------------------------------------------------------

	const helpRows = $derived([
		{ keys: ['j', 'k'], text: $t.vim.keys.scroll },
		{ keys: ['d', 'u'], text: $t.vim.keys.halfPage },
		{ keys: ['gg', 'G'], text: $t.vim.keys.topBottom },
		{ keys: [']]', '[['], text: $t.vim.keys.sections },
		{ keys: ['H', 'L'], text: $t.vim.keys.history },
		{ keys: ['f'], text: $t.vim.keys.hints },
		{ keys: ['gh'], text: $t.vim.keys.home },
		{ keys: ['gb'], text: $t.vim.keys.blog },
		{ keys: ['gs'], text: $t.vim.keys.coolStuff },
		{ keys: ['gc'], text: $t.vim.keys.contact },
		{ keys: ['gu'], text: $t.vim.keys.up },
		{ keys: ['t', 'T'], text: $t.vim.keys.theme },
		{ keys: ['i'], text: $t.vim.keys.language },
		{ keys: ['/'], text: $t.vim.keys.search },
		{ keys: ['?'], text: $t.vim.keys.help },
		{ keys: ['Esc'], text: $t.vim.keys.escape }
	]);
</script>

<svelte:window
	onkeydown={onKeydown}
	onscroll={() => hints.length > 0 && stopHints()}
	onresize={() => hints.length > 0 && stopHints()}
/>

{#if visibleHints.length > 0}
	<div class="vim-hints" aria-hidden="true">
		{#each visibleHints as hint (hint.label)}
			<span class="vim-hint" style:left="{hint.x}px" style:top="{hint.y}px">
				<span class="vim-hint-typed">{typedHint}</span>{hint.label.slice(typedHint.length)}
			</span>
		{/each}
	</div>
{/if}

{#if $vimHelpOpen}
	<div class="vim-help-backdrop" role="presentation" onclick={() => vimHelpOpen.set(false)}>
		<div
			class="vim-help panel"
			role="dialog"
			aria-modal="true"
			aria-labelledby="vim-help-title"
			tabindex="-1"
			onclick={(event) => event.stopPropagation()}
			onkeydown={() => {}}
		>
			<h2 id="vim-help-title">{$t.vim.title}</h2>
			<p class="vim-help-intro">{$t.vim.intro}</p>
			<dl>
				{#each helpRows as row (row.keys.join())}
					<dt>
						{#each row.keys as key (key)}<kbd>{key}</kbd>{/each}
					</dt>
					<dd>{row.text}</dd>
				{/each}
			</dl>
			<p class="vim-help-close">{$t.vim.close}</p>
		</div>
	</div>
{/if}

<style>
	.vim-hints {
		position: fixed;
		inset: 0;
		z-index: 100;
		pointer-events: none;
	}

	.vim-hint {
		position: fixed;
		transform: translate(-25%, -40%);
		padding: 0 0.3rem;
		border-radius: 0.25rem;
		border: 1px solid var(--c-yellow-800);
		background: var(--c-yellow);
		color: var(--c-base);
		font-family: var(--font-mono);
		font-size: 0.75rem;
		font-weight: 700;
		line-height: 1.35;
		text-transform: uppercase;
		box-shadow: 0 2px 6px rgb(0 0 0 / 0.25);
	}

	.vim-hint-typed {
		opacity: 0.45;
	}

	.vim-help-backdrop {
		position: fixed;
		inset: 0;
		z-index: 90;
		display: grid;
		place-items: center;
		padding: 1rem;
		background: color-mix(in srgb, var(--c-base) 70%, transparent);
		backdrop-filter: blur(2px);
	}

	.vim-help {
		width: min(34rem, 100%);
		max-height: calc(100vh - 6rem);
		overflow-y: auto;
		padding: 1.25rem 1.5rem;
		font-size: 0.875rem;
	}

	.vim-help h2 {
		margin: 0 0 0.5rem;
		font-size: 1.125rem;
	}

	.vim-help-intro,
	.vim-help-close {
		color: var(--c-subtext0);
		margin-bottom: 1rem;
	}

	.vim-help-close {
		margin: 1rem 0 0;
		font-size: 0.75rem;
	}

	.vim-help dl {
		display: grid;
		grid-template-columns: max-content 1fr;
		gap: 0.4rem 1rem;
		margin: 0;
	}

	.vim-help dt {
		display: flex;
		align-items: flex-start;
		gap: 0.25rem;
	}

	.vim-help dd {
		margin: 0;
		color: var(--c-subtext1);
	}

	.vim-help kbd {
		color: var(--c-accent);
		font-weight: 600;
		min-width: 1.75rem;
		text-align: center;
	}
</style>
