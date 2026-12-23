import type { Pathname } from '$app/types';

export type Post = {
	id: number;
	title: { en: string; es: string };
	excerpt: { en: string; es: string };
	date: string;
	slug: string;
	path: Pathname;
	hashtags: string[];
};

// Every post listed on /blog, newest first. The blog page, the share-preview
// images, the sitemap, and the post meta tags all read from this list.
export const posts: Post[] = [
	{
		id: 22,
		title: {
			en: "Molyneux's Problem: Would a Blind Person Recognise What They See for the First Time?",
			es: 'El Problema de Molyneux: ¿Reconocería un Ciego lo que Ve por Primera Vez?'
		},
		excerpt: {
			en: 'A question sent to John Locke in 1688, three centuries of argument between philosophers, an experiment in India in 2011, and what an AI model that links images and words has to say about it.',
			es: 'Una pregunta enviada a John Locke en 1688, tres siglos de discusión entre filósofos, un experimento en India en 2011, y lo que tiene que decir un modelo de IA que une imágenes y palabras.'
		},
		date: '2026-12-23',
		slug: 'el-problema-de-molyneux',
		path: '/blog/el-problema-de-molyneux',
		hashtags: ['#philosophy', '#cognitivescience', '#psychology', '#ai', '#math']
	},
	{
		id: 21,
		title: {
			en: 'The Market as a Computer: Kantorovich, Hayek, and Shadow Prices',
			es: 'El Mercado como Computadora: Kantorovich, Hayek y los Precios Sombra'
		},
		excerpt: {
			en: 'A Soviet mathematician tried to plan production and found prices hidden in the equations. What linear programming says about what a price is, and where the knowledge it carries lives.',
			es: 'Un matemático soviético intentó planificar la producción y encontró precios escondidos en las ecuaciones. Lo que la programación lineal dice sobre qué es un precio y dónde vive el conocimiento que lleva.'
		},
		date: '2026-12-22',
		slug: 'el-mercado-como-computadora',
		path: '/blog/el-mercado-como-computadora',
		hashtags: ['#economics', '#math', '#optimization', '#computation', '#metaphysics']
	},
	{
		id: 20,
		title: {
			en: 'The Paradox of Efficient Markets: Bachelier, Chance, and Information',
			es: 'La Paradoja de los Mercados Eficientes: Bachelier, el Azar y la Información'
		},
		excerpt: {
			en: 'Why prices should move at random, why we see patterns in them anyway, and the proof that a perfectly efficient market cannot exist.',
			es: 'Por qué los precios deberían moverse al azar, por qué igual vemos patrones en ellos, y la demostración de que un mercado perfectamente eficiente no puede existir.'
		},
		date: '2026-12-22',
		slug: 'la-paradoja-de-los-mercados-eficientes',
		path: '/blog/la-paradoja-de-los-mercados-eficientes',
		hashtags: ['#economics', '#finance', '#probability', '#math', '#information']
	},
	{
		id: 19,
		title: {
			en: 'What Is Money? Stones, Cigarettes, and Shared Beliefs',
			es: '¿Qué Es el Dinero? Piedras, Cigarrillos y Creencias Compartidas'
		},
		excerpt: {
			en: 'A stone at the bottom of the sea that kept being used to pay, three people who cannot trade, and the mathematics of why something becomes money only because everyone expects others to accept it.',
			es: 'Una piedra en el fondo del mar que se siguió usando para pagar, tres personas que no pueden comerciar, y las matemáticas de por qué algo se vuelve dinero solo porque todos esperan que los demás lo acepten.'
		},
		date: '2026-12-22',
		slug: 'que-es-el-dinero',
		path: '/blog/que-es-el-dinero',
		hashtags: ['#economics', '#money', '#gametheory', '#metaphysics', '#history']
	},
	{
		id: 18,
		title: {
			en: 'Can the Law Be an Algorithm? Rules, Exceptions, and Judges',
			es: '¿Puede la Ley Ser un Algoritmo? Reglas, Excepciones y Jueces'
		},
		excerpt: {
			en: 'Leibniz dreamed of settling disputes by calculating. What happens when people try to turn the law into a program, and why the law still needs judges.',
			es: 'Leibniz soñaba con resolver los pleitos calculando. Lo que pasa cuando se intenta convertir la ley en un programa, y por qué el derecho sigue necesitando jueces.'
		},
		date: '2026-12-15',
		slug: 'puede-la-ley-ser-un-algoritmo',
		path: '/blog/puede-la-ley-ser-un-algoritmo',
		hashtags: ['#law', '#philosophy', '#computation', '#logic', '#ai']
	},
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
	}
];
