<script module lang="ts">
	import { Marked, type TokenizerAndRendererExtension } from 'marked';
	import katex from 'katex';
	import 'katex/dist/katex.min.css';
	import hljs from 'highlight.js/lib/core';
	import bash from 'highlight.js/lib/languages/bash';
	import c from 'highlight.js/lib/languages/c';
	import cpp from 'highlight.js/lib/languages/cpp';
	import css from 'highlight.js/lib/languages/css';
	import go from 'highlight.js/lib/languages/go';
	import java from 'highlight.js/lib/languages/java';
	import javascript from 'highlight.js/lib/languages/javascript';
	import json from 'highlight.js/lib/languages/json';
	import markdown from 'highlight.js/lib/languages/markdown';
	import python from 'highlight.js/lib/languages/python';
	import r from 'highlight.js/lib/languages/r';
	import rust from 'highlight.js/lib/languages/rust';
	import sql from 'highlight.js/lib/languages/sql';
	import typescript from 'highlight.js/lib/languages/typescript';
	import xml from 'highlight.js/lib/languages/xml';

	const languages = {
		bash,
		c,
		cpp,
		css,
		go,
		java,
		javascript,
		json,
		markdown,
		python,
		r,
		rust,
		sql,
		typescript,
		xml
	};

	for (const [name, definition] of Object.entries(languages)) {
		if (!hljs.getLanguage(name)) hljs.registerLanguage(name, definition);
	}

	const htmlEscapes: Record<string, string> = {
		'&': '&amp;',
		'<': '&lt;',
		'>': '&gt;',
		'"': '&quot;',
		"'": '&#39;'
	};

	function escapeHtml(text: string) {
		return text.replace(/[&<>"']/g, (ch) => htmlEscapes[ch]);
	}

	function decodeEntities(text: string) {
		return text
			.replace(/&quot;/g, '"')
			.replace(/&#39;/g, "'")
			.replace(/&lt;/g, '<')
			.replace(/&gt;/g, '>')
			.replace(/&amp;/g, '&');
	}

	export function slugify(text: string) {
		return text
			.normalize('NFKD')
			.toLowerCase()
			.trim()
			.replace(/\p{Diacritic}/gu, '')
			.replace(/[^\p{Letter}\p{Number}\s-]/gu, '')
			.replace(/\s+/g, '-')
			.replace(/-+/g, '-')
			.replace(/^-|-$/g, '');
	}

	// Reset on every render so ids are stable and unique per document.
	let usedSlugs: Record<string, number> = {};

	const markdownParser = new Marked({ gfm: true, breaks: true });

	function renderTex(tex: string, displayMode: boolean) {
		return katex.renderToString(tex, { displayMode, throwOnError: false });
	}

	// LaTeX math, rendered at build time: $$...$$ on its own lines for display
	// math, $...$ inline. The inline form never opens on "$" followed by a digit
	// or a space, so prices like "$40 billion" stay plain text.
	const blockMath: TokenizerAndRendererExtension = {
		name: 'blockMath',
		level: 'block',
		start: (src) => src.match(/^\$\$/m)?.index,
		tokenizer(src) {
			const match = /^\$\$\n?([\s\S]+?)\n?\$\$[ \t]*(?:\n|$)/.exec(src);
			if (match) return { type: 'blockMath', raw: match[0], text: match[1].trim() };
		},
		renderer: (token) => `<div class="math-display">${renderTex(token.text, true)}</div>\n`
	};

	const inlineMath: TokenizerAndRendererExtension = {
		name: 'inlineMath',
		level: 'inline',
		start: (src) => {
			const index = src.indexOf('$');
			return index < 0 ? undefined : index;
		},
		tokenizer(src) {
			const match = /^\$(?![\s\d$])((?:\\.|[^\\$\n])+?)(?<!\s)\$(?!\d)/.exec(src);
			if (match) return { type: 'inlineMath', raw: match[0], text: match[1] };
		},
		renderer: (token) => renderTex(token.text, false)
	};

	markdownParser.use({ extensions: [blockMath, inlineMath] });

	markdownParser.use({
		renderer: {
			// Highlight at render time so prerendered HTML already has colors,
			// and re-renders (e.g. a language switch) never lose them.
			code({ text, lang }) {
				const language = (lang ?? '').trim().split(/\s+/)[0].toLowerCase();

				if (language === 'mermaid') {
					return `<div class="mermaid-diagram" data-mermaid="${escapeHtml(text)}"><pre><code>${escapeHtml(text)}</code></pre></div>\n`;
				}

				if (language && hljs.getLanguage(language)) {
					const highlighted = hljs.highlight(text, { language, ignoreIllegals: true }).value;
					return `<pre><code class="hljs language-${language}">${highlighted}</code></pre>\n`;
				}

				return `<pre><code class="hljs">${escapeHtml(text)}</code></pre>\n`;
			},

			// Stable ids so the table of contents and #anchors work without JS.
			heading({ tokens, depth }) {
				const inner = this.parser.parseInline(tokens);
				const base = slugify(decodeEntities(inner.replace(/<[^>]*>/g, ''))) || 'section';
				const seen = usedSlugs[base] ?? 0;
				usedSlugs[base] = seen + 1;
				const id = seen === 0 ? base : `${base}-${seen + 1}`;
				return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
			},

			// External links open in a new tab.
			link({ href, title, tokens }) {
				const inner = this.parser.parseInline(tokens);
				const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
				const external = /^https?:\/\//i.test(href)
					? ' target="_blank" rel="noopener noreferrer"'
					: '';
				return `<a href="${escapeHtml(href)}"${titleAttr}${external}>${inner}</a>`;
			}
		}
	});

	export function renderMarkdown(source: string): string {
		usedSlugs = {};
		return markdownParser.parse(source, { async: false });
	}

	let diagramCount = 0;

	async function renderDiagrams(root: HTMLElement, dark: boolean) {
		const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-mermaid]'));
		if (nodes.length === 0) return;

		const { default: mermaid } = await import('mermaid');
		mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'default' });

		for (const node of nodes) {
			try {
				const { svg } = await mermaid.render(
					`mermaid-diagram-${++diagramCount}`,
					node.dataset.mermaid ?? ''
				);
				node.innerHTML = svg;
			} catch (error) {
				console.warn('Failed to render a mermaid diagram.', error);
			}
		}
	}
