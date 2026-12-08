<script>
	import MarkdownRenderer from '$lib/components/MarkdownRenderer.svelte';
	import { language } from '$lib/i18n';

	const content = {
		en: {
			title: 'Love According to Algorithms',
			excerpt:
				'The 37% rule, the stable marriage problem, and what mathematics can (and cannot) say about choosing someone.',
			body: `## Kepler's Eleven Candidates

In 1611 Johannes Kepler lost his wife. He was forty, had young children, and decided to remarry. Instead of leaving it to chance, he approached the problem the way he approached planetary orbits: methodically. Over two years he met eleven candidates and wrote about each one in his letters, weighing their virtues, his doubts, and the opinions of his friends.

In the end he married the fifth, Susanna Reuttinger, whom he had let go at first and went back to look for. By all accounts, it was a good marriage.

Kepler had run into, without knowing it, a problem that mathematicians would formalize three centuries later: when do you stop looking and choose?

## The Secretary Problem

The modern version became popular in 1960, when Martin Gardner published it in his *Scientific American* column. It is usually told with a job opening, which is why it is called the "secretary problem":

- There are **n** candidates, who show up in random order.
- You meet them one at a time and can rank each one against the ones you have already seen.
- After each one you must decide on the spot: **you choose them or you let them go**, and there is no going back.
- The goal is to choose **the best of all**. Second best counts as failure.

If you choose at random, the probability of getting the best is 1/n: with 100 candidates, 1%. It seems hopeless. And yet there is a strategy that does far better.

## The 37% Rule

The optimal strategy has two phases:

1. **Explore**: let the first 37% of candidates go, whatever happens. You do not choose any of them; you only use them to calibrate what "good" means.
2. **Leap**: from then on, choose the first one who is better than everyone you have seen so far.

With this rule, the probability of choosing the best is around **37%**, whether there are 100 candidates or a million. The exact number is 1/e ≈ 0.368, and it appears twice: as the fraction you should let go and as the probability of success.

It is worth checking with a tiny case. With 3 candidates, there are 6 possible orders. If you let the first one go and then choose the first one who beats them, you get the best in 3 of the 6 orders: a 50% chance, against 33% if you choose at random.

\`\`\`
Candidates   Let go   Optimal success
     3         1          50.0%
    10         3          39.9%
   100        37          37.1%
  1000       368          36.8%
\`\`\`

Why 37% and not 10% or 50%? Because there are two ways to fail. If you explore too little, you have not seen enough to know what is good, and you settle too early. If you explore too much, the best has probably already gone by during the exploration phase, and you let it go. 37% is the exact balance between the two mistakes.

## Applying It to Love

The comparison with finding a partner is obvious, and more than one person has taken it literally. In *Algorithms to Live By*, Brian Christian and Tom Griffiths tell the story of Michael Trick, an operations research professor who did the math: if he was going to look for a partner between the ages of 18 and 40, 37% of that period ended at around 26. At that age he met someone who was better than everyone before, and proposed. She said no.

That "no" points to the first problem with the model: in real life, the other person also chooses. The book itself explains that if every proposal has a 50% chance of being rejected, the optimal strategy changes, and you should start committing earlier, at around 25%.

There are more differences:

- **You do not know n.** You do not know how many people you will meet, or how long you will be looking.
- **Sometimes you can go back.** Kepler did, and it went well.
- **You do not need "the best".** The model counts second place as a failure, which in love makes no sense. Herbert Simon called the alternative *satisficing*: looking for something good enough instead of the optimum. Most people live that way, and it is probably a good idea.
- **People are not numbers.** If you could give each candidate an objective score, the problem would change completely: with full information, the probability of choosing the best rises to about 58%. But people cannot be measured that way, and part of what we value in someone only appears over time.

What does survive the translation is the central intuition: you need to explore before you know what you want, but exploring forever also has a cost. Someone who never commits because "there could be someone better" is making the second mistake of the model.

## The Stable Marriage Problem

The secretary problem is about one person choosing. In 1962, mathematicians David Gale and Lloyd Shapley asked a bigger question: if there are two groups of people, and each person has their own ranking of preferences over the other group, is there a way to pair them all so that the result holds together?

The key word is **stability**. A pairing is unstable if there are two people who prefer each other over their current partners: sooner or later they would leave to be together. A pairing is stable if no such pair exists.

It is not obvious that a stable pairing always exists. Gale and Shapley proved that it does, and gave an algorithm to find it, called **deferred acceptance**:

1. Each person in the proposing group proposes to their favorite in the other group.
2. Each person who receives proposals keeps the best one as a "maybe" and rejects the rest.
3. Whoever was rejected proposes to their next option. If a person who already had a "maybe" receives a better proposal, they switch and reject the previous one.
4. It repeats until nobody is rejected.

An example with three people on each side. A, B, and C propose; X, Y, and Z receive:

\`\`\`
Preferences
A: X > Y > Z        X: B > A > C
B: X > Z > Y        Y: A > C > B
C: Y > X > Z        Z: A > B > C

Round 1:  A→X, B→X, C→Y   X keeps B (rejects A), Y keeps C
Round 2:  A→Y             Y prefers A over C: keeps A, rejects C
Round 3:  C→X             X prefers B: rejects C
Round 4:  C→Z             Z keeps C

Result:   A–Y,  B–X,  C–Z
\`\`\`

Nobody in that result has an incentive to leave: A would prefer X, but X prefers B, who is already X's partner. C would prefer Y or X, but both of them prefer their current partners. It is stable.

## Whoever Proposes, Wins

The algorithm has a detail that is not neutral at all. Gale and Shapley proved that the result is the **best possible stable pairing for the group that proposes**, and the **worst possible stable pairing for the group that receives**.

The simplest example has two people on each side. A prefers X and B prefers Y; but X prefers B and Y prefers A. If A and B propose, each gets their first choice and X and Y end up with their second. If X and Y propose, the exact opposite happens. Both results are stable. The only difference is who took the initiative.

It is hard not to read that as a lesson about life, but it is also worth reading it as a warning about systems: whoever designs an algorithm decides which side it favors.

## From Paper to the Real World

What started as an exercise with marriages ended up organizing real decisions. In the United States, newly graduated doctors are assigned to hospital residencies with a variant of this algorithm. Economist Alvin Roth discovered that the system used since the 1950s was, in essence, the same as Gale and Shapley's, and in the 1990s he helped redesign it. Cities like New York and Boston use similar ideas to assign students to public schools.

In 2012, Roth and Shapley received the Nobel Prize in Economics "for the theory of stable allocations and the practice of market design". Gale had died in 2008 and could not share it.

## What Mathematics Does Not Say

None of these algorithms tells you whom to love. Both assume that preferences are already defined and do not change, and in love one of the most interesting things is that preferences form along the way: you discover what you like by being with someone.

But they do describe the shape of the problem quite well. Choosing someone means making decisions without complete information, balancing exploring and committing, accepting that the other person also chooses, and taking the risk of proposing knowing you might be rejected. Mathematics does not make that any less scary. It does help to see that the fear is part of the problem's structure, and does not mean you are doing it wrong.

---

*If you want to go deeper,* Algorithms to Live By *by Brian Christian and Tom Griffiths applies these ideas (and many others) to everyday decisions, and* Who Gets What — and Why *by Alvin Roth tells how stable matching went from paper to hospitals and schools. And if you liked the game theory part, take a look at my [prisoner's dilemma](/cool-stuff/prisioners-dilema) page.*

## References

- Gardner, M. (1960). Mathematical Games. *Scientific American*, 202(2).
- Gale, D., & Shapley, L. S. (1962). College Admissions and the Stability of Marriage. *The American Mathematical Monthly*, 69(1), 9–15.
- Gilbert, J. P., & Mosteller, F. (1966). Recognizing the Maximum of a Sequence. *Journal of the American Statistical Association*, 61(313), 35–73.
- Ferguson, T. S. (1989). Who Solved the Secretary Problem? *Statistical Science*, 4(3), 282–289.
- Roth, A. E. (2015). *Who Gets What — and Why*. Houghton Mifflin Harcourt.
- Christian, B., & Griffiths, T. (2016). *Algorithms to Live By: The Computer Science of Human Decisions*. Henry Holt.`
		},
		es: {
			title: 'El Amor Según los Algoritmos',
			excerpt:
				'La regla del 37%, el problema del matrimonio estable y lo que las matemáticas pueden (y no pueden) decir sobre elegir a alguien.',
			body: `## Las Once Candidatas de Kepler

En 1611 Johannes Kepler perdió a su esposa. Tenía cuarenta años, hijos pequeños, y decidió volver a casarse. En vez de dejarlo al azar, encaró el problema como encaraba las órbitas de los planetas: con método. Durante dos años conoció a once candidatas y escribió sobre cada una en sus cartas, sopesando sus virtudes, sus propias dudas y las opiniones de sus amigos.

Al final se casó con la quinta, Susanna Reuttinger, a la que había dejado pasar al principio y a la que volvió a buscar. Por lo que se sabe, fue un buen matrimonio.

Kepler se había topado, sin saberlo, con un problema que los matemáticos formalizarían tres siglos después: ¿cuándo dejas de buscar y eliges?

## El Problema de la Secretaria

La versión moderna se hizo popular en 1960, cuando Martin Gardner la publicó en su columna de *Scientific American*. Se suele contar con un puesto de trabajo, y por eso se llama "problema de la secretaria":

- Hay **n** candidatos, que se presentan en orden aleatorio.
- Los conoces uno por uno y puedes comparar a cada uno con los que ya viste.
- Después de cada uno tienes que decidir en el momento: **lo eliges o lo dejas ir**, y no hay vuelta atrás.
- El objetivo es elegir **al mejor de todos**. El segundo mejor cuenta como fracaso.

Si eliges al azar, la probabilidad de quedarte con el mejor es 1/n: con 100 candidatos, un 1%. Parece un caso perdido. Y sin embargo, hay una estrategia que lo hace muchísimo mejor.

## La Regla del 37%

La estrategia óptima tiene dos fases:

1. **Explorar**: dejas pasar al primer 37% de los candidatos, pase lo que pase. No eliges a ninguno; solo te sirven para calibrar qué es "bueno".
2. **Saltar**: a partir de ahí, eliges al primero que sea mejor que todos los que viste antes.

Con esta regla, la probabilidad de elegir al mejor ronda el **37%**, haya 100 candidatos o un millón. El número exacto es 1/e ≈ 0,368, y aparece dos veces: como la fracción que conviene dejar pasar y como la probabilidad de acertar.

Vale la pena comprobarlo con un caso pequeño. Con 3 candidatos hay 6 órdenes posibles. Si dejas pasar al primero y después eliges al primero que lo supere, te quedas con el mejor en 3 de los 6 órdenes: un 50% de acierto, frente al 33% de elegir al azar.

\`\`\`
Candidatos   Dejar pasar   Acierto óptimo
     3            1            50,0%
    10            3            39,9%
   100           37            37,1%
  1000          368            36,8%
\`\`\`

¿Por qué 37% y no 10% o 50%? Porque hay dos formas de fallar. Si exploras poco, todavía no viste lo suficiente para saber qué es bueno y te conformas demasiado pronto. Si exploras mucho, probablemente el mejor ya pasó durante la fase de exploración, y lo dejaste ir. El 37% es el equilibrio exacto entre los dos errores.

## Aplicarlo al Amor

La comparación con buscar pareja es evidente, y más de uno se la tomó al pie de la letra. En *Algoritmos para vivir*, Brian Christian y Tom Griffiths cuentan la historia de Michael Trick, un profesor de investigación operativa que hizo la cuenta: si iba a buscar pareja entre los 18 y los 40 años, el 37% de ese periodo terminaba alrededor de los 26. A esa edad conoció a alguien que superaba a todas las anteriores y le propuso matrimonio. Ella le dijo que no.

Ese "no" señala el primer problema del modelo: en la vida real, la otra persona también elige. El mismo libro explica que si cada propuesta tiene un 50% de probabilidad de ser rechazada, la estrategia óptima cambia, y conviene empezar a comprometerse antes, alrededor del 25%.

Hay más diferencias:

- **No sabes cuánto vale n.** No sabes a cuántas personas vas a conocer ni cuánto tiempo vas a estar buscando.
- **A veces se puede volver atrás.** Kepler lo hizo, y le fue bien.
- **No necesitas "al mejor".** El modelo cuenta el segundo puesto como fracaso, y en el amor eso no tiene sentido. Herbert Simon llamó *satisficing* a la alternativa: buscar algo suficientemente bueno en lugar del óptimo. La mayoría de la gente vive así, y probablemente sea buena idea.
- **Las personas no son números.** Si pudieras ponerle una nota objetiva a cada candidato, el problema cambiaría por completo: con información completa, la probabilidad de elegir al mejor sube a cerca del 58%. Pero a las personas no se las puede medir así, y parte de lo que valoramos de alguien solo aparece con el tiempo.

Lo que sí sobrevive a la traducción es la intuición central: hace falta explorar antes de saber qué quieres, pero explorar para siempre también tiene un costo. Quien nunca se compromete porque "podría haber alguien mejor" está cometiendo el segundo error del modelo.

## El Problema del Matrimonio Estable

El problema de la secretaria trata de una sola persona que elige. En 1962, los matemáticos David Gale y Lloyd Shapley se hicieron una pregunta más grande: si hay dos grupos de personas, y cada una tiene su propio orden de preferencias sobre el otro grupo, ¿hay una forma de emparejarlos a todos de manera que el resultado se sostenga?

La palabra clave es **estabilidad**. Un emparejamiento es inestable si hay dos personas que se prefieren entre sí antes que a sus parejas actuales: tarde o temprano se irían juntas. Un emparejamiento es estable si no existe ninguna pareja así.

No es obvio que siempre exista uno estable. Gale y Shapley demostraron que sí, y dieron un algoritmo para encontrarlo, llamado de **aceptación diferida**:

1. Cada persona del grupo que propone se declara a su favorita del otro grupo.
2. Cada persona que recibe propuestas se queda con la mejor como un "quizás" y rechaza a las demás.
3. Quien fue rechazado se declara a su siguiente opción. Si alguien que ya tenía un "quizás" recibe una propuesta mejor, cambia y rechaza a la anterior.
4. Se repite hasta que nadie es rechazado.

Un ejemplo con tres personas de cada lado. A, B y C proponen; X, Y y Z reciben:

\`\`\`
Preferencias
A: X > Y > Z        X: B > A > C
B: X > Z > Y        Y: A > C > B
C: Y > X > Z        Z: A > B > C

Ronda 1:  A→X, B→X, C→Y   X se queda con B (rechaza a A), Y con C
Ronda 2:  A→Y             Y prefiere A antes que C: se queda con A, rechaza a C
Ronda 3:  C→X             X prefiere a B: rechaza a C
Ronda 4:  C→Z             Z se queda con C

Resultado:  A–Y,  B–X,  C–Z
\`\`\`

Nadie en ese resultado tiene motivos para irse: A preferiría a X, pero X prefiere a B, que ya tiene. C preferiría a Y o a X, pero tanto X como Y prefieren a sus parejas actuales. Es estable.

## Quien Propone, Gana

El algoritmo tiene un detalle que no es neutral en absoluto. Gale y Shapley demostraron que el resultado es **el mejor emparejamiento estable posible para el grupo que propone**, y **el peor emparejamiento estable posible para el grupo que recibe**.

El ejemplo más simple tiene dos personas de cada lado. A prefiere a X y B prefiere a Y; pero X prefiere a B e Y prefiere a A. Si proponen A y B, cada uno se queda con su primera opción, y X e Y con la segunda. Si proponen X e Y, pasa exactamente lo contrario. Los dos resultados son estables. Lo único que cambia es quién tomó la iniciativa.

Cuesta no leerlo como una lección sobre la vida, pero también vale la pena leerlo como una advertencia sobre los sistemas: quien diseña un algoritmo decide a qué lado favorece.

## Del Papel al Mundo Real

Lo que empezó como un ejercicio con matrimonios terminó organizando decisiones reales. En Estados Unidos, los médicos recién graduados se asignan a hospitales para hacer la residencia con una variante de este algoritmo. El economista Alvin Roth descubrió que el sistema que se usaba desde los años cincuenta era, en esencia, el mismo de Gale y Shapley, y en los noventa ayudó a rediseñarlo. Ciudades como Nueva York y Boston usan ideas parecidas para asignar estudiantes a escuelas públicas.

En 2012, Roth y Shapley recibieron el Nobel de Economía "por la teoría de las asignaciones estables y la práctica del diseño de mercados". Gale había muerto en 2008 y no pudo compartirlo.

## Lo que las Matemáticas No Dicen

Ninguno de estos algoritmos te dice a quién amar. Los dos suponen que las preferencias ya están definidas y no cambian, y en el amor una de las cosas más interesantes es que las preferencias se forman en el camino: descubres lo que te gusta estando con alguien.

Pero sí describen bastante bien la forma del problema. Elegir a alguien es decidir sin información completa, equilibrar explorar y comprometerse, aceptar que la otra persona también elige y arriesgarse a proponer sabiendo que te pueden decir que no. Las matemáticas no hacen que eso dé menos miedo. Sí ayudan a ver que el miedo es parte de la estructura del problema, y no una señal de que lo estás haciendo mal.

---

*Si quieres profundizar,* Algoritmos para vivir *de Brian Christian y Tom Griffiths aplica estas ideas (y muchas otras) a decisiones cotidianas, y* Who Gets What — and Why *de Alvin Roth cuenta cómo el emparejamiento estable pasó del papel a los hospitales y las escuelas. Y si te gustó la parte de teoría de juegos, échale un vistazo a mi página sobre el [dilema del prisionero](/cool-stuff/prisioners-dilema).*

## Referencias

- Gardner, M. (1960). Mathematical Games. *Scientific American*, 202(2).
- Gale, D., & Shapley, L. S. (1962). College Admissions and the Stability of Marriage. *The American Mathematical Monthly*, 69(1), 9–15.
- Gilbert, J. P., & Mosteller, F. (1966). Recognizing the Maximum of a Sequence. *Journal of the American Statistical Association*, 61(313), 35–73.
- Ferguson, T. S. (1989). Who Solved the Secretary Problem? *Statistical Science*, 4(3), 282–289.
- Roth, A. E. (2015). *Who Gets What — and Why*. Houghton Mifflin Harcourt.
- Christian, B., & Griffiths, T. (2016). *Algorithms to Live By: The Computer Science of Human Decisions*. Henry Holt.`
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
