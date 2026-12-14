<script lang="ts">
	import type { Pathname } from '$app/types';
	import { t, language } from '$lib/i18n';

	type Post = {
		id: number;
		title: { en: string; es: string };
		excerpt: { en: string; es: string };
		date: string;
		slug: string;
		path: Pathname;
		hashtags: string[];
	};

	const posts: Post[] = [
		{
			id: 17,
			title: {
				en: 'You Only Live One Path: Ergodicity, Risk, and Time',
				es: 'Solo Vives una Trayectoria: Ergodicidad, Riesgo y Tiempo'
			},
			excerpt: {
				en: 'A coin bet that wins on average and ruins almost everyone who plays it, and what it teaches about risk, time, and the life we actually live.',
				es: 'Una apuesta con una moneda que gana en promedio y arruina a casi todos los que la juegan, y lo que enseña sobre el riesgo, el tiempo y la vida que de verdad vivimos.'
			},
			date: '2026-12-13',
			slug: 'solo-vives-una-trayectoria',
			path: '/blog/solo-vives-una-trayectoria',
			hashtags: ['#economics', '#probability', '#risk', '#metaphysics', '#life']
		},
		{
			id: 16,
			title: {
				en: 'Good Enough: Herbert Simon and the Myth of the Optimum',
				es: 'Lo Suficientemente Bueno: Herbert Simon y el Mito del Óptimo'
			},
			excerpt: {
				en: 'The economist who helped found artificial intelligence, why nobody really optimizes, and what we gain by settling for "good enough".',
				es: 'El economista que ayudó a fundar la inteligencia artificial, por qué nadie optimiza de verdad y qué ganamos al conformarnos con "lo suficiente".'
			},
			date: '2026-12-13',
			slug: 'lo-suficientemente-bueno',
			path: '/blog/lo-suficientemente-bueno',
			hashtags: ['#economics', '#ai', '#decisions', '#psychology', '#life']
		},
		{
			id: 15,
			title: {
				en: 'Are We Free? What the Game of Life Says About Free Will',
				es: '¿Somos Libres? Lo que el Juego de la Vida Dice del Libre Albedrío'
			},
			excerpt: {
				en: "Hume, Schopenhauer, Conway's Game of Life, and the question of whether we can be free in a universe that follows rules.",
				es: 'Hume, Schopenhauer, el Juego de la Vida de Conway y la pregunta de si podemos ser libres en un universo que sigue reglas.'
			},
			date: '2026-12-12',
			slug: 'somos-libres',
			path: '/blog/somos-libres',
			hashtags: ['#philosophy', '#freewill', '#metaphysics', '#computation', '#life']
		},
		{
			id: 14,
			title: {
				en: 'Simulated Annealing: Why Sometimes You Have to Get Worse to Get Better',
				es: 'Recocido Simulado: Por Qué a Veces Hay que Empeorar para Mejorar'
			},
			excerpt: {
				en: 'How an algorithm borrowed from metallurgy escapes mediocre solutions, and what that says about changing course.',
				es: 'Cómo un algoritmo inspirado en la metalurgia escapa de las soluciones mediocres, y qué dice eso sobre cambiar de rumbo.'
			},
			date: '2026-12-12',
			slug: 'recocido-simulado',
			path: '/blog/recocido-simulado',
			hashtags: ['#algorithms', '#optimization', '#life', '#growth']
		},
		{
			id: 13,
			title: {
				en: 'Philosophers in Love',
				es: 'Filósofos Enamorados'
			},
			excerpt: {
				en: 'Abelard and Heloise, Kierkegaard and Regine, Sartre and Beauvoir: three ways of living the tension between love and freedom.',
				es: 'Abelardo y Eloísa, Kierkegaard y Regine, Sartre y Beauvoir: tres maneras de vivir la tensión entre el amor y la libertad.'
			},
			date: '2026-12-07',
			slug: 'filosofos-enamorados',
			path: '/blog/filosofos-enamorados',
			hashtags: ['#love', '#philosophy', '#history', '#life']
		},
		{
			id: 12,
			title: {
				en: 'Love According to Algorithms',
				es: 'El Amor Según los Algoritmos'
			},
			excerpt: {
				en: 'The 37% rule, the stable marriage problem, and what mathematics can say about choosing someone.',
				es: 'La regla del 37%, el problema del matrimonio estable y lo que las matemáticas pueden decir sobre elegir a alguien.'
			},
			date: '2026-12-06',
			slug: 'el-amor-segun-los-algoritmos',
			path: '/blog/el-amor-segun-los-algoritmos',
			hashtags: ['#love', '#algorithms', '#mathematics', '#gametheory']
		},
		{
			id: 11,
			title: {
				en: 'Does the Past Still Exist?',
				es: '¿El Pasado Sigue Existiendo?'
			},
			excerpt: {
				en: 'Einstein, a letter of condolence, and whether every moment of our lives is still there.',
				es: 'Einstein, una carta de pésame y la pregunta de si cada momento de nuestra vida sigue ahí.'
			},
			date: '2026-12-06',
			slug: 'el-pasado-sigue-existiendo',
			path: '/blog/el-pasado-sigue-existiendo',
			hashtags: ['#philosophy', '#metaphysics', '#time', '#physics', '#life']
		},
		{
			id: 10,
			title: {
				en: 'What Is Life? What a Physicist Saw in a Cell',
				es: '¿Qué es la Vida? Lo que un Físico Vio en una Célula'
			},
			excerpt: {
				en: 'Schrödinger, heredity, entropy, and what it means to be alive.',
				es: 'Schrödinger, la herencia, la entropía y qué significa estar vivo.'
			},
			date: '2026-12-05',
			slug: 'que-es-la-vida',
			path: '/blog/que-es-la-vida',
			hashtags: ['#biology', '#physics', '#entropy', '#philosophy', '#life']
		},
		{
			id: 9,
			title: {
				en: 'How Information Is Measured: Shannon, Entropy, and Error-Correcting Codes',
				es: 'Cómo se Mide la Información: Shannon, Entropía y Códigos de Corrección'
			},
			excerpt: {
				en: 'What it means for a message to carry "more information", why compression has a hard limit, and how it is possible to communicate without errors over a noisy channel.',
				es: 'Qué significa que un mensaje tenga "más información", por qué la compresión tiene un límite y cómo es posible comunicarse sin errores por un canal con ruido.'
			},
			date: '2026-12-05',
			slug: 'como-se-mide-la-informacion',
			path: '/blog/como-se-mide-la-informacion',
			hashtags: ['#informationtheory', '#mathematics', '#shannon', '#errorcorrection', '#compression']
		},
		{
			id: 8,
			title: {
				en: 'The Uncomfortable Economics of Generative AI',
				es: 'La Economía Incómoda de la IA Generativa'
			},
			excerpt: {
				en: 'An essay on losses, subscriptions, API economics, data centers, and the economic and social impact of the AI infrastructure race.',
				es: 'Un ensayo sobre pérdidas, suscripciones, economía de API, centros de datos y el impacto económico y social de la carrera por infraestructura de IA.'
			},
			date: '2026-04-19',
			slug: 'la-economia-incomoda-de-la-ia',
			path: '/blog/la-economia-incomoda-de-la-ia',
			hashtags: ['#economics', '#ai', '#openai', '#anthropic', '#datacenters']
		},
		{
			id: 7,
			title: {
				en: 'Extended Cognition and Artificial Intelligence',
				es: 'Cognición Extendida e Inteligencia Artificial'
			},
			excerpt: {
				en: 'Are LLMs like ChatGPT or Claude already an extension of our mind?',
				es: '¿Son los LLMs como ChatGPT o Claude ya una extensión de nuestra mente?'
			},
			date: '2026-04-17',
			slug: 'cognicion-extendida-e-inteligencia-artificial',
			path: '/blog/cognicion-extendida-e-inteligencia-artificial',
			hashtags: ['#philosophy', '#ai', '#cognitionscience', '#llm', '#mind']
		},
		{
			id: 6,
			title: {
				en: 'Gödel and the Limits of What Can Be Proven',
				es: 'Gödel y los Límites de lo que Puede Ser Probado'
			},
			excerpt: {
				en: 'An accessible exploration of incompleteness, self-reference, and why no system can prove its own consistency.',
				es: 'Una exploración accesible de la incompletitud, la autorreferencia y por qué ningún sistema puede probar su propia consistencia.'
			},
			date: '2026-04-16',
			slug: 'goedel-and-the-limits-of-proof',
			path: '/blog/goedel-and-the-limits-of-proof',
			hashtags: ['#mathematics', '#logic', '#philosophy', '#incompleteness']
		},
		{
			id: 5,
			title: {
				en: 'The Inspiration of Neural Networks from the Brain',
				es: 'La Inspiración de las Redes Neuronales desde el Cerebro'
			},
			excerpt: {
				en: 'A translated and expanded reflection on the shift from cognitivism to connectionism and its impact on modern AI.',
				es: 'Una reflexión traducida y ampliada sobre el cambio del cognitivismo al conexionismo y su impacto en la IA moderna.'
			},
			date: '2025-12-10',
			slug: 'inspiration-neural-networks-and-the-brain',
			path: '/blog/inspiration-neural-networks-and-the-brain',
			hashtags: ['#ai', '#neuralnetworks', '#cognitivism', '#connectionism']
		},

	];

	let searchTerm = $state('');
	let activeTag = $state('all');

	const tags = [
		'all',
		...Array.from(
			new Set(posts.flatMap((post) => post.hashtags.map((tag) => tag.replace('#', ''))))
		).sort()
	];

	let filteredPosts = $derived(posts);

	$effect(() => {
		const query = searchTerm.trim().toLowerCase();

		filteredPosts = posts.filter((post) => {
			const postTitle = post.title[$language];
			const postExcerpt = post.excerpt[$language];

			const matchesTag =
				activeTag === 'all' || post.hashtags.some((tag) => tag.toLowerCase() === `#${activeTag}`);

			const matchesSearch =
				query.length === 0 ||
				postTitle.toLowerCase().includes(query) ||
				postExcerpt.toLowerCase().includes(query) ||
				post.hashtags.some((tag) => tag.toLowerCase().includes(query));

			return matchesTag && matchesSearch;
		});
	});

	function formatPostDate(date: string) {
		const locale = $language === 'es' ? 'es-ES' : 'en-US';
		return new Intl.DateTimeFormat(locale, {
			year: 'numeric',
			month: 'long',
			day: 'numeric',
			timeZone: 'UTC'
		}).format(new Date(`${date}T00:00:00Z`));
	}

	function getTitle(post: Post) {
		return post.title[$language];
	}

	function getExcerpt(post: Post) {
		return post.excerpt[$language];
	}
