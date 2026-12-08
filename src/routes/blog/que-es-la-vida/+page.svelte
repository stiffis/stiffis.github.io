<script>
	import MarkdownRenderer from '$lib/components/MarkdownRenderer.svelte';
	import { language } from '$lib/i18n';

	const content = {
		en: {
			title: 'What Is Life? What a Physicist Saw in a Cell',
			excerpt:
				'In 1943 Erwin Schrödinger asked how physics could explain living things. His answer about heredity, order, and entropy anticipated DNA and still raises the question of what it means to be alive.',
			body: `## Dublin, 1943

In February 1943, in the middle of the Second World War, around four hundred people fill a lecture hall at Trinity College Dublin to hear a physicist talk about biology. The physicist is Erwin Schrödinger. He had won the Nobel Prize in 1933 for the equation that bears his name, had left Austria after the Nazi annexation, and was living in Ireland, invited to a newly created institute.

The question of his lectures was the one in the title: what is life? More precisely, how can the events that take place inside a living organism be accounted for by physics and chemistry?

The following year the lectures were published as a short book. Schrödinger was not a biologist and said so at the start. Even so, the book got important things right almost ten years before the structure of DNA was known, and it was read by the people who ended up discovering it.

## Why Are Atoms So Small?

Schrödinger starts with a question that seems backwards: why are atoms so small? Or rather, why are we so large compared to them?

His answer: because the laws of physics that look exact to us are, deep down, statistical. A gas has a steady pressure because there are trillions of molecules colliding, and the irregularities cancel out. With only a few molecules, the behavior would be erratic.

There is a rule that sums this up, the square-root-of-n rule: if a process involves n particles, its fluctuations are of the order of √n. With 100 particles, the relative error is 10 in 100, or 10%. With a million particles, it is a thousand in a million: 0.1%. For an organism to run on reliable laws, it has to be made of a huge number of atoms.

So far, everything fits. The problem shows up with heredity.

## The Problem of Heredity

By 1943 it was known that heredity depended on genes and that genes sat on chromosomes. From experiments that caused mutations with X-rays, their size could be estimated, and it came out very small: a few million atoms at most, probably far fewer. Too few for the square-root rule. A gene should be unstable, full of fluctuations.

And yet it stays stable for centuries. Schrödinger's example is the Habsburg lip: a jaw trait that shows up in portraits of the family over several centuries. The same gene, copied generation after generation, without falling apart.

How can something so small be so stable? Schrödinger's answer uses quantum mechanics, his specialty. Following a 1935 paper by Max Delbrück and his colleagues, he proposes that the gene is a molecule, and that molecules are stable precisely for quantum reasons: their atoms are bound in configurations with discrete energy levels, and changing from one to another requires an energy jump that ordinary heat almost never provides. A mutation would be one of those rare jumps.

## The Aperiodic Crystal

Then comes the most famous idea in the book. If the gene is a molecule that stores the instructions for an entire organism, what kind of molecule could it be?

An ordinary crystal, like salt, is stable but repetitive: the same pattern over and over. That cannot store information, the same way a book that only says "ababababab" tells you nothing. Schrödinger proposed that the material of heredity had to be an **aperiodic crystal**: a solid, stable structure without repetition, in which the specific order of the pieces encodes something. He compared it to Morse code: with just two signs, dot and dash, arranged in different ways, you can write anything. He even spoke of a "code-script" containing the whole development of the organism.

In 1953, Watson and Crick published the structure of DNA: a double helix in which a sequence of four bases (A, T, C, and G), with no fixed pattern, stores genetic information. Basically an aperiodic crystal with a four-letter alphabet. Both had read Schrödinger's book, and both have named it as an influence on their decision to study the gene.

With the ideas from my previous post, [How Information Is Measured](/blog/como-se-mide-la-informacion), we can do the math. Each base is one of four options, so it carries at most log₂ 4 = 2 bits. The human genome has about 3.1 billion base pairs: around 6.2 billion bits, roughly 750 MB. The instructions for building a human being fit, uncompressed, in less space than many phone games. (The genome is not everything, of course: development also depends on the cell that reads it and on the environment.)

## Copies With Errors

If DNA is information, every cell division is a transmission over a noisy channel. And the cell does what Hamming did: it corrects errors. The enzyme that copies DNA checks what it has just copied and undoes mistakes, and other systems look for mismatches afterwards. The final result is on the order of one error per billion bases copied.

But it does not reach zero, and that matters. The mutations that remain are the raw material of evolution. If copying were perfect there would be no variation, and without variation natural selection would have nothing to select. Life depends on correcting almost every error, but not all of them.

## Eating Order

The second half of the book turns to thermodynamics. The second law says that in an isolated system entropy, disorder, always increases. Things cool down, mix, and decay. An object left alone eventually reaches equilibrium, where nothing happens anymore.

A living being is the opposite. It keeps a highly ordered structure for years. How does it do that without breaking the second law? Schrödinger writes:

> "Thus a living organism continually increases its entropy [...] and thus tends to approach the dangerous state of maximum entropy, which is death. It can only keep aloof from it, i.e. alive, by continually drawing from its environment negative entropy."

Put another way: a living being feeds on order. We eat complex, ordered molecules and give back simpler molecules and heat to the environment. Our internal order is paid for with more disorder outside. The total balance still obeys the second law.

Some physicists criticized the term "negative entropy", and in a later note Schrödinger accepted that talking about free energy would have been more correct. But the image stuck.

And where does the order in food come from? Plants take it from the Sun. This part is counterintuitive: Earth does not keep the Sun's energy. It sends back to space practically the same amount it receives; otherwise it would heat up without end. What changes is the form. It arrives as visible light, in high-energy photons, and leaves as infrared, in about twenty times as many low-energy photons. The same energy, spread out much more, with much more entropy. All life on Earth runs on that difference. Roger Penrose insists a lot on this point: what makes sunlight valuable is how ordered it arrives.

## So, Is a Flame Alive?

This is where Schrödinger's definition falls short. Many things keep their order by consuming energy without being alive. A candle flame holds its shape while it burns wax. A hurricane is an organized structure that lasts for days feeding on the heat of the ocean. Ilya Prigogine won the 1977 Nobel Prize in Chemistry for studying these "dissipative structures": systems that organize themselves precisely because they dissipate energy.

What does life have that a hurricane does not? The usual answer today is heredity. A flame passes nothing on to the next flame; a living being copies its instructions, with small errors, and those copies compete. The working definition used by NASA puts it like this: life is "a self-sustaining chemical system capable of Darwinian evolution."

Even that does not settle it. A virus evolves, but it does not sustain itself: it needs someone else's cell. A mule is alive, but cannot reproduce. Every definition leaves strange cases at the edges, and maybe that is to be expected: "life" may be a word we gave to a group of processes that resemble each other, more than a category with exact borders.

John Conway called his cellular automaton the Game of Life because four simple rules produce patterns that move, copy themselves, and "die". In my [simulation](/cool-stuff/game-life-conway) you can see how easy it is for something to look alive.

## The Pattern and the Matter

What stayed with me most from the book is an idea Schrödinger does not state in exactly these words, but that follows from everything above. If a living being is order that maintains itself by exchanging matter and energy with its surroundings, then what you are is not the matter that makes you up right now. A good part of the atoms in your body were not in you a few years ago, and the ones you have today will leave. What persists is the pattern.

Heraclitus said you cannot step into the same river twice. The river is still there even though the water changes, because the river is the shape the water takes as it passes. Living is something like that: an eddy that lasts for a while in a flow of energy going from the Sun out into space.

Seen this way, the death Schrödinger talked about, equilibrium, would be the moment the eddy stops holding itself together: the water keeps flowing, but no longer forms anything.

The book ends with a strange epilogue in which Schrödinger leaves physics behind and writes about free will and consciousness, with ideas taken from Hindu Vedanta. In Catholic Ireland that did not go down well: the Dublin publisher he had arranged the book with warned him it would not publish it with that epilogue, and in the end it came out with Cambridge University Press. It is the least cited part, and you can tell he is thinking out loud there, without the confidence of the rest. I like that he kept it.

---

*If you want to read it, Schrödinger's book is short and can be followed without knowing physics. For a modern take on the same question, Nick Lane's* The Vital Question *argues that the key to how life began is in how cells handle energy.*

## References

- Timoféeff-Ressovsky, N. W., Zimmer, K. G., & Delbrück, M. (1935). Über die Natur der Genmutation und der Genstruktur. *Nachrichten von der Gesellschaft der Wissenschaften zu Göttingen*, 1, 189–245.
- Schrödinger, E. (1944). *What Is Life? The Physical Aspect of the Living Cell*. Cambridge University Press.
- Watson, J. D., & Crick, F. H. C. (1953). Molecular Structure of Nucleic Acids: A Structure for Deoxyribose Nucleic Acid. *Nature*, 171, 737–738.
- Prigogine, I., & Stengers, I. (1984). *Order Out of Chaos: Man's New Dialogue with Nature*. Bantam.
- Joyce, G. F. (1994). Foreword. In D. W. Deamer & G. R. Fleischaker (Eds.), *Origins of Life: The Central Concepts*. Jones and Bartlett.
- Penrose, R. (2004). *The Road to Reality*. Jonathan Cape.
- Lane, N. (2015). *The Vital Question: Why Is Life the Way It Is?* Profile Books.`
		},
		es: {
			title: '¿Qué es la Vida? Lo que un Físico Vio en una Célula',
			excerpt:
				'En 1943 Erwin Schrödinger se preguntó cómo explicar a los seres vivos desde la física. Su respuesta sobre herencia, orden y entropía se adelantó al ADN y todavía deja abierta la pregunta de qué es estar vivo.',
			body: `## Dublín, 1943

En febrero de 1943, en plena Segunda Guerra Mundial, unas cuatrocientas personas llenan un auditorio del Trinity College de Dublín para escuchar a un físico hablar de biología. El físico es Erwin Schrödinger. Había ganado el Nobel en 1933 por la ecuación que lleva su nombre, había dejado Austria después de la anexión nazi y vivía en Irlanda, invitado a un instituto recién creado.

La pregunta de sus charlas era la del título: ¿qué es la vida? Más exactamente, ¿cómo pueden la física y la química explicar lo que ocurre dentro de un ser vivo?

Al año siguiente las charlas se publicaron como un libro corto. Schrödinger no era biólogo y lo admitía desde el principio. Aun así, el libro acertó en cosas importantes casi diez años antes de que se conociera la estructura del ADN, y lo leyeron quienes acabaron descubriéndola.

## Por Qué los Átomos son tan Pequeños

Schrödinger empieza con una pregunta que parece al revés: ¿por qué los átomos son tan pequeños? O mejor dicho, ¿por qué nosotros somos tan grandes comparados con ellos?

Su respuesta: porque las leyes de la física que nos parecen exactas son, en el fondo, estadísticas. Un gas tiene una presión estable porque hay billones de moléculas chocando y las irregularidades se compensan. Con pocas moléculas, el comportamiento sería errático.

Hay una regla que lo resume, la regla de la raíz de n: si un proceso involucra n partículas, sus fluctuaciones son del orden de √n. Con 100 partículas, el error relativo es de 10 entre 100, un 10%. Con un millón de partículas, es de mil entre un millón: un 0.1%. Para que un organismo funcione con leyes fiables, tiene que estar hecho de muchísimos átomos.

Hasta aquí todo cuadra. El problema aparece con la herencia.

## El Problema de la Herencia

En 1943 ya se sabía que la herencia dependía de los genes y que los genes estaban en los cromosomas. Con experimentos que provocaban mutaciones mediante rayos X se podía estimar su tamaño, y salía muy pequeño: unos pocos millones de átomos como mucho, probablemente bastantes menos. Demasiado pocos para la regla de la raíz de n. Un gen debería ser inestable, lleno de fluctuaciones.

Y sin embargo se mantiene estable durante siglos. El ejemplo de Schrödinger es el labio de los Habsburgo: un rasgo de la mandíbula que aparece en los retratos de la familia a lo largo de varios siglos. El mismo gen, copiado generación tras generación, sin desordenarse.

¿Cómo puede algo tan pequeño ser tan estable? La respuesta de Schrödinger usa la mecánica cuántica, su especialidad. Siguiendo un trabajo de 1935 de Max Delbrück y sus colegas, propone que el gen es una molécula, y que las moléculas son estables justamente por razones cuánticas: sus átomos están unidos en configuraciones con niveles de energía discretos, y para pasar de una a otra hace falta un salto de energía que el calor ordinario casi nunca alcanza. Una mutación sería uno de esos saltos poco frecuentes.

## El Cristal Aperiódico

Luego viene la idea más famosa del libro. Si el gen es una molécula que guarda las instrucciones de un organismo entero, ¿qué tipo de molécula puede ser?

Un cristal normal, como la sal, es estable pero repetitivo: el mismo patrón una y otra vez. Eso no puede guardar información, igual que un libro que solo dice "ababababab" no te cuenta nada. Schrödinger propuso que el material de la herencia tenía que ser un **cristal aperiódico**: una estructura sólida y estable, pero sin repetición, en la que el orden concreto de las piezas codifica algo. Lo comparaba con el código Morse: con solo dos signos, punto y raya, ordenados de distintas formas, puedes escribir cualquier cosa. Llegó a hablar de un "guion en clave" (*code-script*) que contiene todo el desarrollo del organismo.

En 1953, Watson y Crick publicaron la estructura del ADN: una doble hélice en la que una secuencia de cuatro bases (A, T, C y G), sin un patrón fijo, guarda la información genética. Básicamente un cristal aperiódico con un alfabeto de cuatro letras. Los dos habían leído el libro de Schrödinger, y ambos lo han nombrado como una influencia en su decisión de estudiar el gen.

Con lo que vimos en el post anterior, [Cómo se Mide la Información](/blog/como-se-mide-la-informacion), se puede hacer la cuenta. Cada base es una de cuatro opciones, así que lleva como mucho log₂ 4 = 2 bits. El genoma humano tiene unos 3.100 millones de pares de bases: alrededor de 6.200 millones de bits, unos 750 MB. Las instrucciones para construir un ser humano caben, sin comprimir, en menos espacio que muchos juegos de móvil. (El genoma no es todo, claro: el desarrollo depende también de la célula que lo lee y del entorno.)

## Copias con Errores

Si el ADN es información, cada división celular es una transmisión por un canal con ruido. Y la célula hace lo mismo que Hamming: corrige errores. La enzima que copia el ADN revisa lo que acaba de copiar y deshace los fallos, y después otros sistemas buscan desajustes. El resultado final es del orden de un error por cada mil millones de bases copiadas.

Pero no llega a cero, y eso importa. Las mutaciones que quedan son la materia prima de la evolución. Si la copia fuera perfecta no habría variación, y sin variación la selección natural no tendría nada que seleccionar. La vida depende de corregir casi todos los errores, pero no todos.

## Comer Orden

La segunda mitad del libro va hacia la termodinámica. La segunda ley dice que en un sistema aislado la entropía, el desorden, siempre aumenta. Las cosas se enfrían, se mezclan, se degradan. Un objeto que se deja solo acaba llegando al equilibrio, donde ya no pasa nada.

Un ser vivo hace lo contrario. Mantiene una estructura muy ordenada durante años. ¿Cómo lo consigue sin violar la segunda ley? Schrödinger escribe:

> "Así, un organismo vivo aumenta continuamente su entropía [...] y tiende así a acercarse al peligroso estado de entropía máxima, que es la muerte. Solo puede mantenerse alejado de él, es decir, vivo, extrayendo continuamente entropía negativa de su entorno."

Dicho de otra forma: un ser vivo se alimenta de orden. Comemos moléculas complejas y ordenadas, y le devolvemos al entorno moléculas más simples y calor. Nuestro orden interno se paga con más desorden afuera. El balance total sigue cumpliendo la segunda ley.

Algunos físicos le criticaron el término "entropía negativa", y en una nota posterior Schrödinger aceptó que hablar de energía libre habría sido más correcto. Pero la imagen se quedó.

¿Y de dónde sale el orden de la comida? Las plantas lo sacan del Sol. Esta parte es poco intuitiva: la Tierra no se queda con la energía del Sol. Devuelve al espacio prácticamente la misma cantidad que recibe; si no, se calentaría sin parar. Lo que cambia es la forma. Llega como luz visible, en fotones de alta energía, y sale como infrarrojo, en unas veinte veces más fotones de baja energía. La misma energía, mucho más repartida, con mucha más entropía. Toda la vida de la Tierra funciona con esa diferencia. Roger Penrose insiste mucho en este punto: lo valioso de la luz del Sol es lo ordenada que llega.

## Entonces, ¿una Llama Está Viva?

Aquí la definición de Schrödinger se queda corta. Hay muchas cosas que mantienen su orden consumiendo energía sin estar vivas. Una llama de vela conserva su forma mientras quema cera. Un huracán es una estructura organizada que dura días alimentándose del calor del océano. Ilya Prigogine ganó el Nobel de Química en 1977 estudiando estas "estructuras disipativas": sistemas que se ordenan solos precisamente porque disipan energía.

¿Qué tiene la vida que no tenga un huracán? La respuesta habitual hoy es la herencia. Una llama no le pasa nada a la llama siguiente; un ser vivo copia sus instrucciones, con pequeños errores, y esas copias compiten. La definición de trabajo que usa la NASA lo dice así: la vida es "un sistema químico autosostenido capaz de evolución darwiniana".

Ni con eso queda cerrado. Un virus evoluciona, pero no se sostiene solo: necesita la célula de otro. Una mula está viva, pero no puede reproducirse. Cualquier definición deja casos raros en los bordes, y quizás sea lo esperable: "vida" puede ser una palabra que le pusimos a un grupo de procesos que se parecen entre sí, más que una categoría con límites exactos.

John Conway llamó a su autómata celular el Juego de la Vida porque de cuatro reglas simples salen patrones que se mueven, se copian y "mueren". En mi [simulación](/cool-stuff/game-life-conway) se ve lo fácil que es que algo parezca vivo.

## El Patrón y la Materia

Lo que más se me quedó del libro es una idea que Schrödinger no dice exactamente con estas palabras, pero que sale de todo lo anterior. Si un ser vivo es orden que se mantiene intercambiando materia y energía con su entorno, entonces lo que eres no es la materia que te forma ahora mismo. Buena parte de los átomos de tu cuerpo no estaban en ti hace unos años, y los que tienes hoy se irán. Lo que se mantiene es el patrón.

Heráclito decía que no puedes bañarte dos veces en el mismo río. El río sigue ahí aunque el agua cambie, porque el río es la forma que toma el agua al pasar. Vivir se parece a eso: un remolino que dura un tiempo dentro de un flujo de energía que va del Sol hacia el espacio.

Visto así, la muerte de la que hablaba Schrödinger, el equilibrio, sería el momento en que el remolino deja de sostenerse: el agua sigue pasando, pero ya sin formar nada.

El libro termina con un epílogo raro, en el que Schrödinger deja la física y escribe sobre el libre albedrío y la conciencia, con ideas tomadas del Vedanta hindú. En la Irlanda católica de entonces eso no cayó bien: la editorial de Dublín con la que había acordado el libro le advirtió que no lo publicaría con ese epílogo, y al final salió en Cambridge University Press. Es la parte menos citada, y se nota que ahí está pensando en voz alta, sin la seguridad del resto. Me gusta que la haya dejado.

---

*Si quieres leerlo, el libro de Schrödinger es corto y se entiende sin saber física; en español lo publica Tusquets como* ¿Qué es la vida?. *Para una mirada actual a la misma pregunta,* La cuestión vital *de Nick Lane defiende que la clave del origen de la vida está en cómo las células manejan la energía.*

## Referencias

- Timoféeff-Ressovsky, N. W., Zimmer, K. G., & Delbrück, M. (1935). Über die Natur der Genmutation und der Genstruktur. *Nachrichten von der Gesellschaft der Wissenschaften zu Göttingen*, 1, 189–245.
- Schrödinger, E. (1944). *What Is Life? The Physical Aspect of the Living Cell*. Cambridge University Press.
- Watson, J. D., & Crick, F. H. C. (1953). Molecular Structure of Nucleic Acids: A Structure for Deoxyribose Nucleic Acid. *Nature*, 171, 737–738.
- Prigogine, I., & Stengers, I. (1984). *Order Out of Chaos: Man's New Dialogue with Nature*. Bantam.
- Joyce, G. F. (1994). Foreword. En D. W. Deamer & G. R. Fleischaker (Eds.), *Origins of Life: The Central Concepts*. Jones and Bartlett.
- Penrose, R. (2004). *The Road to Reality*. Jonathan Cape.
- Lane, N. (2015). *The Vital Question: Why Is Life the Way It Is?* Profile Books.`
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