</script>

<script lang="ts">
	import { onMount } from 'svelte';
	import { theme, isDarkTheme } from '$lib/stores/theme';

	let { content = '' }: { content: string } = $props();

	let container: HTMLElement | undefined = $state();

	// Pages are prerendered in English, and Svelte does not patch {@html}
	// during hydration. Re-create the body once mounted so the visitor's
	// language (and any other client-only state) is shown.
	let hydrated = $state(false);
	onMount(() => {
		hydrated = true;
	});

	const html = $derived(renderMarkdown(content));

	// Mermaid is heavy: load it only when a page has diagrams, and redraw
	// them when the theme or the content changes.
	$effect(() => {
		const dark = isDarkTheme($theme);
		if (container && hydrated && html.includes('data-mermaid')) {
			renderDiagrams(container, dark);
		}
	});
</script>

<article class="prose" bind:this={container}>
	{#key hydrated}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- the markdown is authored in this repo -->
		{@html html}
	{/key}
</article>

<style>
	.prose {
		--prose-primary: var(--c-text);
		--prose-secondary: var(--c-subtext1);
		--prose-link: var(--c-accent);
		--prose-accent: var(--c-yellow);
		--prose-border: var(--c-surface);
		/* Defined per theme in app.css */
		--prose-code-bg: var(--c-code-bg);
		--prose-hl-keyword: var(--hl-keyword);
		--prose-hl-string: var(--hl-string);
		--prose-hl-number: var(--hl-number);
		--prose-hl-comment: var(--hl-comment);
		--prose-hl-function: var(--hl-function);
		--prose-hl-class: var(--hl-class);
		--prose-hl-attr: var(--hl-attr);
		--prose-hl-builtin: var(--hl-builtin);

		max-width: 65ch;
		margin-inline: auto;
		font-size: 1rem;
		line-height: 1.75;
		color: var(--prose-primary);
	}

	/* Headings */
	.prose :global(h1),
	.prose :global(h2),
	.prose :global(h3),
	.prose :global(h4),
	.prose :global(h5),
	.prose :global(h6) {
		font-weight: 700;
		line-height: 1.3;
		margin-top: 2rem;
		margin-bottom: 1rem;
		color: var(--prose-primary);
	}

	.prose :global(h1) {
		font-size: 2rem;
		border-bottom: 2px solid var(--prose-border);
		padding-bottom: 0.5rem;
	}

	.prose :global(h2) {
		font-size: 1.5rem;
		border-bottom: 1px solid var(--prose-border);
		padding-bottom: 0.25rem;
	}

	.prose :global(h3) {
		font-size: 1.25rem;
	}
	.prose :global(h4) {
		font-size: 1.125rem;
	}
	.prose :global(h5) {
		font-size: 1rem;
	}
	.prose :global(h6) {
		font-size: 0.875rem;
		color: var(--prose-secondary);
	}

	/* Paragraphs */
	.prose :global(p) {
		margin-bottom: 1.25rem;
	}

	/* Links */
	.prose :global(a) {
		color: var(--prose-link);
		text-decoration: none;
		border-bottom: 1px solid transparent;
		transition: border-color 0.2s ease;
	}

	.prose :global(a:hover) {
		border-bottom-color: var(--prose-link);
	}

	/* Lists */
	.prose :global(ul),
	.prose :global(ol) {
		margin-bottom: 1.25rem;
		padding-left: 1.5rem;
	}

	.prose :global(ul) {
		list-style-type: disc;
	}
	.prose :global(ol) {
		list-style-type: decimal;
	}

	.prose :global(li) {
		margin-bottom: 0.5rem;
	}

	.prose :global(li > ul),
	.prose :global(li > ol) {
		margin-top: 0.5rem;
		margin-bottom: 0;
	}

	.prose :global(ul ul) {
		list-style-type: circle;
	}
	.prose :global(ul ul ul) {
		list-style-type: square;
	}

	/* Code - inline */
	.prose :global(code:not(pre code)) {
		background: var(--prose-code-bg);
		border: 1px solid var(--prose-border);
		border-radius: 0.25rem;
		padding: 0.125rem 0.375rem;
		font-size: 0.875em;
		font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
		color: var(--prose-primary);
	}

	/* The typography plugin decorates inline code with backticks; drop them */
	.prose :global(code::before),
	.prose :global(code::after) {
		content: none;
	}

	/* Code - blocks */
	.prose :global(pre) {
		background: var(--prose-code-bg);
		border: 1px solid var(--prose-border);
		border-radius: 0.5rem;
		padding: 1rem;
		overflow-x: auto;
		margin-bottom: 1.5rem;
		position: relative;
	}

	.prose :global(pre code) {
		background: transparent;
		border: none;
		padding: 0;
		font-size: 0.875rem;
		line-height: 1.6;
		font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
		color: var(--prose-primary);
	}

	/* Syntax highlighting - colors come from the active theme */
	.prose :global(.hljs) {
		color: var(--prose-primary);
		background: transparent;
	}

	.prose :global(.hljs-keyword),
	.prose :global(.hljs-selector-tag),
	.prose :global(.hljs-literal),
	.prose :global(.hljs-section),
	.prose :global(.hljs-link),
	.prose :global(.hljs-template-variable),
	.prose :global(.hljs-variable) {
		color: var(--prose-hl-keyword);
	}

	.prose :global(.hljs-string),
	.prose :global(.hljs-title),
	.prose :global(.hljs-name),
	.prose :global(.hljs-type),
	.prose :global(.hljs-attribute),
	.prose :global(.hljs-symbol),
	.prose :global(.hljs-bullet),
	.prose :global(.hljs-addition) {
		color: var(--prose-hl-string);
	}

	.prose :global(.hljs-comment),
	.prose :global(.hljs-quote),
	.prose :global(.hljs-deletion),
	.prose :global(.hljs-meta) {
		color: var(--prose-hl-comment);
		font-style: italic;
	}

	.prose :global(.hljs-number),
	.prose :global(.hljs-regexp),
	.prose :global(.hljs-selector-id),
	.prose :global(.hljs-selector-class) {
		color: var(--prose-hl-number);
	}

	.prose :global(.hljs-function),
	.prose :global(.hljs-title.function_) {
		color: var(--prose-hl-function);
	}

	.prose :global(.hljs-built_in),
	.prose :global(.hljs-class .hljs-title) {
		color: var(--prose-hl-builtin);
	}

	.prose :global(.hljs-attr),
	.prose :global(.hljs-params) {
		color: var(--prose-hl-attr);
	}

	.prose :global(.hljs-tag) {
		color: var(--prose-hl-keyword);
	}

	.prose :global(.hljs-emphasis) {
		font-style: italic;
	}
	.prose :global(.hljs-strong) {
		font-weight: bold;
	}

	/* Blockquotes */
	.prose :global(blockquote) {
		background: var(--prose-code-bg);
		border-left: 4px solid var(--prose-link);
		border-radius: 0 0.5rem 0.5rem 0;
		padding: 1rem 1.25rem;
		margin: 1.5rem 0;
		font-style: italic;
		color: var(--prose-secondary);
	}

	.prose :global(blockquote p:last-child) {
		margin-bottom: 0;
	}

	/* Tables */
	.prose :global(table) {
		width: 100%;
		border-collapse: collapse;
		margin-bottom: 1.5rem;
		overflow: hidden;
		border-radius: 0.5rem;
		border: 1px solid var(--prose-border);
	}

	.prose :global(th),
	.prose :global(td) {
		padding: 0.75rem 1rem;
		border-bottom: 1px solid var(--prose-border);
	}

	.prose :global(th) {
		background: var(--prose-code-bg);
		color: var(--c-text);
		font-weight: 600;
		text-align: left;
	}

	.prose :global(tr:last-child td) {
		border-bottom: none;
	}

	.prose :global(tr:hover td) {
		background: var(--prose-code-bg);
	}

	/* Images */
	.prose :global(img) {
		max-width: 100%;
		height: auto;
		border-radius: 0.5rem;
		margin: 1.5rem auto;
		display: block;
		box-shadow:
			0 4px 6px -1px rgb(0 0 0 / 0.1),
			0 2px 4px -2px rgb(0 0 0 / 0.1);
	}

	/* Horizontal rule */
	.prose :global(hr) {
		border: none;
		height: 1px;
		background: linear-gradient(to right, transparent, var(--prose-border), transparent);
		margin: 2rem 0;
	}

	/* Strong & Em */
	.prose :global(strong) {
		font-weight: 600;
		color: var(--prose-accent);
	}

	.prose :global(em) {
		font-style: italic;
	}

	/* Display math scrolls sideways on narrow screens instead of overflowing */
	.prose :global(.math-display) {
		margin: 1.5rem 0;
		overflow-x: auto;
		overflow-y: hidden;
	}
	.prose :global(.katex) {
		font-size: 1.1em;
	}

	/* Inline SVG figures (colors follow the active theme) */
	.prose :global(figure.fig) {
		margin: 2rem auto;
		max-width: 32rem;
	}
	.prose :global(figure.fig svg) {
		display: block;
		width: 100%;
		height: auto;
		overflow: visible;
	}
	.prose :global(figure.fig figcaption) {
		margin-top: 0.5rem;
		font-size: 0.875rem;
		text-align: center;
		color: var(--c-subtext0);
	}
	.prose :global(.fig-axis) {
		stroke: var(--c-subtext0);
		opacity: 0.6;
	}
	.prose :global(.fig-grid) {
		stroke: var(--c-subtext0);
		stroke-dasharray: 3 4;
		opacity: 0.35;
	}
	/* A thin halo in the page color keeps labels readable over lines */
	.prose :global(.fig-text),
	.prose :global(.fig-muted) {
		paint-order: stroke;
		stroke: var(--c-base);
		stroke-width: 3px;
		stroke-linejoin: round;
	}
	.prose :global(.fig-text) {
		fill: var(--c-text);
		font-size: 13px;
	}
	.prose :global(.fig-muted) {
		fill: var(--c-subtext0);
		font-size: 12px;
	}
	.prose :global(.fig-curve),
	.prose :global(.fig-line),
	.prose :global(.fig-walk) {
		fill: none;
		stroke-linejoin: round;
		stroke-linecap: round;
	}
	.prose :global(.fig-curve) {
		stroke: var(--c-accent);
		stroke-width: 2;
	}
	.prose :global(.fig-walk) {
		stroke: var(--c-orange);
		stroke-width: 7;
		opacity: 0.4;
	}
	.prose :global(.fig-start),
	.prose :global(.fig-local),
	.prose :global(.fig-global) {
		stroke: var(--c-base);
		stroke-width: 2;
	}
	.prose :global(.fig-start) {
		fill: var(--c-text);
	}
	.prose :global(.fig-local) {
		fill: var(--c-orange);
	}
	.prose :global(.fig-global) {
		fill: var(--c-green);
	}
	.prose :global(.fig-line) {
		stroke-width: 2;
	}
	.prose :global(.fig-t-hot) {
		stroke: var(--c-accent);
	}
	.prose :global(.fig-t-mid) {
		stroke: var(--c-accent);
		stroke-dasharray: 7 4;
		opacity: 0.75;
	}
	.prose :global(.fig-t-cold) {
		stroke: var(--c-accent);
		stroke-dasharray: 2 4;
		opacity: 0.55;
	}
	.prose :global(.fig-sa) {
		stroke: var(--c-accent);
		stroke-width: 1.5;
	}
	.prose :global(.fig-traj) {
		fill: none;
		stroke: var(--c-subtext0);
		stroke-width: 1;
		opacity: 0.45;
	}
	.prose :global(.fig-dot) {
		fill: var(--c-accent);
		stroke: var(--c-base);
		stroke-width: 2;
	}
	.prose :global(.fig-hc) {
		stroke: var(--c-orange);
		stroke-dasharray: 7 4;
	}
	.prose :global(.fig-region) {
		fill: var(--c-accent);
		opacity: 0.16;
	}
	.prose :global(.fig-bound) {
		stroke: var(--c-text);
		stroke-width: 1.5;
		opacity: 0.55;
	}
	.prose :global(.fig-s1),
	.prose :global(.fig-s2),
	.prose :global(.fig-s3) {
		stroke-width: 1.5;
	}
	.prose :global(.fig-s1) {
		stroke: var(--c-accent);
	}
	.prose :global(.fig-s2) {
		stroke: var(--c-orange);
	}
	.prose :global(.fig-s3) {
		stroke: var(--c-green);
	}

	/* Small screen adjustments */
	@media (max-width: 640px) {
		.prose {
			font-size: 0.9375rem;
		}

		.prose :global(h1) {
			font-size: 1.75rem;
		}
		.prose :global(h2) {
			font-size: 1.375rem;
		}
		.prose :global(h3) {
			font-size: 1.125rem;
		}

		.prose :global(pre) {
			margin-inline: -1rem;
			border-radius: 0;
		}

		.prose :global(.fig-text) {
			font-size: 15px;
		}
		.prose :global(.fig-muted) {
			font-size: 14px;
		}

		.prose :global(th),
		.prose :global(td) {
			padding: 0.5rem 0.625rem;
			min-width: 6.5rem;
		}
	}

	/* Wide tables scroll sideways instead of squeezing or overflowing the page */
	@media (max-width: 767px) {
		.prose :global(table) {
			display: block;
			overflow-x: auto;
			font-size: 0.875rem;
		}
	}
</style>
