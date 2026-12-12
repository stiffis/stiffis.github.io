<script>
	import MarkdownRenderer from '$lib/components/MarkdownRenderer.svelte';
	import { language } from '$lib/i18n';

	const content = {
		en: {
			title: 'Are We Free? What the Game of Life Says About Free Will',
			excerpt:
				"Hume, Schopenhauer, Conway's Game of Life, and the question of whether we can be free in a universe that follows rules.",
			body: `## One Question with Two Questions Inside

Do we have free will? The question sounds simple, and after more than two thousand years there is still no answer everyone accepts. One reason is that it holds two different questions, and it is easy not to notice.

The first question is whether our decisions have causes. When you choose what to study, whom to call, or what to say in an argument, did that choice come from nowhere, or was it the result of your genes, your history, what happened to you that morning, and the state of your neurons at that moment? If the universe follows laws, and our brain is part of the universe, everything points to the second option. Nobody chooses the language they think in, the family they grew up in, or the fears they learned as a child.

The second question is whether we act according to what we want or because someone forces us. A person who signs a contract with a gun to their head does not sign it freely; a person who signs it after thinking it over does. This difference is real, we use it every day, and courts use it to decide who is responsible for what.

Much of the confusion in the debate comes from mixing the two. If "free" means "without causes", probably nobody is free. If it means "without coercion, acting on your own reasons", we often are. Both statements can be true at the same time.

## Hume: A Dispute About Words

This idea has a famous defender. In 1748 David Hume devoted Section VIII of his *Enquiry Concerning Human Understanding* to "liberty and necessity", and he opened with a provocative claim: that all people have always agreed, deep down, on both doctrines, and that the whole controversy "has hitherto turned merely upon words".

His definition of liberty is modest on purpose:

> "By liberty, then, we can only mean a power of acting or not acting, according to the determinations of the will; that is, if we chuse to remain at rest, we may; if we chuse to move, we also may."

For Hume, the opposite of liberty is constraint: chains, threats, prison. Necessity, the fact that our decisions have causes, does not stand against liberty. If anything, it is what makes liberty possible. If our actions came from chance instead of from our character and our reasons, it would make no sense to call them *ours*.

This position is called **compatibilism**, because it holds that free will and determinism are compatible. Today it is the most common view among professional philosophers.

## Doing What You Want, Wanting What You Want

About a century later, Arthur Schopenhauer tightened the screw. In 1838 the Royal Norwegian Society of Sciences held an essay competition on one question: can human free will be demonstrated from self-consciousness? Schopenhauer answered no, and won the prize in 1839.

His argument separates two levels. You can do what you want: if you want to raise your hand, you raise it. But you do not choose what you want in that same sense. In his words, you can do what you will, but in any given moment of your life you can will only one definite thing, and absolutely nothing other than that one thing.

This comes very close to the intuition that we are free within our context, but not free with respect to what shaped us. Your desires come from somewhere. Which leads to the next question: if we do not choose what we want, what is left of freedom? To answer it, it helps to look at a universe much simpler than ours.

## A Universe with Four Rules

In 1970 the mathematician John Conway invented a game with no players. Martin Gardner presented it in his *Scientific American* column in October of that year, and it became famous almost immediately. It is called the **Game of Life**.

The universe is an infinite grid of cells, each one alive or dead. Time moves in steps, and at each step every cell is updated at once, based on its eight neighbors:

- A live cell with fewer than two live neighbors dies.
- A live cell with two or three live neighbors stays alive.
- A live cell with more than three live neighbors dies.
- A dead cell with exactly three live neighbors comes to life.

That is all. There is no chance and there are no exceptions: given a starting state, the entire future is fixed. It is the perfect example of a deterministic universe. (If you want to see it move, I have an implementation in [Cool Stuff](/cool-stuff/game-life-conway).)

And yet some surprising things come out of those four rules. There are patterns that stay still, patterns that oscillate, and patterns that travel across the grid, like the **glider**: five cells that, every four steps, reappear with the same shape one square further along the diagonal.

\`\`\`
. # .
. . #
# # #
\`\`\`

There are "eaters" that destroy any glider that touches them and then repair themselves, and "guns" that fire gliders forever. With enough patience you can build configurations inside the game that compute anything a computer can compute: the Game of Life has been shown to be Turing complete.

## Avoiding Without Escaping Determinism

The philosopher Daniel Dennett used the Game of Life in *Freedom Evolves* (2003) to attack a confusion: the idea that "determined" means "inevitable".

Imagine, inside the game, a large and complex structure that detects gliders coming toward it and reacts by moving aside or blocking them. Everything it does is fixed by the rules. Still, it would be correct to say that it *avoids* the gliders: had it not reacted, it would have been destroyed, and because it reacted, it was not. Dennett coined a word for this, *evitability*, the opposite of inevitability, and argued that evitability exists in a deterministic world.

The same holds for us. You see a car coming and step back. That step had causes: your eyes, your reflexes, what you learned as a child about crossing the street. But the accident did not happen *because* you avoided it. Determinism does not turn you into a spectator of your own life, because the way you react is part of the chain of causes.

Years earlier, in *Elbow Room* (1984), Dennett had described what he cared about as "the varieties of free will worth wanting": the ability to consider options, foresee consequences, change your mind when new reasons appear, and learn from mistakes. That ability exists, even though it arose from causes we did not choose.

## Nobody Knows What You Will Decide, Not Even You

One objection remains. If everything is determined, then in principle someone with enough information could predict everything you will do. Doesn't that turn decisions into a formality?

Here computing offers an important idea. In *A New Kind of Science* (2002), Stephen Wolfram used the term **computational irreducibility** for a property of many simple systems: there is no shortcut for finding out how they end. For some programs, the fastest way to know what they will do at step one million is to run the first 999,999 steps. The Game of Life is like that. In fact, because it is Turing complete, the general question "will this pattern ever die out?" is undecidable, for the same reason as the halting problem.

Wolfram used this idea to talk about free will: a system can follow definite rules and still behave in a way that no simpler law summarizes. Applied to us, even if your decisions are determined, the only way to find out what you will decide may be for you to decide it. When you weigh your options, hesitate, and compare reasons, what you are doing is the very computation that produces the decision. Nobody can skip it, not even you.

This also connects with [Does the Past Still Exist?](/blog/el-pasado-sigue-existiendo). If the universe is a block where every moment is already there, the future is in some sense fixed. But in that block, your deliberations are there too, as one of the things that make the future come out the way it does.

## Wanting What You Want to Want

Schopenhauer was right that we do not choose what we want at each moment. But in 1971 Harry Frankfurt pointed out something that happens at a different level: human beings have desires about their desires.

His example is an addict who does not want to be one. He has two opposing desires, to take the drug and not to take it, and he also has a preference between them: he wants the desire not to take it to be the one that moves him. When the addiction wins, he acts on a desire he himself rejects. For Frankfurt, that is what it means for a will not to be free: it is not the will one wants to have. And a person exercises freedom of the will by bringing their will into line with those second-order desires.

This idea needs no exception to the laws of physics, and it connects with the practical side of life. You do not choose what you will feel like doing tomorrow morning, but you can notice which of your desires you would endorse and which you would not, and little by little change the context that produces them: where you live, whom you spend time with, which habits you repeat, what you read. Your past shaped you, and today's decisions are part of the past of the person you will become. Even in a deterministic universe you can shape yourself, because that shaping is one of the causes.

## The Objection That Remains

Not everyone accepts this way out. The neuroscientist and writer Sam Harris argues in *Free Will* (2012) that compatibilism changes the subject. According to him, what people mean by free will is the feeling of being the ultimate author of their thoughts, of having been able to choose otherwise in exactly the same circumstances. That kind of freedom does not exist, and redefining the word so that it means something else strikes him as a way of dodging the problem. Dennett replied with a long review in 2014, Harris answered a few weeks later, and the disagreement never closed.

The objection is strongest on one point: moral responsibility. If a criminal did not choose the genes, the childhood, or the circumstances that led to the crime, does he *deserve* punishment, in the deep sense of the word? Many compatibilists accept that punishment as pure retribution is hard to justify, and defend something else: holding someone responsible serves to protect others, repair harm, and change future behavior, because people do respond to reasons and consequences. Harris reaches a similar practical conclusion from the other side: if nobody is the ultimate author of themselves, hatred and revenge lose their footing, and there is more room for something closer to compassion.

## What Is Left Standing

Seen this way, the debate becomes much clearer, although it does not close. It is very likely that our decisions have causes we did not choose, and that nobody, at any moment, could have wanted something other than what they wanted. It is also true that we deliberate, avoid dangers, respond to reasons, and slowly reshape our own desires, and that none of this is an illusion, because it is part of how the future gets made. What remains open is what to do with blame and merit, and how much a person deserves for being who they are.

---

*If you want to go deeper: Section VIII of Hume's* Enquiry *is short and very readable; Dennett's* Elbow Room *is the most accessible defense of compatibilism; and Harris's* Free Will *is about a hundred pages long, which makes it a good way to see the opposite view in one sitting.*

## References

- Hume, D. (1748). *An Enquiry Concerning Human Understanding*, Section VIII: Of Liberty and Necessity.
- Schopenhauer, A. (1839). *Prize Essay on the Freedom of the Will*.
- Gardner, M. (1970). Mathematical Games: The fantastic combinations of John Conway's new solitaire game "life". *Scientific American*, 223(4), 120–123.
- Frankfurt, H. G. (1971). Freedom of the Will and the Concept of a Person. *The Journal of Philosophy*, 68(1), 5–20.
- Dennett, D. C. (1984). *Elbow Room: The Varieties of Free Will Worth Wanting*. MIT Press.
- Dennett, D. C. (2003). *Freedom Evolves*. Viking.
- Wolfram, S. (2002). *A New Kind of Science*, Chapter 12. Wolfram Media.
- Harris, S. (2012). *Free Will*. Free Press.
- Dennett, D. C. (2014). Reflections on *Free Will*. Review of Harris (2012).`
		},
		es: {
			title: '¿Somos Libres? Lo que el Juego de la Vida Dice del Libre Albedrío',
			excerpt:
				'Hume, Schopenhauer, el Juego de la Vida de Conway y la pregunta de si podemos ser libres en un universo que sigue reglas.',
			body: `## Una Pregunta con Dos Preguntas Dentro

¿Tenemos libre albedrío? La pregunta parece sencilla, y después de más de dos mil años todavía no tiene una respuesta que todos acepten. Una de las razones es que dentro de ella hay dos preguntas distintas, y es fácil no notarlo.

La primera pregunta es si nuestras decisiones tienen causas. Cuando eliges qué estudiar, a quién llamar o qué decir en una discusión, ¿esa elección salió de la nada, o fue el resultado de tus genes, tu historia, lo que te pasó esa mañana y el estado de tus neuronas en ese momento? Si el universo sigue leyes, y nuestro cerebro es parte del universo, todo apunta a lo segundo. Nadie elige el idioma en el que piensa, la familia en la que creció ni los miedos que aprendió de niño.

La segunda pregunta es si actuamos según lo que queremos o porque alguien nos obliga. Quien firma un contrato con una pistola en la cabeza no lo firma libremente; quien lo firma después de pensarlo, sí. Esta diferencia es real, la usamos todos los días, y los tribunales la usan para decidir quién es responsable de qué.

Gran parte de la confusión del debate viene de mezclar las dos. Si "libre" significa "sin causas", probablemente nadie lo es. Si significa "sin coacción, actuando según tus propias razones", muchas veces lo somos. Las dos afirmaciones pueden ser ciertas al mismo tiempo.

## Hume: Una Disputa de Palabras

Esta idea tiene un defensor famoso. En 1748, David Hume dedicó la sección VIII de su *Investigación sobre el entendimiento humano* a "la libertad y la necesidad", y la empezó con una afirmación provocadora: que todos los seres humanos, en el fondo, siempre han estado de acuerdo en ambas doctrinas, y que toda la controversia "ha girado hasta ahora meramente sobre palabras".

Su definición de libertad es modesta a propósito:

> "Por libertad, entonces, solo podemos entender un poder de actuar o de no actuar según las determinaciones de la voluntad; es decir, si elegimos quedarnos quietos, podemos; si elegimos movernos, también podemos."

Para Hume, lo contrario de la libertad es la coacción: las cadenas, las amenazas, la cárcel. La necesidad, es decir, que nuestras decisiones tengan causas, no se opone a la libertad. Más bien es lo que la hace posible. Si nuestras acciones salieran del azar y no de nuestro carácter y nuestras razones, no tendría sentido decir que son *nuestras*.

A esta postura se le llama **compatibilismo**, porque sostiene que el libre albedrío y el determinismo son compatibles. Hoy es la posición más común entre los filósofos profesionales.

## Hacer lo que Quieres, Querer lo que Quieres

Casi un siglo después, Arthur Schopenhauer apretó la tuerca. En 1838, la Real Sociedad Noruega de Ciencias convocó un concurso de ensayos con una sola pregunta: ¿se puede demostrar el libre albedrío humano a partir de la autoconciencia? Schopenhauer respondió que no, y ganó el premio en 1839.

Su argumento separa dos niveles. Puedes hacer lo que quieres: si quieres levantar la mano, la levantas. Pero lo que quieres no lo eliges en ese mismo sentido. En sus palabras, puedes hacer lo que quieras, pero en cada momento de tu vida solo puedes querer una cosa determinada, y absolutamente nada más que esa.

Esto se parece mucho a la intuición de que somos libres dentro de nuestro contexto, pero no respecto de lo que nos formó. Tus deseos vienen de algún lado. Y eso lleva a la siguiente pregunta: si no elegimos lo que queremos, ¿qué queda de la libertad? Para responderla, ayuda mirar un universo mucho más simple que el nuestro.

## Un Universo de Cuatro Reglas

En 1970, el matemático John Conway inventó un juego sin jugadores. Martin Gardner lo presentó en su columna de *Scientific American* en octubre de ese año, y se hizo famoso casi de inmediato. Se llama el **Juego de la Vida**.

El universo es una cuadrícula infinita de celdas, cada una viva o muerta. El tiempo avanza a pasos, y en cada paso todas las celdas se actualizan a la vez según sus ocho vecinas:

- Una celda viva con menos de dos vecinas vivas muere.
- Una celda viva con dos o tres vecinas vivas sigue viva.
- Una celda viva con más de tres vecinas vivas muere.
- Una celda muerta con exactamente tres vecinas vivas nace.

Nada más. No hay azar ni excepciones: dado un estado inicial, todo el futuro queda fijado. Es el ejemplo perfecto de un universo determinista. (Si quieres verlo en movimiento, tengo una implementación en [Cool Stuff](/cool-stuff/game-life-conway).)

Y aun así, de esas cuatro reglas salen cosas sorprendentes. Hay patrones que se quedan quietos, otros que oscilan y otros que viajan por la cuadrícula, como el **planeador** (*glider*): cinco celdas que, cada cuatro pasos, reaparecen con la misma forma una casilla más allá en diagonal.

\`\`\`
. # .
. . #
# # #
\`\`\`

Hay "comedores" que destruyen cualquier planeador que los toque y luego se reparan, y "cañones" que disparan planeadores sin parar. Con suficiente paciencia se pueden construir dentro del juego configuraciones que calculan cualquier cosa que pueda calcular un ordenador: se ha demostrado que el Juego de la Vida es Turing completo.

## Evitar sin Escapar del Determinismo

El filósofo Daniel Dennett usó el Juego de la Vida en *Freedom Evolves* (2003) para atacar una confusión: la idea de que "determinado" significa "inevitable".

Imagina, dentro del juego, una estructura grande y compleja que detecta los planeadores que vienen hacia ella y reacciona apartándose o bloqueándolos. Todo lo que hace está fijado por las reglas. Aun así, sería correcto decir que *evita* los planeadores: si no hubiera reaccionado, la habrían destruido, y como reaccionó, no la destruyeron. Dennett inventó una palabra para esto, *evitabilidad*, lo contrario de la inevitabilidad, y sostuvo que la evitabilidad existe en un mundo determinista.

Con nosotros pasa lo mismo. Ves que viene un auto y das un paso atrás. Ese paso tuvo causas: tus ojos, tus reflejos, lo que aprendiste de niño sobre cruzar la calle. Pero el accidente no ocurrió *porque* lo evitaste. El determinismo no te convierte en espectador de tu propia vida, porque tu forma de reaccionar es parte de la cadena de causas.

Años antes, en *Elbow Room* (1984), Dennett había descrito lo que le importaba como "las variedades de libre albedrío que vale la pena querer": la capacidad de considerar opciones, prever consecuencias, cambiar de opinión cuando aparecen razones nuevas y aprender de los errores. Esa capacidad existe, aunque haya surgido de causas que no elegimos.

## Nadie Sabe lo que Vas a Decidir, Ni Siquiera Tú

Queda una objeción. Si todo está determinado, en principio alguien con información suficiente podría predecir todo lo que vas a hacer. ¿No convierte eso las decisiones en un trámite?

Aquí la computación aporta una idea importante. En *A New Kind of Science* (2002), Stephen Wolfram llamó **irreductibilidad computacional** a una propiedad de muchos sistemas simples: no hay atajo para saber cómo terminan. Para algunos programas, la forma más rápida de saber qué harán en el paso un millón es ejecutar los 999.999 pasos anteriores. El Juego de la Vida es así. De hecho, como es Turing completo, la pregunta general "¿este patrón llegará alguna vez a desaparecer?" es indecidible, por la misma razón que el problema de la parada.

Wolfram usó esta idea para hablar del libre albedrío: un sistema puede seguir reglas definidas y aun así comportarse de una forma que ninguna ley más simple resume. Aplicado a nosotros, aunque tus decisiones estén determinadas, la única manera de saber qué vas a decidir puede ser que tú lo decidas. Cuando sopesas tus opciones, dudas y comparas razones, lo que estás haciendo es el cálculo mismo que produce la decisión. Nadie puede saltárselo, ni siquiera tú.

Esto también conecta con [¿El Pasado Sigue Existiendo?](/blog/el-pasado-sigue-existiendo). Si el universo es un bloque donde todos los momentos ya están ahí, el futuro está fijado en algún sentido. Pero en ese bloque también están tus deliberaciones, como una de las cosas que hacen que el futuro salga como sale.

## Querer lo que Quieres Querer

Schopenhauer tenía razón en que no elegimos lo que queremos en cada momento. Pero en 1971 Harry Frankfurt señaló algo que ocurre en otro nivel: los seres humanos tenemos deseos sobre nuestros deseos.

Su ejemplo es el de un adicto que no quiere serlo. Tiene dos deseos opuestos, consumir la droga y no consumirla, y además tiene una preferencia entre ellos: quiere que el deseo de no consumir sea el que lo mueva. Cuando la adicción gana, actúa según un deseo que él mismo rechaza. Para Frankfurt, eso es lo que significa que una voluntad no sea libre: no es la voluntad que uno quiere tener. Y una persona ejerce su libertad cuando logra que su voluntad coincida con esos deseos de segundo orden.

Esta idea no necesita ninguna excepción a las leyes de la física, y se conecta con el lado práctico de la vida. No eliges qué vas a tener ganas de hacer mañana por la mañana, pero sí puedes darte cuenta de qué deseos tuyos aprobarías y cuáles no, y poco a poco cambiar el contexto que los produce: dónde vives, con quién pasas el tiempo, qué hábitos repites, qué lees. Tu pasado te formó, y las decisiones de hoy son parte del pasado de la persona que vas a ser. Incluso en un universo determinista uno puede moldearse a sí mismo, porque ese moldear es una de las causas.

## La Objeción que Queda

No todos aceptan esta salida. El neurocientífico y escritor Sam Harris sostiene en *Free Will* (2012) que el compatibilismo cambia de tema. Según él, lo que la gente entiende por libre albedrío es la sensación de ser el autor último de sus pensamientos, de haber podido elegir otra cosa exactamente en las mismas circunstancias. Esa libertad no existe, y redefinir la palabra para que signifique otra cosa le parece una forma de esquivar el problema. Dennett le respondió con una larga reseña en 2014, Harris contestó unas semanas después, y el desacuerdo nunca se cerró.

La objeción tiene más fuerza en un punto: la responsabilidad moral. Si un criminal no eligió los genes, la infancia ni las circunstancias que lo llevaron al crimen, ¿*merece* el castigo, en el sentido profundo de la palabra? Muchos compatibilistas aceptan que el castigo como pura retribución es difícil de justificar, y defienden otra cosa: hacer responsable a alguien sirve para proteger a los demás, reparar el daño y cambiar conductas futuras, porque las personas sí responden a razones y consecuencias. Harris llega a una conclusión práctica parecida desde el otro lado: si nadie es el autor último de sí mismo, el odio y la venganza pierden su base, y queda más espacio para algo parecido a la compasión.

## Lo que Queda en Pie

Visto así, el debate se aclara mucho, aunque no se cierra. Es muy probable que nuestras decisiones tengan causas que no elegimos, y que nadie, en ningún momento, haya podido querer algo distinto de lo que quería. También es cierto que deliberamos, evitamos peligros, respondemos a razones y vamos cambiando nuestros propios deseos, y nada de eso es una ilusión, porque forma parte de cómo se produce el futuro. Lo que sigue abierto es qué hacer con la culpa y el mérito, y cuánto merece una persona por ser quien es.

---

*Si quieres profundizar: la sección VIII de la* Investigación *de Hume es corta y muy legible;* Elbow Room *de Dennett es la defensa más accesible del compatibilismo; y* Free Will *de Harris tiene unas cien páginas, así que sirve para conocer la postura contraria de una sentada.*

## Referencias

- Hume, D. (1748). *Investigación sobre el entendimiento humano*, sección VIII: De la libertad y la necesidad.
- Schopenhauer, A. (1839). *Sobre la libertad de la voluntad*. Ensayo premiado por la Real Sociedad Noruega de Ciencias.
- Gardner, M. (1970). Mathematical Games: The fantastic combinations of John Conway's new solitaire game "life". *Scientific American*, 223(4), 120–123.
- Frankfurt, H. G. (1971). Freedom of the Will and the Concept of a Person. *The Journal of Philosophy*, 68(1), 5–20.
- Dennett, D. C. (1984). *Elbow Room: The Varieties of Free Will Worth Wanting*. MIT Press.
- Dennett, D. C. (2003). *Freedom Evolves*. Viking.
- Wolfram, S. (2002). *A New Kind of Science*, capítulo 12. Wolfram Media.
- Harris, S. (2012). *Free Will*. Free Press.
- Dennett, D. C. (2014). Reflections on *Free Will*. Reseña de Harris (2012).`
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