</script>

<svelte:head>
	<title>Blog - Caffeine Overflow</title>
	<meta name="description" content="Ciencia, filosofía y otras cosas que no me dejan dormir" />
</svelte:head>

<div class="mx-auto max-w-4xl px-4 py-8">
	<header class="mb-12 text-center">
		<h1 class="mb-4 text-4xl font-bold text-gray-900">{$t.blog.title}</h1>
	</header>

	<section class="mb-5 rounded-lg bg-white p-3 shadow-sm">
		<div class="grid gap-2 sm:grid-cols-[1fr_auto] sm:items-center">
			<input
				id="blog-search"
				type="search"
				bind:value={searchTerm}
				placeholder={$t.blog.searchPlaceholder}
				aria-label="Search blog posts"
				class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
			/>
			<select
				bind:value={activeTag}
				aria-label="Filter posts by tag"
				class="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
			>
				{#each tags as tag (tag)}
					<option value={tag}>{tag === 'all' ? $t.blog.allTags : `#${tag}`}</option>
				{/each}
			</select>
		</div>
	</section>

	<div class="space-y-8">
		<!-- Blog Post List -->
		{#if filteredPosts.length === 0}
			<p class="rounded-lg bg-white p-6 text-center text-gray-600 shadow-sm">
				{$t.blog.noResults}
			</p>
		{:else}
			{#each filteredPosts as post (post.slug)}
				<article class="rounded-lg bg-white p-6 shadow-md transition-shadow hover:shadow-lg">
					<header class="mb-4">
						<h2 class="mb-2 text-2xl font-semibold text-gray-900">
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- post.path is typed as a known Pathname and the site has no base path -->
							<a href={post.path} class="transition-colors hover:text-blue-600">
								{getTitle(post)}
							</a>
						</h2>
						<time class="text-sm text-gray-500" datetime={post.date}>
							{formatPostDate(post.date)}
						</time>
					</header>
					<p class="mb-4 text-gray-700">{getExcerpt(post)}</p>
					<div class="mt-4">
						{#each post.hashtags as hashtag (hashtag)}
							<span
								class="mr-2 mb-2 inline-block rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700"
								>{hashtag}</span
							>
						{/each}
					</div>
				</article>
			{/each}
		{/if}
	</div>
</div>
