<script>
	import MarkdownRenderer from '$lib/components/MarkdownRenderer.svelte';
	import { language } from '$lib/i18n';

	const content = {
		en: {
			title: 'Good Enough: Herbert Simon and the Myth of the Optimum',
			excerpt:
				'The economist who helped found artificial intelligence, why nobody really optimizes, and what we gain by settling for "good enough".',
			body: `## The Best of All Possible Worlds

In 1710 Gottfried Leibniz argued in his *Theodicy* that we live in the best of all possible worlds. God, who knows every option, chose the optimal one. Half a century later Voltaire mocked the idea in *Candide*, whose teacher Pangloss keeps repeating that all is for the best while the world falls apart around him.

The idea that the right choice is the optimal one survived the mockery. It made its way into classical economics, where the rational agent, *homo economicus*, knows all of their options, calculates the consequences of each, and picks the one that maximizes their utility. There is a problem with this picture: to choose like Leibniz's God, you have to know and calculate like him.

## An Economist Who Built Artificial Intelligence

Herbert Simon (1916–2001) spent his career at what is now Carnegie Mellon University, and it is hard to fit him into a single field. He studied political science, worked in economics and psychology, and was one of the founders of artificial intelligence. In 1975 he received the Turing Award, the highest honor in computing, together with Allen Newell. In 1978 he received the Nobel Prize in Economics for his research on decision-making in organizations. For decades he was the only person with both awards, until Geoffrey Hinton, who had received the Turing Award in 2018, won the Nobel Prize in Physics in 2024.

What connects those two prizes is one question: how do people actually decide? Simon studied companies and public agencies and saw that nobody in them behaved like the agent of the textbooks. Managers did not review every option, did not compute every consequence, and did not look for the best one. They looked for one that was good enough.

In two papers published in 1955 and 1956, Simon gave this a theory. He called it **bounded rationality**: people are rational, but within the limits of what they know and what they can calculate. And he coined a word for the strategy they use, **satisficing**, a blend of *satisfy* and *suffice*. A person who satisfices sets an aspiration level, reviews the options as they appear, and takes the first one that reaches that level. If good options turn up easily, the level rises. If none appear, it drops.

## Why Nobody Optimizes

Simon was not describing laziness. His argument was that optimizing is usually impossible, for two reasons that he compared to the two blades of a pair of scissors: the structure of the environment and the computational capacity of whoever decides. You cannot understand a decision by looking at only one of them.

Computing has a very clear example of the second blade. In 1950 Claude Shannon estimated that chess has around 10¹²⁰ possible games, a number far larger than the number of atoms in the observable universe. No computer can review them all, so no chess program plays the optimal move in the strict sense. What they do is review a limited part of the possibilities, evaluate positions with rules of thumb, and choose a move that is good enough. Simon and Newell built their first programs on that idea, which they called **heuristics**.

Simon also got things wrong. In 1957 he and Newell predicted that within ten years a computer would be the world chess champion. It took forty: Deep Blue beat Garry Kasparov in 1997. And Deep Blue did not find the optimal move either. Chess is still unsolved today, and the best programs keep playing with very refined versions of the same idea: searching for a long time, but not forever, and stopping at a good enough move. The same happens with many other problems, such as the routes and timetables from [Simulated Annealing](/blog/recocido-simulado), where the perfect solution would take longer to find than it is worth.

In 1971 Simon added an observation that seems written for today: in a world rich in information, what becomes scarce is whatever information consumes, namely attention. "A wealth of information creates a poverty of attention."

## How Much It Costs to Look for the Best

The difference between optimizing and satisficing can be measured with a simple simulation.

*The figures in this post are optional. The text makes sense without them, so feel free to skip them if you prefer to keep reading.*

Imagine 100 options of random quality, reviewed one by one. The quality of an option is its position relative to the rest: an option of 90% is better than 90% of the alternatives. A person who maximizes reviews all 100 and keeps the best. A person who satisfices with an aspiration level of 90% reviews options until one exceeds 90%, and keeps it.

I ran this search 20,000 times for each strategy. The satisficer with a 90% aspiration level reviewed about 10 options on average and ended up with an option better than 95% of the rest. The maximizer reviewed all 100 to reach 99%. That means ten times more work to gain four points.

<figure class="fig"><svg viewBox="0 0 400 240" role="img" aria-label="Quality of the chosen option vs how many options are reviewed" xmlns="http://www.w3.org/2000/svg"><title>Quality of the chosen option vs how many options are reviewed</title><desc>Among 100 random options, someone who accepts the first one above their aspiration level reviews few and picks a very good one. Someone who looks for the best reviews all 100 and gains very little more.</desc><line x1="70" y1="198" x2="384" y2="198" class="fig-axis"/><line x1="70" y1="14" x2="70" y2="198" class="fig-axis"/><text x="227.0" y="234.0" class="fig-muted" text-anchor="middle">options reviewed (out of 100)</text><text x="13.0" y="106.0" class="fig-muted" text-anchor="middle" transform="rotate(-90 13 106.0)">quality of the choice</text><line x1="70" y1="198.0" x2="384" y2="198.0" class="fig-grid"/><text x="64.0" y="202.0" class="fig-muted" text-anchor="end">70%</text><line x1="70" y1="136.7" x2="384" y2="136.7" class="fig-grid"/><text x="64.0" y="140.7" class="fig-muted" text-anchor="end">80%</text><line x1="70" y1="75.3" x2="384" y2="75.3" class="fig-grid"/><text x="64.0" y="79.3" class="fig-muted" text-anchor="end">90%</text><line x1="70" y1="14.0" x2="384" y2="14.0" class="fig-grid"/><text x="64.0" y="18.0" class="fig-muted" text-anchor="end">100%</text><text x="70.0" y="213.0" class="fig-muted" text-anchor="middle">0</text><text x="148.5" y="213.0" class="fig-muted" text-anchor="middle">25</text><text x="227.0" y="213.0" class="fig-muted" text-anchor="middle">50</text><text x="305.5" y="213.0" class="fig-muted" text-anchor="middle">75</text><text x="384.0" y="213.0" class="fig-muted" text-anchor="middle">100</text><path d="M76.3,167.0 L80.5,105.6 L85.7,75.7 L101.5,44.5 L132.2,29.5 L206.9,21.7 L384.0,20.1" class="fig-curve"/><circle cx="76.3" cy="167.0" r="5" class="fig-dot"><title>aspiration 50%: 2.0 → 75.0%</title></circle><circle cx="80.5" cy="105.6" r="5" class="fig-dot"><title>aspiration 70%: 3.3 → 85.1%</title></circle><circle cx="85.7" cy="75.7" r="5" class="fig-dot"><title>aspiration 80%: 5.0 → 89.9%</title></circle><circle cx="101.5" cy="44.5" r="5" class="fig-dot"><title>aspiration 90%: 10.0 → 95.0%</title></circle><circle cx="132.2" cy="29.5" r="5" class="fig-dot"><title>aspiration 95%: 19.8 → 97.5%</title></circle><circle cx="206.9" cy="21.7" r="5" class="fig-dot"><title>aspiration 98%: 43.6 → 98.7%</title></circle><circle cx="384.0" cy="20.1" r="5" class="fig-local"><title>maximizer: 100.0 → 99.0%</title></circle><text x="85.3" y="171.0" class="fig-muted" text-anchor="start">aspiration 50%</text><text x="109.5" y="60.5" class="fig-text" text-anchor="start">aspiration 90%</text><text x="382.0" y="40.1" class="fig-text" text-anchor="end">maximizer</text></svg><figcaption>Figure 1. Average quality of the chosen option against the average number of options reviewed, for several aspiration levels. The last point is the maximizer.</figcaption></figure>

The curve flattens very quickly. The first options reviewed bring a lot of improvement, and the last ones almost none. If reviewing each option costs time, money, or attention, at some point it is no longer worth reviewing one more, and that point arrives long before reaching the end.

## Maximizers and Satisficers

In 2002 the psychologist Barry Schwartz and his colleagues took Simon's idea and turned it into a personality trait. They built a questionnaire to measure how much someone tends to look for the best in everything, from a television show to a job, and compared people at the two extremes. Those who scored as maximizers reported less happiness and less satisfaction with life, and more regret and more symptoms of depression.

A later study, published in 2006 by Sheena Iyengar, Rachel Wells, and Schwartz, followed university students during their search for a first job. According to the authors' summaries, the maximizers got jobs that paid around 20% more. Even so, they were less satisfied with the job they chose, and they went through the search with more anxiety and frustration. Part of the explanation, according to the study, is that they kept thinking about the options they had not taken.

These studies show associations, and they do not prove that maximizing *causes* unhappiness. But they fit Simon's argument well. Whoever looks for the best never knows for sure whether they found it, because there is always one more option left to review. Whoever looks for something good enough knows when they have arrived, because they decided beforehand what "enough" meant.

## High Standards Without Perfectionism

Satisficing can sound like settling for little, but the aspiration level can be very high. The difference between the two strategies lies in when they stop. A maximizer stops when they are sure there is nothing better, which almost never happens. A satisficer stops when they reach a standard they set themselves, which can be very demanding.

From there come some practical consequences. It helps to decide what you are looking for *before* you start, because criteria defined in advance work as a stopping rule; without them, every new option resets the comparison. It also helps to adjust the standard with experience, as Simon described: raise it if good options appear easily, lower it if months go by without finding anything. And the time and attention that are not spent reviewing the hundredth option can go to things that matter more.

Leibniz's God could choose the best of all possible worlds because he knew them all. We choose among the few options we manage to see, with limited time and attention. Under those conditions we can never confirm that something is optimal, because there is always one more option left unreviewed. What we can confirm is whether something meets what we decided we needed, and that is the goal Simon proposed.

---

*If you want to go deeper, Simon's 1956 paper is short and readable, and* The Paradox of Choice *by Barry Schwartz develops the difference between maximizers and satisficers for a general audience.*

## References

- Leibniz, G. W. (1710). *Essais de Théodicée*.
- Voltaire (1759). *Candide, ou l'Optimisme*.
- Simon, H. A. (1955). A Behavioral Model of Rational Choice. *The Quarterly Journal of Economics*, 69(1), 99–118.
- Simon, H. A. (1956). Rational Choice and the Structure of the Environment. *Psychological Review*, 63(2), 129–138.
- Shannon, C. E. (1950). Programming a Computer for Playing Chess. *Philosophical Magazine*, 41(314), 256–275.
- Simon, H. A., & Newell, A. (1958). Heuristic Problem Solving: The Next Advance in Operations Research. *Operations Research*, 6(1), 1–10.
- Simon, H. A. (1971). Designing Organizations for an Information-Rich World. In M. Greenberger (Ed.), *Computers, Communications, and the Public Interest*. Johns Hopkins Press.
- Schwartz, B., Ward, A., Monterosso, J., Lyubomirsky, S., White, K., & Lehman, D. R. (2002). Maximizing Versus Satisficing: Happiness Is a Matter of Choice. *Journal of Personality and Social Psychology*, 83(5), 1178–1197.
- Iyengar, S. S., Wells, R. E., & Schwartz, B. (2006). Doing Better but Feeling Worse: Looking for the "Best" Job Undermines Satisfaction. *Psychological Science*, 17(2), 143–150.
- Schwartz, B. (2004). *The Paradox of Choice: Why More Is Less*. Ecco.`
		},
		es: {
			title: 'Lo Suficientemente Bueno: Herbert Simon y el Mito del Óptimo',
			excerpt:
				'El economista que ayudó a fundar la inteligencia artificial, por qué nadie optimiza de verdad y qué ganamos al conformarnos con "lo suficiente".',
			body: `## El Mejor de los Mundos Posibles

En 1710, Gottfried Leibniz sostuvo en su *Teodicea* que vivimos en el mejor de los mundos posibles. Dios, que conoce todas las opciones, eligió la óptima. Medio siglo después, Voltaire se burló de esa idea en *Cándido*, donde el maestro Pangloss repite que todo está bien mientras el mundo se viene abajo a su alrededor.

La idea de que lo correcto es elegir lo óptimo sobrevivió a la burla. Llegó a la economía clásica, donde el agente racional, el *homo economicus*, conoce todas sus opciones, calcula las consecuencias de cada una y elige la que maximiza su utilidad. Esa imagen tiene un problema: para elegir como el Dios de Leibniz, hay que saber y calcular como él.

## Un Economista que Construyó Inteligencia Artificial

Herbert Simon (1916–2001) trabajó casi toda su vida en lo que hoy es la Universidad Carnegie Mellon, y es difícil encasillarlo en una sola disciplina. Estudió ciencia política, trabajó en economía y psicología, y fue uno de los fundadores de la inteligencia artificial. En 1975 recibió el premio Turing, el máximo reconocimiento de la computación, junto con Allen Newell. En 1978 recibió el Nobel de Economía por sus investigaciones sobre la toma de decisiones en las organizaciones. Durante décadas fue la única persona con los dos premios, hasta que Geoffrey Hinton, premio Turing en 2018, ganó el Nobel de Física en 2024.

Lo que une esos dos premios es una sola pregunta: ¿cómo decide de verdad la gente? Simon estudió empresas y organismos públicos, y vio que nadie en ellos se comportaba como el agente de los libros de texto. Los directivos no revisaban todas las opciones, no calculaban todas las consecuencias y no buscaban la mejor. Buscaban una que fuera lo suficientemente buena.

En dos artículos publicados en 1955 y 1956, Simon le dio una teoría a esa observación. La llamó **racionalidad limitada**: las personas son racionales, pero dentro de los límites de lo que saben y de lo que pueden calcular. E inventó una palabra para la estrategia que usan, ***satisficing***, una mezcla de *satisfy* (satisfacer) y *suffice* (bastar). Quien hace *satisficing* fija un nivel de exigencia, revisa las opciones a medida que aparecen y se queda con la primera que lo alcanza. Si encuentra buenas opciones con facilidad, sube el nivel. Si no aparece ninguna, lo baja.

## Por Qué Nadie Optimiza

Simon no estaba describiendo pereza. Su argumento era que optimizar suele ser imposible, por dos razones que comparaba con las dos hojas de una tijera: la estructura del entorno y la capacidad de cálculo de quien decide. No se puede entender una decisión mirando solo una de las dos.

La computación tiene un ejemplo muy claro de la segunda hoja. En 1950, Claude Shannon estimó que el ajedrez tiene alrededor de 10¹²⁰ partidas posibles, un número muchísimo mayor que la cantidad de átomos del universo observable. Ningún ordenador puede revisarlas todas, así que ningún programa de ajedrez juega la jugada óptima en sentido estricto. Lo que hacen es revisar una parte limitada de las posibilidades, evaluar las posiciones con reglas aproximadas y elegir una jugada lo bastante buena. Simon y Newell construyeron sus primeros programas sobre esa idea, a la que llamaron **heurística**.

Simon también se equivocó. En 1957, él y Newell predijeron que en diez años un ordenador sería campeón mundial de ajedrez. Tardó cuarenta: Deep Blue le ganó a Garry Kasparov en 1997. Y Deep Blue tampoco encontraba la jugada óptima. El ajedrez sigue sin resolverse, y los mejores programas siguen jugando con versiones muy refinadas de la misma idea: buscar mucho, pero no para siempre, y quedarse con una jugada suficientemente buena. Lo mismo pasa con muchos otros problemas, como las rutas y los horarios de [Recocido Simulado](/blog/recocido-simulado), donde encontrar la solución perfecta tomaría más tiempo del que vale la pena.

En 1971, Simon añadió una observación que parece escrita para hoy: en un mundo rico en información, lo que escasea es aquello que la información consume, es decir, la atención. "Una riqueza de información crea una pobreza de atención."

## Cuánto Cuesta Buscar lo Mejor

La diferencia entre optimizar y conformarse con lo suficiente se puede medir con una simulación sencilla.

*Las gráficas de este post son opcionales. El texto se entiende sin ellas, así que puedes saltártelas si prefieres seguir leyendo.*

Imagina 100 opciones de calidad aleatoria que se revisan una por una. La calidad de una opción es su posición respecto a las demás: una opción del 90% es mejor que el 90% de las alternativas. Quien maximiza revisa las 100 y se queda con la mejor. Quien se conforma con lo suficiente, con una exigencia del 90%, revisa opciones hasta que una supera el 90% y se queda con ella.

Repetí esa búsqueda 20.000 veces para cada estrategia. Con una exigencia del 90%, se revisaron unas 10 opciones en promedio y se terminó con una opción mejor que el 95% de las demás. El maximizador revisó las 100 para llegar al 99%. Es decir, diez veces más trabajo para ganar cuatro puntos.

<figure class="fig"><svg viewBox="0 0 400 240" role="img" aria-label="Calidad de la opción elegida frente a cuántas opciones se revisan" xmlns="http://www.w3.org/2000/svg"><title>Calidad de la opción elegida frente a cuántas opciones se revisan</title><desc>Entre 100 opciones al azar, quien acepta la primera que supera su nivel de exigencia revisa pocas y elige una muy buena. Quien busca la mejor revisa las 100 y gana muy poco más.</desc><line x1="70" y1="198" x2="384" y2="198" class="fig-axis"/><line x1="70" y1="14" x2="70" y2="198" class="fig-axis"/><text x="227.0" y="234.0" class="fig-muted" text-anchor="middle">opciones revisadas (de 100)</text><text x="13.0" y="106.0" class="fig-muted" text-anchor="middle" transform="rotate(-90 13 106.0)">calidad de lo elegido</text><line x1="70" y1="198.0" x2="384" y2="198.0" class="fig-grid"/><text x="64.0" y="202.0" class="fig-muted" text-anchor="end">70%</text><line x1="70" y1="136.7" x2="384" y2="136.7" class="fig-grid"/><text x="64.0" y="140.7" class="fig-muted" text-anchor="end">80%</text><line x1="70" y1="75.3" x2="384" y2="75.3" class="fig-grid"/><text x="64.0" y="79.3" class="fig-muted" text-anchor="end">90%</text><line x1="70" y1="14.0" x2="384" y2="14.0" class="fig-grid"/><text x="64.0" y="18.0" class="fig-muted" text-anchor="end">100%</text><text x="70.0" y="213.0" class="fig-muted" text-anchor="middle">0</text><text x="148.5" y="213.0" class="fig-muted" text-anchor="middle">25</text><text x="227.0" y="213.0" class="fig-muted" text-anchor="middle">50</text><text x="305.5" y="213.0" class="fig-muted" text-anchor="middle">75</text><text x="384.0" y="213.0" class="fig-muted" text-anchor="middle">100</text><path d="M76.3,167.0 L80.5,105.6 L85.7,75.7 L101.5,44.5 L132.2,29.5 L206.9,21.7 L384.0,20.1" class="fig-curve"/><circle cx="76.3" cy="167.0" r="5" class="fig-dot"><title>exigencia 50%: 2,0 → 75,0%</title></circle><circle cx="80.5" cy="105.6" r="5" class="fig-dot"><title>exigencia 70%: 3,3 → 85,1%</title></circle><circle cx="85.7" cy="75.7" r="5" class="fig-dot"><title>exigencia 80%: 5,0 → 89,9%</title></circle><circle cx="101.5" cy="44.5" r="5" class="fig-dot"><title>exigencia 90%: 10,0 → 95,0%</title></circle><circle cx="132.2" cy="29.5" r="5" class="fig-dot"><title>exigencia 95%: 19,8 → 97,5%</title></circle><circle cx="206.9" cy="21.7" r="5" class="fig-dot"><title>exigencia 98%: 43,6 → 98,7%</title></circle><circle cx="384.0" cy="20.1" r="5" class="fig-local"><title>maximizador: 100,0 → 99,0%</title></circle><text x="85.3" y="171.0" class="fig-muted" text-anchor="start">exigencia 50%</text><text x="109.5" y="60.5" class="fig-text" text-anchor="start">exigencia 90%</text><text x="382.0" y="40.1" class="fig-text" text-anchor="end">maximizador</text></svg><figcaption>Figura 1. Calidad promedio de la opción elegida frente al número promedio de opciones revisadas, para varios niveles de exigencia. El último punto es el maximizador.</figcaption></figure>

La curva se aplana muy rápido. Las primeras opciones revisadas aportan mucha mejora, y las últimas casi ninguna. Si revisar cada opción cuesta tiempo, dinero o atención, llega un momento en que ya no vale la pena revisar una más, y ese momento llega mucho antes del final.

## Maximizadores y Satisfactores

En 2002, el psicólogo Barry Schwartz y sus colegas tomaron la idea de Simon y la convirtieron en un rasgo de personalidad. Crearon un cuestionario para medir cuánto tiende alguien a buscar lo mejor en todo, desde una serie de televisión hasta un trabajo, y compararon a las personas de los dos extremos. Quienes puntuaban como maximizadores decían ser menos felices y estar menos satisfechos con su vida, y mostraban más arrepentimiento y más síntomas de depresión.

Un estudio posterior, publicado en 2006 por Sheena Iyengar, Rachel Wells y el propio Schwartz, siguió a estudiantes universitarios durante la búsqueda de su primer empleo. Según los resúmenes de los autores, los maximizadores consiguieron trabajos con sueldos alrededor de un 20% más altos. Aun así, estaban menos satisfechos con el trabajo que eligieron, y vivieron la búsqueda con más ansiedad y frustración. Parte de la explicación, según el estudio, es que seguían pensando en las opciones que no habían tomado.

Estos estudios muestran asociaciones, y no prueban que maximizar *cause* infelicidad. Pero encajan bien con el argumento de Simon. Quien busca lo mejor nunca sabe con seguridad si lo encontró, porque siempre queda una opción más por revisar. Quien busca algo suficientemente bueno sabe cuándo llegó, porque decidió antes qué significaba "suficiente".

## Exigencia sin Perfeccionismo

Conformarse con lo suficiente puede sonar a conformarse con poco, pero el nivel de exigencia puede ser muy alto. La diferencia entre las dos estrategias está en cuándo se detienen. El maximizador se detiene cuando está seguro de que no hay nada mejor, algo que casi nunca ocurre. El satisfactor se detiene cuando alcanza un estándar que él mismo fijó, y ese estándar puede ser muy exigente.

De ahí salen algunas consecuencias prácticas. Ayuda decidir qué se busca *antes* de empezar a buscar, porque los criterios definidos de antemano funcionan como regla de parada; sin ellos, cada opción nueva reinicia la comparación. También ayuda ajustar el estándar con la experiencia, como describía Simon: subirlo si aparecen buenas opciones con facilidad, bajarlo si pasan meses sin encontrar nada. Y el tiempo y la atención que no se gastan revisando la opción número cien pueden ir a cosas que importan más.

El Dios de Leibniz podía elegir el mejor de los mundos posibles porque los conocía todos. Nosotros elegimos entre las pocas opciones que alcanzamos a ver, con tiempo y atención limitados. En esas condiciones nunca podemos comprobar que algo sea lo óptimo, porque siempre queda una opción sin revisar. Lo que sí podemos comprobar es si algo cumple lo que decidimos que necesitábamos, y esa es la meta que proponía Simon.

---

*Si quieres profundizar, el artículo de Simon de 1956 es corto y legible, y* Por qué más es menos *(The Paradox of Choice) de Barry Schwartz desarrolla para el público general la diferencia entre maximizadores y satisfactores.*

## Referencias

- Leibniz, G. W. (1710). *Ensayos de Teodicea*.
- Voltaire (1759). *Cándido, o el optimismo*.
- Simon, H. A. (1955). A Behavioral Model of Rational Choice. *The Quarterly Journal of Economics*, 69(1), 99–118.
- Simon, H. A. (1956). Rational Choice and the Structure of the Environment. *Psychological Review*, 63(2), 129–138.
- Shannon, C. E. (1950). Programming a Computer for Playing Chess. *Philosophical Magazine*, 41(314), 256–275.
- Simon, H. A., & Newell, A. (1958). Heuristic Problem Solving: The Next Advance in Operations Research. *Operations Research*, 6(1), 1–10.
- Simon, H. A. (1971). Designing Organizations for an Information-Rich World. En M. Greenberger (Ed.), *Computers, Communications, and the Public Interest*. Johns Hopkins Press.
- Schwartz, B., Ward, A., Monterosso, J., Lyubomirsky, S., White, K., & Lehman, D. R. (2002). Maximizing Versus Satisficing: Happiness Is a Matter of Choice. *Journal of Personality and Social Psychology*, 83(5), 1178–1197.
- Iyengar, S. S., Wells, R. E., & Schwartz, B. (2006). Doing Better but Feeling Worse: Looking for the "Best" Job Undermines Satisfaction. *Psychological Science*, 17(2), 143–150.
- Schwartz, B. (2004). *The Paradox of Choice: Why More Is Less*. Ecco.`
		}
	};

	$: currentContent = content[$language];
</script>

<svelte:head>
	<title>{currentContent.title} - Caffeine Overflow</title>
	<meta name="description" content={currentContent.excerpt} />
</svelte:head>

<div class="mx-auto max-w-4xl space-y-10 px-4 py-12">
	<header class="space-y-4 text-center">
		<h1 class="text-4xl font-bold text-gray-900">{currentContent.title}</h1>
		<p class="mx-auto max-w-3xl text-lg text-gray-600">
			{currentContent.excerpt}
		</p>
	</header>

	<MarkdownRenderer content={currentContent.body} />
</div>
