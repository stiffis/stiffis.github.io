<script>
	import MarkdownRenderer from '$lib/components/MarkdownRenderer.svelte';
	import { language } from '$lib/i18n';

	const content = {
		en: {
			title: "Molyneux's Problem: Would a Blind Person Recognise What They See for the First Time?",
			excerpt:
				'A question sent to John Locke in 1688, three centuries of argument between philosophers, an experiment in India in 2011, and what an AI model that links images and words has to say about it.',
			body: `## A Letter Without a Reply

In July 1688, William Molyneux, a scientist from Dublin, wrote a letter to the philosopher John Locke. The question interested him for personal reasons too: his wife had lost her sight in the first year of their marriage.

The question was this. Imagine a man blind from birth who has learned to tell a cube from a sphere by touch. One day he recovers his sight. The two objects are placed in front of him, and he is not allowed to touch them. Could he tell, just by looking, which is the cube and which is the sphere?

Locke did not answer. Molyneux sent the question again in 1693, and this time Locke liked it so much that he included it in the second edition of his *Essay Concerning Human Understanding*, in 1694. Both gave the same answer: no. The man would recognise the objects only after touching them while looking at them.

From then on, the question became known as **Molyneux's problem**, and for three centuries it was one of the favourite puzzles of philosophers. It is easy to state and very hard to test.

## Why It Mattered So Much

The question looks like a curiosity about blindness, but at stake was a much broader dispute: where our ideas come from.

For empiricists like Locke, the mind begins almost empty, and every idea comes from experience. The cube we touch and the cube we see would produce two different ideas: one made of pressure, edges, and corners under the fingers, the other made of light and colour. Nothing would connect the two from the start; we learn to link them because, throughout our lives, we touch and see the same things at the same time.

George Berkeley went further in 1709, in *An Essay Towards a New Theory of Vision*. For him, sight and touch do not even share their objects. We learn to associate what we see with what we touch the same way we learn that a word means something: by habit, without any necessary connection between the two.

Gottfried Leibniz, in his *New Essays on Human Understanding* (written around 1704 and published after his death, in 1765), answered yes, with one condition: that the man knows that one of the two objects is a cube and the other a sphere. With that information, he could work out which is which by reasoning, because the geometry he learned by touch is the same geometry the eyes see.

## What a Seen Cube and a Felt Cube Have in Common

Leibniz's intuition can be made concrete with a bit of mathematics.

A cube has 8 vertices, 12 edges, and 6 faces. A sphere has no vertices or edges. These numbers do not depend on whether you see or touch the object, on its size, or on how it is rotated. They are what mathematicians call **invariants**: properties that stay the same when other things change. In fact, Euler discovered in the 18th century that for any convex polyhedron, the number of vertices ($V$), edges ($E$), and faces ($F$) always satisfy:

$$
V - E + F = 2
$$

For the cube, $\\textstyle 8 - 12 + 6 = 2$. The formula speaks of the structure of the object, not of how it is perceived.

Someone who has felt a cube knows that it has corners where three faces meet, and that a sphere has none. When they look for the first time, they would only need to find something in the image that has eight such points. Reasoning like that would be enough to answer yes, as Leibniz did.

The empiricist reply is that this assumes too much. To see eight corners, you first need to see corners: separate the image into edges, surfaces, and depths. For someone who has never seen, the first image may be just a confusion of light and colour, with nothing that looks like a corner. Even if the two senses share a geometry, we still need to know whether someone who has just gained sight is able to perceive it.

## A Boy, a Cat, and a Dog

The first attempt at an answer came from a London surgeon. In 1728 William Cheselden published the case of a boy of about thirteen, blind from birth because of cataracts, whom he had operated on. The boy, at first, recognised nothing by sight. He could not even judge distances: he said objects seemed to touch his eyes.

One of the most quoted details is that he kept confusing the cat and the dog. One day, the story goes, he picked up the cat, felt it carefully while looking at it, and told it that next time he would recognise it.

Many took the case as proof that Locke was right. Others, like Diderot, considered it ambiguous. The boy's eyes, just after the operation, probably did not work well, and Cheselden may have asked leading questions. If someone sees blurry, not recognising a cube says little about their ideas.

That is the central difficulty of the problem. To test it properly you need people blind from birth, whose blindness can be cured, who can be tested very soon after the operation, and whose new vision is good enough to see the shapes clearly. For centuries, those conditions were almost impossible to bring together.

## Project Prakash

In the 2000s, Pawan Sinha, a neuroscientist at MIT, noticed something about India. Many children there are born with dense cataracts, a form of blindness that can be operated on, but they never receive treatment, often because their families cannot afford it or do not know it can be cured. He founded **Project Prakash** ("light" in Sanskrit), which offers free treatment to these children and, at the same time, studies how the brain learns to see late in life.

In 2011, Richard Held, Sinha, and their colleagues published in *Nature Neuroscience* an article with a direct title: "The newly sighted fail to match seen with felt". They tested five young people who had recently been operated on for congenital blindness. They used three-dimensional pieces, similar to Lego blocks, and three tests:

- **Touch to touch**: feel one piece and then pick it out of two options, also by touch.
- **Sight to sight**: look at one piece and then pick it out of two options, also by sight.
- **Touch to sight**: feel one piece and then pick it out of two options, only by looking.

In the first two tests, the results were very good. That matters: it means they could feel the shapes well and that they could also see them well enough to compare them. But in the third, in the days right after the operation, they got it right 58% of the time on average, very close to the 50% they would get by choosing at random.

The answer to Molyneux's question, at least for these young people, was no.

But the study had a second part. Three of them were tested again a few days later, with new pieces. This time they matched what they touched with what they saw much better, around 80% of the time, as *Discover* magazine reported. The connection between the two senses did not exist at first, but it formed in a matter of days.

## The Answer Is Not So Simple

As often happens, the experiment did not close the debate. In 2012 the philosopher John Schwenkler pointed out a problem very similar to the one with Cheselden's case. Comparing two pieces by sight is not the same as building, from an image, a three-dimensional idea of an object. Right after the operation, the newly sighted have poor visual acuity and little sense of depth. Perhaps they could tell two images apart without being able to see them as solid objects, and in that case, the failure would not be about the link between touch and sight, but about vision itself.

On the other side there was an older result that seemed to point the opposite way. In 1979 Andrew Meltzoff and Richard Borton reported that one-month-old babies, after exploring an object with their mouths without seeing it, looked longer at the shape they had explored when shown two. That suggested a link between the senses from birth. But in 1999, Daphne Maurer and her colleagues repeated the experiment with additional controls, including an exact replication, and found no evidence of that transfer.

Taken together, the evidence leans toward Locke, with a twist he did not foresee. The link between touch and sight does not seem to be there from the start, but when it is missing, it is learned in days, not years. One possible explanation is that the brain already has something in place that lets it make the connection very quickly once it has the chance.

## How a Machine Solves It

Artificial intelligence has run into a very similar problem. In 2021 OpenAI presented **CLIP**, a model that learns to relate images and text. It has two separate parts: one turns an image into a list of numbers, a vector, and the other does the same with a text. At the start, the two parts know nothing about each other. A photo of a cat and the word "cat" produce vectors with no relation: if you asked the model Molyneux's question at that point, the answer would be no.

To train it, they used 400 million pairs of images with their captions, taken from the internet. The model learns that the vector of each image should look as much as possible like the vector of its caption, and as little as possible like the vectors of the other captions. That resemblance is measured with the **cosine similarity**, which compares the direction of two vectors $a$ and $b$:

$$
\\text{sim}(a, b) = \\frac{a \\cdot b}{\\lVert a \\rVert \\, \\lVert b \\rVert}
$$

It is worth 1 when they point in the same direction and 0 when they are perpendicular, which is the geometric way of having nothing in common. After training, the two spaces are aligned: the image of something and its description end up close together. And once that happens, the model can recognise categories it was never explicitly trained on, because it only needs to compare an image with descriptions it already knows.

The analogy with the Prakash children is only that, an analogy, but it helps to think. Touch had years to organise its space of shapes. Vision, it seems, organises itself quickly. What was missing was the alignment between the two, and an alignment between two spaces that are already well organised can be learned from relatively few examples.

## Is the Cube a Single Idea?

Molyneux's question was, in the end, a question about what kind of thing a concept is. Is there a single idea of "cube" that the senses share, or are there two ideas, one tactile and one visual, linked by experience?

The 2011 experiment favours the second option: for the young people who had been operated on, knowing how a shape feels was not enough to recognise it by sight. But if the two ideas had nothing in common, as Berkeley held, it is surprising that a few days were enough to link them, even with pieces they had never touched or seen before. Perhaps what they share is the structure Euler's formula describes, and experience serves to learn to find it with each sense. How much of that ability is present from birth and how much is built is still not known.

## References

- Berkeley, G. (1709). *An Essay Towards a New Theory of Vision*.
- Cheselden, W. (1728). An Account of Some Observations Made by a Young Gentleman, Who Was Born Blind. *Philosophical Transactions of the Royal Society*, 35, 447–450.
- Degenaar, M., & Lokhorst, G.-J. Molyneux's Problem. *Stanford Encyclopedia of Philosophy*.
- Held, R., Ostrovsky, Y., de Gelder, B., Gandhi, T., Ganesh, S., Mathur, U., & Sinha, P. (2011). The newly sighted fail to match seen with felt. *Nature Neuroscience*, 14(5), 551–553.
- Leibniz, G. W. (1765). *Nouveaux essais sur l'entendement humain*. Written around 1704.
- Locke, J. (1694). *An Essay Concerning Human Understanding* (2nd ed.), Book II, chapter IX, section 8.
- Maurer, D., Stager, C. L., & Mondloch, C. J. (1999). Cross-Modal Transfer of Shape Is Difficult to Demonstrate in One-Month-Olds. *Child Development*, 70(5), 1047–1057.
- Meltzoff, A. N., & Borton, R. W. (1979). Intermodal matching by human neonates. *Nature*, 282, 403–404.
- Radford, A., et al. (2021). Learning Transferable Visual Models From Natural Language Supervision. *Proceedings of the 38th International Conference on Machine Learning*, PMLR 139, 8748–8763.
- Schwenkler, J. (2012). On the matching of seen and felt shape by newly sighted subjects. *i-Perception*, 3(3), 186–188.`
		},
		es: {
			title: 'El Problema de Molyneux: ¿Reconocería un Ciego lo que Ve por Primera Vez?',
			excerpt:
				'Una pregunta enviada a John Locke en 1688, tres siglos de discusión entre filósofos, un experimento en India en 2011, y lo que tiene que decir un modelo de IA que une imágenes y palabras.',
			body: `## Una Carta sin Respuesta

En julio de 1688, William Molyneux, un científico de Dublín, le escribió una carta al filósofo John Locke. La pregunta le interesaba también por razones personales: su esposa había perdido la vista en el primer año de matrimonio.

La pregunta era esta. Imagina a un hombre ciego de nacimiento que aprendió a distinguir un cubo de una esfera con el tacto. Un día recupera la vista. Le ponen los dos objetos delante y no le dejan tocarlos. ¿Podría decir, solo mirándolos, cuál es el cubo y cuál la esfera?

Locke no respondió. Molyneux volvió a enviarle la pregunta en 1693, y esta vez a Locke le gustó tanto que la incluyó en la segunda edición de su *Ensayo sobre el entendimiento humano*, en 1694. Los dos dieron la misma respuesta: no. El hombre reconocería los objetos solo después de tocarlos mientras los mira.

Desde entonces la pregunta se conoce como el **problema de Molyneux**, y durante tres siglos fue uno de los acertijos favoritos de los filósofos. Es fácil de plantear y muy difícil de comprobar.

## Por Qué Importaba Tanto

La pregunta parece una curiosidad sobre la ceguera, pero en el fondo estaba en juego una discusión mucho más amplia: de dónde vienen nuestras ideas.

Para los empiristas como Locke, la mente empieza casi vacía, y toda idea viene de la experiencia. El cubo que tocamos y el cubo que vemos producirían dos ideas distintas: una hecha de presión, bordes y esquinas bajo los dedos, y otra hecha de luz y color. Nada conectaría las dos desde el principio; aprendemos a relacionarlas porque, a lo largo de la vida, tocamos y vemos las mismas cosas al mismo tiempo.

George Berkeley fue más lejos en 1709, en su *Ensayo sobre una nueva teoría de la visión*. Para él, la vista y el tacto ni siquiera comparten sus objetos. Aprendemos a asociar lo que vemos con lo que tocamos de la misma forma en que aprendemos que una palabra significa algo: por costumbre, sin ninguna conexión necesaria entre las dos cosas.

Gottfried Leibniz, en sus *Nuevos ensayos sobre el entendimiento humano* (escritos hacia 1704 y publicados después de su muerte, en 1765), respondió que sí, con una condición: que el hombre sepa que uno de los dos objetos es un cubo y el otro una esfera. Con esa información, podría deducir cuál es cuál razonando, porque la geometría que aprendió con el tacto es la misma que ven los ojos.

## Lo que Comparten un Cubo Visto y un Cubo Tocado

La intuición de Leibniz se puede concretar con un poco de matemáticas.

Un cubo tiene 8 vértices, 12 aristas y 6 caras. Una esfera no tiene ni vértices ni aristas. Esos números no dependen de si el objeto se ve o se toca, ni de su tamaño, ni de cómo esté girado. Son lo que los matemáticos llaman **invariantes**: propiedades que se mantienen aunque cambien otras cosas. De hecho, Euler descubrió en el siglo XVIII que, en cualquier poliedro convexo, el número de vértices ($V$), aristas ($A$) y caras ($C$) cumple siempre:

$$
V - A + C = 2
$$

Para el cubo, $\\textstyle 8 - 12 + 6 = 2$. La fórmula habla de la estructura del objeto, no de cómo se percibe.

Quien ha tocado un cubo sabe que tiene esquinas donde se juntan tres caras, y que una esfera no tiene ninguna. Al mirar por primera vez, le bastaría con buscar en la imagen algo que tenga ocho puntos así. Un razonamiento así bastaría para responder que sí, como Leibniz.

La respuesta empirista es que esto supone demasiado. Para ver ocho esquinas primero hay que ver esquinas: separar la imagen en bordes, superficies y profundidades. Para alguien que nunca ha visto, la primera imagen puede ser solo una confusión de luz y color, sin nada que parezca una esquina. Aunque los dos sentidos compartan una geometría, falta saber si alguien que acaba de recuperar la vista es capaz de percibirla.

## Un Niño, un Gato y un Perro

El primer intento de respuesta vino de un cirujano de Londres. En 1728 William Cheselden publicó el caso de un niño de unos trece años, ciego de nacimiento por cataratas, al que había operado. El niño, al principio, no reconocía nada con la vista. Ni siquiera podía juzgar distancias: decía que los objetos parecían tocarle los ojos.

Uno de los detalles más citados es que confundía una y otra vez al gato con el perro. Un día, según el relato, tomó al gato, lo palpó con cuidado mientras lo miraba, y le dijo que la próxima vez lo reconocería.

Muchos tomaron el caso como prueba de que Locke tenía razón. Otros, como Diderot, lo consideraron ambiguo. Los ojos del niño, recién operados, probablemente no funcionaban bien, y Cheselden pudo haber hecho preguntas que sugerían la respuesta. Si alguien ve borroso, que no reconozca un cubo dice poco sobre sus ideas.

Esa es la dificultad central del problema. Para comprobarlo bien hacen falta personas ciegas de nacimiento, cuya ceguera se pueda curar, a las que se pueda evaluar muy poco después de la operación, y cuya nueva visión sea lo bastante buena como para ver las formas con claridad. Durante siglos, esas condiciones fueron casi imposibles de reunir.

## El Proyecto Prakash

En los años 2000, Pawan Sinha, neurocientífico del MIT, se fijó en algo sobre India. Allí muchos niños nacen con cataratas densas, una forma de ceguera que se puede operar, pero nunca reciben tratamiento, muchas veces porque sus familias no pueden pagarlo o no saben que tiene cura. Fundó el **Proyecto Prakash** ("luz" en sánscrito), que ofrece tratamiento gratuito a esos niños y, al mismo tiempo, estudia cómo aprende a ver el cerebro cuando empieza tarde.

En 2011, Richard Held, Sinha y sus colegas publicaron en *Nature Neuroscience* un artículo con un título directo: "Los recién videntes no logran emparejar lo visto con lo tocado". Evaluaron a cinco jóvenes operados hacía poco de ceguera congénita. Usaron piezas tridimensionales, parecidas a bloques de Lego, y tres pruebas:

- **Tacto a tacto**: tocar una pieza y luego reconocerla entre dos opciones, también con el tacto.
- **Vista a vista**: mirar una pieza y luego reconocerla entre dos opciones, también con la vista.
- **Tacto a vista**: tocar una pieza y luego reconocerla entre dos opciones, solo mirando.

En las dos primeras pruebas los resultados fueron muy buenos. Eso es importante: quiere decir que podían sentir bien las formas y que también podían verlas lo suficiente como para compararlas. Pero en la tercera, en los días justo después de la operación, acertaron en promedio el 58% de las veces, muy cerca del 50% que obtendrían eligiendo al azar.

La respuesta a la pregunta de Molyneux, al menos para estos jóvenes, fue no.

Pero el estudio tuvo una segunda parte. A tres de ellos los volvieron a evaluar unos días después, con piezas nuevas. Esta vez emparejaron mucho mejor lo que tocaban con lo que veían, alrededor del 80% de las veces, según contó la revista *Discover*. La conexión entre los dos sentidos no existía al principio, pero se formó en cuestión de días.

## La Respuesta No Es Tan Simple

Como suele pasar, el experimento no cerró la discusión. En 2012 el filósofo John Schwenkler señaló un problema muy parecido al del caso de Cheselden. Comparar dos piezas con la vista no es lo mismo que formarse, a partir de una imagen, una idea tridimensional de un objeto. Recién operados, estos pacientes tienen poca agudeza visual y poca percepción de la profundidad. Quizás podían distinguir dos imágenes sin llegar a verlas como objetos sólidos, y en ese caso el fallo no tendría que ver con la conexión entre el tacto y la vista, sino con la vista misma.

Del otro lado había un resultado más antiguo que parecía apuntar en la dirección contraria. En 1979 Andrew Meltzoff y Richard Borton informaron que bebés de un mes, después de explorar un objeto con la boca sin verlo, miraban más tiempo la forma que habían explorado cuando les mostraban dos. Eso sugería una conexión entre los sentidos desde el nacimiento. Pero en 1999 Daphne Maurer y sus colegas repitieron el experimento con controles adicionales, incluida una réplica exacta, y no encontraron evidencia de esa transferencia.

Juntando todo, la evidencia se inclina hacia Locke, con un giro que él no previó. La conexión entre el tacto y la vista no parece estar desde el principio, pero cuando falta se aprende en días, no en años. Una explicación posible es que el cerebro ya tenga algo preparado que le permite hacer la conexión muy rápido en cuanto tiene la oportunidad.

## Cómo lo Resuelve una Máquina

La inteligencia artificial se encontró con un problema muy parecido. En 2021 OpenAI presentó **CLIP**, un modelo que aprende a relacionar imágenes y textos. Tiene dos partes separadas: una convierte una imagen en una lista de números, un vector, y la otra hace lo mismo con un texto. Al principio, las dos partes no saben nada la una de la otra. Una foto de un gato y la palabra "gato" producen vectores sin ninguna relación: si a esas alturas le hicieras al modelo la pregunta de Molyneux, la respuesta sería no.

Para entrenarlo usaron 400 millones de pares de imágenes con sus descripciones, tomados de internet. El modelo aprende que el vector de cada imagen debe parecerse lo más posible al vector de su descripción, y lo menos posible a los vectores de las demás descripciones. Ese parecido se mide con la **similitud coseno**, que compara la dirección de dos vectores $a$ y $b$:

$$
\\text{sim}(a, b) = \\frac{a \\cdot b}{\\lVert a \\rVert \\, \\lVert b \\rVert}
$$

Vale 1 cuando apuntan en la misma dirección y 0 cuando son perpendiculares, que es la forma geométrica de no tener nada en común. Después del entrenamiento, los dos espacios quedan alineados: la imagen de algo y su descripción terminan cerca. Y una vez que eso pasa, el modelo puede reconocer categorías con las que nunca se le entrenó directamente, porque solo necesita comparar una imagen con descripciones que ya conoce.

La analogía con los niños de Prakash es solo eso, una analogía, pero ayuda a pensar. El tacto tuvo años para organizar su espacio de formas. La vista, al parecer, se organiza rápido. Lo que faltaba era la alineación entre los dos, y una alineación entre dos espacios que ya están bien organizados se puede aprender con relativamente pocos ejemplos.

## ¿Es el Cubo una Sola Idea?

La pregunta de Molyneux era, en el fondo, una pregunta sobre qué clase de cosa es un concepto. ¿Hay una sola idea de "cubo" que los sentidos comparten, o hay dos ideas, una táctil y otra visual, unidas por la experiencia?

El experimento de 2011 favorece la segunda opción: a los jóvenes operados, saber cómo se siente una forma no les bastó para reconocerla con la vista. Pero si las dos ideas no tuvieran nada en común, como sostenía Berkeley, sorprende que unos pocos días alcanzaran para unirlas, incluso con piezas que no habían tocado ni visto antes. Quizás lo que comparten es la estructura de la que hablaba la fórmula de Euler, y la experiencia sirve para aprender a encontrarla con cada sentido. Todavía no se sabe cuánto de esa capacidad viene de nacimiento y cuánto se construye.

## Referencias

- Berkeley, G. (1709). *An Essay Towards a New Theory of Vision*.
- Cheselden, W. (1728). An Account of Some Observations Made by a Young Gentleman, Who Was Born Blind. *Philosophical Transactions of the Royal Society*, 35, 447–450.
- Degenaar, M., & Lokhorst, G.-J. Molyneux's Problem. *Stanford Encyclopedia of Philosophy*.
- Held, R., Ostrovsky, Y., de Gelder, B., Gandhi, T., Ganesh, S., Mathur, U., & Sinha, P. (2011). The newly sighted fail to match seen with felt. *Nature Neuroscience*, 14(5), 551–553.
- Leibniz, G. W. (1765). *Nouveaux essais sur l'entendement humain*. Escritos hacia 1704.
- Locke, J. (1694). *An Essay Concerning Human Understanding* (2.ª ed.), libro II, capítulo IX, sección 8.
- Maurer, D., Stager, C. L., & Mondloch, C. J. (1999). Cross-Modal Transfer of Shape Is Difficult to Demonstrate in One-Month-Olds. *Child Development*, 70(5), 1047–1057.
- Meltzoff, A. N., & Borton, R. W. (1979). Intermodal matching by human neonates. *Nature*, 282, 403–404.
- Radford, A., et al. (2021). Learning Transferable Visual Models From Natural Language Supervision. *Proceedings of the 38th International Conference on Machine Learning*, PMLR 139, 8748–8763.
- Schwenkler, J. (2012). On the matching of seen and felt shape by newly sighted subjects. *i-Perception*, 3(3), 186–188.`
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
