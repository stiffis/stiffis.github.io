<script>
	import MarkdownRenderer from '$lib/components/MarkdownRenderer.svelte';
	import { language } from '$lib/i18n';

	const content = {
		en: {
			title: 'How Information Is Measured: Shannon, Entropy, and Error-Correcting Codes',
			excerpt:
				'What it means for a message to carry "more information", why compression has a hard limit, and how it is possible to communicate without errors over a noisy channel.',
			body: `## A Lost Weekend

It is 1947 and Richard Hamming works at Bell Labs. As a junior mathematician, he has no priority on the lab's relay computers: he can only use them on weekends, when nobody is watching them. He queues his programs on Friday and goes home.

Those machines had a mechanism to detect errors. If a relay failed and a bit flipped, the machine noticed... and dropped the job, moving on to the next one in the queue. Hamming would come back on Monday to find that his whole weekend of computation had gone in the trash.

After losing more than one weekend that way, as he himself told it years later, he asked the question that would change engineering:

> "Damn it, if the machine can detect an error, why can't it locate the position of the error and correct it?"

Meanwhile, in the same laboratory, Claude Shannon was finishing a paper that asked an even more ambitious question: what, exactly, is information, and how much of it can you send through a channel that makes mistakes?

This post is about both of their answers. If you saw my [Hamming codes implementation](/cool-stuff/hamming-code), this is the theory behind it.

## What Is Information?

In everyday speech, "information" means something like "meaningful content". Shannon made a radical decision: to ignore meaning entirely. On the first page of his 1948 paper he says it bluntly:

> "Frequently the messages have meaning [...]. These semantic aspects of communication are irrelevant to the engineering problem."

What is left once you remove meaning? **Uncertainty**. A message is informative to the extent that it tells you something you could not predict. If I already know what you are going to tell me, hearing it adds nothing.

The idea had precedents: in 1928, Ralph Hartley (also at Bell) proposed measuring information with the logarithm of the number of possible messages. Shannon went further: not all messages are equally likely, and that matters.

## Surprise Is Measured in Bits

The information of an event depends only on its probability. The less likely it is, the more surprise, the more information:

$$
I(x) = -\\log_2 p(x)
$$

Why a logarithm? Because we want the information of two independent events to **add up**. If you flip two coins, the probabilities multiply ($\\tfrac{1}{2} \\cdot \\tfrac{1}{2} = \\tfrac{1}{4}$), but intuitively you learned "twice as much". The logarithm turns products into sums: $-\\log_2 \\tfrac{1}{4} = 2 = 1 + 1$.

The unit, in base 2, is the **bit**: the information you get from the answer to a yes-or-no question whose two answers are equally likely. (The word was suggested by John Tukey, and Shannon credits him in the paper.)

| Event | Probability | Information |
|---|---|---|
| The sun rises tomorrow | ≈ 1 | ≈ 0 bits |
| A coin lands heads | 1/2 | 1 bit |
| Rolling a 6 on a die | 1/6 | ≈ 2.58 bits |
| Guessing a card from a 52-card deck | 1/52 | ≈ 5.7 bits |
| Winning a 1-in-14-million lottery | ≈ 7 × 10⁻⁸ | ≈ 23.7 bits |

Look at what the table says: winning the lottery carries about 24 bits, the same as calling 24 coin flips in a row. Comparing how surprising two things are becomes a calculation.

## Entropy: Average Surprise

The information of a single event is useful, but what really matters is the source: how much information does it produce, on average, per symbol? That is **entropy**:

$$
H(X) = -\\sum_{x} p(x) \\log_2 p(x)
$$

It is just the surprise of each outcome, weighted by how often it happens. Some examples:

- **Fair coin** (50/50): H = 1 bit. The maximum possible uncertainty for two outcomes.
- **Biased coin** (90/10): H ≈ 0.47 bits. It almost always lands heads, so each flip tells you little.
- **Two-headed coin**: H = 0 bits. You know the result before flipping.
- **Fair 8-sided die**: H = 3 bits. You need exactly three yes-or-no questions to find out what came up.

That last interpretation is the most useful one: entropy is **the average number of yes-or-no questions you need, in the best case, to find out the result**.

The name has its own story, possibly apocryphal. John von Neumann supposedly advised Shannon to call it "entropy" for two reasons: the formula already existed under that name in statistical mechanics, and "nobody knows what entropy really is, so in a debate you will always have the advantage."

## Why Compression Works

Here comes the first big consequence. Shannon proved that entropy is a **hard limit on compression**: a source with entropy H can be encoded, on average, with something very close to H bits per symbol, and **never fewer** without losing information.

If you flip the biased coin 1,000 times, writing down the results naively costs 1,000 bits. But since its entropy is 0.47, a good compressor can store those same 1,000 flips in about 470 bits, and no compressor can go below that on average, no matter how good the hardware gets.

This is why a \`.zip\` of a text file is much smaller than the original, and why compressing an already compressed file (or random data) does nothing: the redundancy is gone.

How much redundancy does language have? In 1951 Shannon ran a lovely experiment: he showed people English text letter by letter and asked them to **guess the next letter**. By counting how many guesses they needed, he estimated that English carries between 0.6 and 1.3 bits per letter. The maximum, with 26 letters plus space, would be log₂ 27 ≈ 4.75 bits. In other words: most of what we write is predictable.

If "guess the next letter" sounds familiar, it is because that is exactly what a language model like ChatGPT or Claude does, with tokens instead of letters. The function minimized when training them, **cross-entropy**, comes straight out of Shannon's theory: how many bits of surprise the real text causes the model. Predicting well and compressing well are, mathematically, the same thing.

## The Noisy Channel

Now for the second problem, Hamming's. Suppose a channel that flips each bit with probability p: a cable with interference, a memory with a faulty relay, an antenna picking up a weak signal from Jupiter. We call it a **binary symmetric channel**.

With p = 0.1, one in ten bits arrives wrong. How do you protect yourself?

The obvious idea is to **repeat**. Send each bit three times and, on reception, take a majority vote: \`000\` → 0, \`110\` → 1. Now a bit is only lost if two of the three copies flip:

- No code: **10%** error, sending 1 bit per bit.
- Repetition ×3: **2.8%** error, sending 3 bits per bit.
- Repetition ×5: **0.86%** error, sending 5 bits per bit.

The pattern looks clear: for the error to approach zero, the useful transmission rate must approach zero too. More reliability, less speed, and total reliability would require repeating forever. That was every engineer's intuition before 1948.

Shannon proved it was wrong.

## The Theorem Nobody Expected

Every noisy channel has a **capacity** C, a number that depends only on the channel. For the binary symmetric channel:

$$
C = 1 - H(p)
$$

The **channel coding theorem** says:

1. If you transmit at a rate **below C**, there exist codes that make the probability of error **as small as you want**.
2. If you transmit at a rate **above C**, it is impossible: the error stays bounded away from zero, no matter what you do.

For p = 0.1, C = 1 − 0.47 ≈ 0.53. This means that over a channel where one in ten bits arrives broken, you can send about 53 useful bits for every 100 transmitted **and receive them practically without errors**. Compare that with repetition ×3: it uses only 33 out of every 100 and still fails 2.8% of the time.

So what noise sets is a **speed limit**: as long as you transmit below it, you can push the error as low as you like by using longer blocks.

The interesting part is how he proved it. Shannon's proof does not build any code. What it shows is that if you pick a code **at random** with very long blocks, it works well on average, so at least one good code must exist. Shannon proved the code exists, but did not say which one it is.

Finding practical codes that came close to the limit took almost half a century:

- **1960**: Robert Gallager invents LDPC codes in his doctoral thesis. They were too expensive for the computers of the time and were forgotten.
- **1993**: Berrou, Glavieux, and Thitimajshima present **turbo codes**, which get remarkably close to the Shannon limit. Many specialists did not believe it until they reproduced the results.
- **1990s**: David MacKay and Radford Neal rediscover LDPC codes.
- **2009**: Erdal Arıkan publishes **polar codes**, the first with a proof that they reach capacity while being efficiently decodable.

Today your phone uses LDPC codes for 5G data and polar codes for the control channels. About seventy years passed between the theorem and its mass use.

## Hamming's Solution

Back to 1947. Hamming did not have Shannon's theorem (the paper came out a year later, and in fact it already cites Hamming's code as an example), but he had a concrete problem: protect 4-bit blocks against one error without the cost of tripling them.

His idea: add 3 **parity** bits, each watching a different subset of positions. Number the 7 positions from 1 to 7, and put the parity bits at the powers of two (1, 2, and 4):

\`\`\`
Position:   1    2    3    4    5    6    7
Role:       p1   p2   d1   p4   d2   d3   d4
\`\`\`

Each parity bit covers the positions whose number, written in binary, has a 1 in its place:

- **p1** covers 1, 3, 5, 7 (binary: \`001\`, \`011\`, \`101\`, \`111\`)
- **p2** covers 2, 3, 6, 7 (\`010\`, \`011\`, \`110\`, \`111\`)
- **p4** covers 4, 5, 6, 7 (\`100\`, \`101\`, \`110\`, \`111\`)

Each parity bit is chosen so its group has an even number of ones (it is an XOR). Let's encode the data \`1011\`:

\`\`\`
d1=1  d2=0  d3=1  d4=1
p1 = d1 ⊕ d2 ⊕ d4 = 1 ⊕ 0 ⊕ 1 = 0
p2 = d1 ⊕ d3 ⊕ d4 = 1 ⊕ 1 ⊕ 1 = 1
p4 = d2 ⊕ d3 ⊕ d4 = 0 ⊕ 1 ⊕ 1 = 0

Codeword sent:     0 1 1 0 0 1 1
\`\`\`

Now noise flips bit 6:

\`\`\`
Word received:     0 1 1 0 0 0 1
\`\`\`

The receiver recomputes the three parities over what it received:

\`\`\`
c1 = pos 1,3,5,7 = 0 ⊕ 1 ⊕ 0 ⊕ 1 = 0
c2 = pos 2,3,6,7 = 1 ⊕ 1 ⊕ 0 ⊕ 1 = 1
c4 = pos 4,5,6,7 = 0 ⊕ 0 ⊕ 0 ⊕ 1 = 1

Syndrome (c4 c2 c1) = 110₂ = 6
\`\`\`

The syndrome does not just say that there is an error: **it says where it is**, written in binary. Flip bit 6 and you recover the original message. If the syndrome is 000, there was no error. That is what placing the parity bits at powers of two buys you: the syndrome comes out directly as the position of the error.

### Why It Works: The Geometry

There is a deeper way to see it. With 7 bits there are 2⁷ = 128 possible words, but only 16 are valid codewords (one for each combination of 4 data bits). Hamming chose those 16 so that any two of them differ in **at least 3 positions**, what we now call a minimum *Hamming distance* of 3.

Picture each valid word surrounded by a "bubble" containing itself and its 7 neighbors at distance 1. Since valid words are at distance 3 or more, the bubbles do not touch: if a word arrives with one error, it falls inside exactly one bubble, and you know which codeword it belongs to.

And the numbers fit exactly: 16 bubbles × 8 words each = 128. The bubbles **fill the space exactly**, with no gaps and no overlaps. That is why Hamming(7,4) is called a **perfect code**: it does not waste a single word.

How much does it help? On a channel with p = 0.01, sending 4 unprotected bits fails 3.9% of the time. With Hamming(7,4), a block only fails if there are two or more errors: **0.2%**. About twenty times better, paying 75% more bits, far from the ×3 of repetition. And still, the capacity of that channel is ≈ 0.92, while Hamming transmits at 4/7 ≈ 0.57: there is plenty of room for better codes, which is exactly what Shannon's theorem promises.

Add an eighth bit with the parity of the whole block and you get extended Hamming (8,4): it corrects one error and also **detects** two. That variant, called SECDED, protects the ECC memory in servers. If you want to see all of this in code, my [Hamming codes project](/cool-stuff/hamming-code) implements encoding, syndrome calculation, and correction step by step.

## Where All This Lives Today

We almost never see it, but error correction is everywhere:

- **ECC memory**: servers protect every 64 bits of data with 8 check bits based on extended Hamming codes.
- **QR codes**: they use Reed–Solomon codes; at the highest correction level the code can still be read with about 30% of it missing. That is why they work with a logo in the middle.
- **CDs and DVDs**: an interleaved Reed–Solomon code makes a scratch a couple of millimeters long inaudible.
- **Space probes**: the Voyagers, launched in 1977, have spent decades transmitting from the edge of the solar system with an incredibly faint signal; convolutional and Reed–Solomon codes make it readable.
- **5G, Wi-Fi, satellite TV**: LDPC and polar codes, a stone's throw from the Shannon limit.

## What Shannon Left Out

Back to the sentence from the beginning: meaning is "irrelevant to the engineering problem". For Shannon's theory, a random sequence of letters has **more** information than a poem, because it is less predictable. Shannon did this on purpose: by ignoring meaning, the theory works the same for voice, images, DNA, or TCP packets.

Warren Weaver, in the introduction to the book he published with Shannon in 1949, distinguished three levels of the communication problem:

1. **Technical**: how accurately can the symbols be transmitted?
2. **Semantic**: how precisely do the transmitted symbols convey the desired meaning?
3. **Effectiveness**: does the received meaning produce the intended effect?

Shannon solved the first almost completely. The other two are still open. There were attempts: Carnap and Bar-Hillel proposed a "semantic theory of information" in 1952, but it led to strange results, such as a contradiction containing the maximum possible information (because it rules out every state of the world).

I find this especially curious with language models. Language models are trained by minimizing a purely Shannonian quantity, bits of surprise per token, which by construction ignores meaning. And yet something that behaves like understanding seems to emerge from that optimization. Is it real meaning, or compression so good that it looks like it? It is the same question I explored in [Extended Cognition and Artificial Intelligence](/blog/cognicion-extendida-e-inteligencia-artificial), seen from the other side.

If you read [my post on Gödel](/blog/goedel-and-the-limits-of-proof), this will sound familiar: there is another way to measure information, **Kolmogorov complexity**, the length of the shortest program that generates a text. It is a beautiful definition, but it is not computable: no algorithm can calculate it in general. Gregory Chaitin used this idea to build his own version of the incompleteness theorem. Measuring information also runs into the limits Gödel found.

---

*If you want to go deeper, James Gleick's* The Information *tells this story, from African talking drums to genetics, with great care, and* A Mind at Play *by Jimmy Soni and Rob Goodman is a very enjoyable biography of Shannon, who besides founding the digital age built juggling machines and rode a unicycle through the halls of Bell Labs.*

## References

- Hartley, R. V. L. (1928). Transmission of Information. *Bell System Technical Journal*, 7(3), 535–563.
- Shannon, C. E. (1948). A Mathematical Theory of Communication. *Bell System Technical Journal*, 27(3), 379–423; 27(4), 623–656.
- Shannon, C. E., & Weaver, W. (1949). *The Mathematical Theory of Communication*. University of Illinois Press.
- Hamming, R. W. (1950). Error Detecting and Error Correcting Codes. *Bell System Technical Journal*, 29(2), 147–160.
- Shannon, C. E. (1951). Prediction and Entropy of Printed English. *Bell System Technical Journal*, 30(1), 50–64.
- Hamming, R. W. (1997). *The Art of Doing Science and Engineering: Learning to Learn*. Gordon and Breach.
- MacKay, D. J. C. (2003). *Information Theory, Inference, and Learning Algorithms*. Cambridge University Press.
- Cover, T. M., & Thomas, J. A. (2006). *Elements of Information Theory* (2nd ed.). Wiley.
- Gleick, J. (2011). *The Information: A History, a Theory, a Flood*. Pantheon.
- Soni, J., & Goodman, R. (2017). *A Mind at Play: How Claude Shannon Invented the Information Age*. Simon & Schuster.`
		},
		es: {
			title: 'Cómo se Mide la Información: Shannon, Entropía y Códigos de Corrección',
			excerpt:
				'Qué significa que un mensaje tenga "más información", por qué la compresión tiene un límite y cómo es posible comunicarse sin errores por un canal con ruido.',
			body: `## Un Fin de Semana Perdido

Es 1947 y Richard Hamming trabaja en los Laboratorios Bell. Como matemático junior, no tiene prioridad en las computadoras de relés del laboratorio: solo puede usarlas los fines de semana, cuando nadie las vigila. Deja sus programas en cola el viernes y se va a casa.

Esas máquinas tenían un mecanismo para detectar errores. Si un relé fallaba y un bit se volteaba, la máquina lo notaba... y abandonaba el trabajo, pasando al siguiente de la cola. Hamming volvía el lunes y encontraba que todo su fin de semana de cálculo se había ido a la basura.

Después de perder así más de un fin de semana, según contó él mismo años más tarde, se hizo la pregunta que cambiaría la ingeniería:

> "Maldita sea, si la máquina puede detectar un error, ¿por qué no puede localizar dónde está y corregirlo?"

Mientras tanto, en el mismo laboratorio, Claude Shannon estaba terminando un artículo que hacía una pregunta todavía más ambiciosa: ¿qué es, exactamente, la información, y cuánta se puede enviar por un canal que comete errores?

Este post es sobre las respuestas de los dos. Si viste mi [implementación de códigos de Hamming](/cool-stuff/hamming-code), esta es la teoría que hay detrás.

## ¿Qué es Información?

En el habla común, "información" significa algo así como "contenido con sentido". Shannon tomó una decisión radical: ignorar por completo el sentido. En la primera página de su artículo de 1948 lo dice sin rodeos:

> "Frecuentemente los mensajes tienen significado [...]. Estos aspectos semánticos de la comunicación son irrelevantes para el problema de ingeniería."

¿Qué queda si quitas el significado? Queda la **incertidumbre**. Un mensaje es informativo en la medida en que te dice algo que no podías predecir. Si ya sé lo que me vas a decir, escucharlo no me aporta nada.

La idea tenía antecedentes: en 1928, Ralph Hartley (también de Bell) propuso medir la información con el logaritmo del número de mensajes posibles. Shannon fue más lejos: no todos los mensajes son igual de probables, y eso importa.

## La Sorpresa se Mide en Bits

La información de un evento depende solo de su probabilidad. Cuanto menos probable, más sorpresa, más información:

$$
I(x) = -\\log_2 p(x)
$$

¿Por qué un logaritmo? Porque queremos que la información de dos eventos independientes se **sume**. Si lanzas dos monedas, las probabilidades se multiplican ($\\tfrac{1}{2} \\cdot \\tfrac{1}{2} = \\tfrac{1}{4}$), pero intuitivamente aprendiste "el doble". El logaritmo convierte productos en sumas: $-\\log_2 \\tfrac{1}{4} = 2 = 1 + 1$.

La unidad, en base 2, es el **bit**: la información que te da la respuesta a una pregunta de sí o no cuyas dos respuestas son igual de probables. (La palabra se la sugirió John Tukey, y Shannon le da el crédito en el artículo.)

| Evento | Probabilidad | Información |
|---|---|---|
| Que mañana salga el sol | ≈ 1 | ≈ 0 bits |
| Que una moneda salga cara | 1/2 | 1 bit |
| Sacar un 6 con un dado | 1/6 | ≈ 2.58 bits |
| Adivinar una carta de una baraja de 52 | 1/52 | ≈ 5.7 bits |
| Ganar una lotería de 1 en 14 millones | ≈ 7 × 10⁻⁸ | ≈ 23.7 bits |

Fíjate en lo que dice la tabla: ganar la lotería contiene unos 24 bits, lo mismo que acertar 24 lanzamientos de moneda seguidos. Así, comparar qué tan sorprendentes son dos cosas pasa a ser una cuenta.

## Entropía: la Sorpresa Promedio

La información de un evento aislado es útil, pero lo que de verdad interesa es la fuente: ¿cuánta información produce, en promedio, cada símbolo que emite? Eso es la **entropía**:

$$
H(X) = -\\sum_{x} p(x) \\log_2 p(x)
$$

Es simplemente la sorpresa de cada resultado, ponderada por lo seguido que ocurre. Algunos ejemplos:

- **Moneda justa** (50/50): H = 1 bit. La máxima incertidumbre posible para dos resultados.
- **Moneda trucada** (90/10): H ≈ 0.47 bits. Casi siempre sale cara, así que cada lanzamiento te dice poco.
- **Moneda con dos caras**: H = 0 bits. Sabes el resultado antes de lanzarla.
- **Dado justo de 8 caras**: H = 3 bits. Necesitas exactamente tres preguntas de sí o no para saber qué salió.

Esa última interpretación es la más útil: la entropía es **el número promedio de preguntas de sí o no que necesitas, en el mejor caso, para averiguar el resultado**.

El nombre tiene su propia anécdota, quizás apócrifa. Se cuenta que John von Neumann le recomendó a Shannon llamarla "entropía" por dos razones: la fórmula ya existía con ese nombre en la mecánica estadística, y además "nadie sabe realmente qué es la entropía, así que en un debate siempre tendrás ventaja".

## Por Qué se Puede Comprimir

Aquí aparece la primera gran consecuencia. Shannon demostró que la entropía es un **límite duro de compresión**: una fuente con entropía H se puede codificar, en promedio, con algo muy cercano a H bits por símbolo, y **nunca con menos** sin perder información.

Si lanzas la moneda trucada 1000 veces, anotar los resultados de forma ingenua cuesta 1000 bits. Pero como su entropía es 0.47, un buen compresor puede guardar esos mismos 1000 lanzamientos en unos 470 bits, y ningún compresor puede bajar de ahí en promedio, por mucho que mejore el hardware.

Por eso un \`.zip\` de un texto ocupa mucho menos que el original, y por eso comprimir un archivo ya comprimido (o datos aleatorios) no sirve de nada: la redundancia ya no está.

¿Cuánta redundancia tiene el lenguaje? En 1951 Shannon hizo un experimento precioso: les mostraba a personas un texto en inglés letra por letra y les pedía **adivinar la siguiente letra**. Contando cuántos intentos necesitaban, estimó que el inglés tiene entre 0.6 y 1.3 bits por letra. El máximo posible, con 26 letras más el espacio, sería log₂ 27 ≈ 4.75 bits. Es decir: la mayor parte de lo que escribimos es predecible.

Si "adivinar la siguiente letra" te suena familiar, es porque es exactamente lo que hace un modelo de lenguaje como ChatGPT o Claude, solo que con tokens en vez de letras. La función que se minimiza al entrenarlos, la **entropía cruzada**, sale directamente de la teoría de Shannon: cuántos bits de sorpresa le produce al modelo el texto real. Predecir bien y comprimir bien son, matemáticamente, la misma cosa.

## El Canal con Ruido

Ahora el segundo problema, el de Hamming. Supongamos un canal que voltea cada bit con probabilidad p: un cable con interferencia, una memoria con un relé defectuoso, una antena que recibe una señal débil desde Júpiter. Lo llamamos **canal binario simétrico**.

Con p = 0.1, uno de cada diez bits llega mal. ¿Cómo protegerse?

La idea obvia es **repetir**. Envía cada bit tres veces y, al recibir, decide por mayoría: \`000\` → 0, \`110\` → 1. Ahora un bit solo se pierde si se voltean dos de las tres copias:

- Sin código: error del **10%**, enviando 1 bit por bit.
- Repetición ×3: error del **2.8%**, enviando 3 bits por bit.
- Repetición ×5: error del **0.86%**, enviando 5 bits por bit.

El patrón parece claro: para que el error tienda a cero, la tasa de transmisión útil también tiene que tender a cero. Más seguridad, menos velocidad, y para una seguridad total habría que repetir infinitamente. Esa era la intuición de todos los ingenieros antes de 1948.

Shannon demostró que estaba equivocada.

## El Teorema que Nadie Esperaba

Todo canal con ruido tiene una **capacidad** C, un número que depende solo del canal. Para el canal binario simétrico:

$$
C = 1 - H(p)
$$

El **teorema de codificación de canal** dice:

1. Si transmites a una tasa **menor que C**, existen códigos que hacen la probabilidad de error **tan pequeña como quieras**.
2. Si transmites a una tasa **mayor que C**, es imposible: el error se queda lejos de cero, hagas lo que hagas.

Para p = 0.1, C = 1 − 0.47 ≈ 0.53. Esto significa que por un canal donde uno de cada diez bits llega roto, puedes mandar unos 53 bits útiles por cada 100 enviados **y recibirlos prácticamente sin errores**. Compáralo con la repetición ×3: aprovecha solo 33 de cada 100 y aun así falla el 2.8% de las veces.

O sea, lo que fija el ruido es un **límite de velocidad**: mientras transmitas por debajo de él, puedes bajar el error todo lo que quieras usando bloques más largos.

Lo curioso es cómo lo demostró. La demostración de Shannon no construye ningún código. Lo que muestra es que si eliges un código **al azar** con bloques muy largos, en promedio funciona bien, así que tiene que existir al menos uno bueno. Shannon probó que el código existe, pero no dijo cuál es.

Encontrar códigos prácticos que se acercaran al límite tomó casi medio siglo:

- **1960**: Robert Gallager inventa los códigos LDPC en su tesis doctoral. Eran demasiado costosos para las computadoras de la época y quedaron olvidados.
- **1993**: Berrou, Glavieux y Thitimajshima presentan los **turbo códigos**, que se acercan muchísimo al límite de Shannon. Muchos especialistas no lo creyeron hasta reproducir los resultados.
- **Años 90**: David MacKay y Radford Neal redescubren los códigos LDPC.
- **2009**: Erdal Arıkan publica los **códigos polares**, los primeros con una demostración de que alcanzan la capacidad y se pueden decodificar de forma eficiente.

Hoy tu teléfono usa LDPC para los datos de 5G y códigos polares para los canales de control. Entre el teorema y su uso masivo pasaron unos setenta años.

## La Solución de Hamming

Volvamos a 1947. Hamming no tenía el teorema de Shannon (el artículo salió un año después, y de hecho ya cita el código de Hamming como ejemplo), pero tenía un problema concreto: proteger bloques de 4 bits contra un error sin el costo de triplicarlos.

Su idea: agregar 3 bits de **paridad**, cada uno vigilando un subconjunto distinto de posiciones. Numera las 7 posiciones del 1 al 7 y pon los bits de paridad en las potencias de dos (1, 2 y 4):

\`\`\`
Posición:   1    2    3    4    5    6    7
Rol:        p1   p2   d1   p4   d2   d3   d4
\`\`\`

Cada bit de paridad cubre las posiciones cuyo número, escrito en binario, tiene un 1 en su lugar:

- **p1** cubre 1, 3, 5, 7 (en binario: \`001\`, \`011\`, \`101\`, \`111\`)
- **p2** cubre 2, 3, 6, 7 (\`010\`, \`011\`, \`110\`, \`111\`)
- **p4** cubre 4, 5, 6, 7 (\`100\`, \`101\`, \`110\`, \`111\`)

Cada paridad se elige para que su grupo tenga un número par de unos (es un XOR). Codifiquemos los datos \`1011\`:

\`\`\`
d1=1  d2=0  d3=1  d4=1
p1 = d1 ⊕ d2 ⊕ d4 = 1 ⊕ 0 ⊕ 1 = 0
p2 = d1 ⊕ d3 ⊕ d4 = 1 ⊕ 1 ⊕ 1 = 1
p4 = d2 ⊕ d3 ⊕ d4 = 0 ⊕ 1 ⊕ 1 = 0

Palabra enviada:   0 1 1 0 0 1 1
\`\`\`

Ahora el ruido voltea el bit 6:

\`\`\`
Palabra recibida:  0 1 1 0 0 0 1
\`\`\`

El receptor recalcula las tres paridades sobre lo que recibió:

\`\`\`
c1 = pos 1,3,5,7 = 0 ⊕ 1 ⊕ 0 ⊕ 1 = 0
c2 = pos 2,3,6,7 = 1 ⊕ 1 ⊕ 0 ⊕ 1 = 1
c4 = pos 4,5,6,7 = 0 ⊕ 0 ⊕ 0 ⊕ 1 = 1

Síndrome (c4 c2 c1) = 110₂ = 6
\`\`\`

El síndrome no solo dice que hay un error: **dice dónde está**, escrito en binario. Volteas el bit 6 y recuperas el mensaje original. Si el síndrome da 000, no hubo error. Para eso sirve poner las paridades en las potencias de dos: el síndrome sale directamente como la posición del error.

### Por Qué Funciona: la Geometría

Hay una forma más profunda de verlo. Con 7 bits hay 2⁷ = 128 palabras posibles, pero solo 16 son palabras de código válidas (una por cada combinación de 4 bits de datos). Hamming eligió esas 16 de modo que cualquier par difiera en **al menos 3 posiciones**, lo que hoy llamamos una *distancia de Hamming* mínima de 3.

Imagina cada palabra válida rodeada de una "burbuja" que contiene a ella misma y a sus 7 vecinas a distancia 1. Como las palabras válidas están a distancia 3 o más, las burbujas no se tocan: si llega una palabra con un error, cae dentro de exactamente una burbuja, y sabes a qué palabra pertenece.

Además, las cuentas cuadran justas: 16 burbujas × 8 palabras cada una = 128. Las burbujas **llenan el espacio exactamente**, sin huecos ni solapamientos. Por eso Hamming(7,4) se llama un **código perfecto**: no desperdicia ni una sola palabra.

¿Y cuánto ayuda? En un canal con p = 0.01, enviar 4 bits sin protección falla el 3.9% de las veces. Con Hamming(7,4), un bloque solo falla si hay dos errores o más: **0.2%**. Unas veinte veces mejor, pagando un 75% más de bits, muy lejos del ×3 de la repetición. Y aun así, la capacidad de ese canal es ≈ 0.92, mientras que Hamming transmite a 4/7 ≈ 0.57: queda espacio de sobra para códigos mejores, que es justo lo que promete el teorema de Shannon.

Si agregas un octavo bit con la paridad de todo el bloque, obtienes el Hamming extendido (8,4): corrige un error y además **detecta** dos. Esa variante, llamada SECDED, protege la memoria ECC de los servidores. Si quieres ver todo esto en código, mi [proyecto de códigos de Hamming](/cool-stuff/hamming-code) implementa la codificación, el cálculo del síndrome y la corrección paso a paso.

## Dónde Vive Todo Esto Hoy

Casi nunca lo vemos, pero la corrección de errores está en todas partes:

- **Memoria ECC**: los servidores protegen cada 64 bits de datos con 8 bits de control basados en Hamming extendido.
- **Códigos QR**: usan códigos Reed–Solomon; en el nivel de corrección más alto se pueden leer aunque falte cerca del 30% del código. Por eso funcionan con un logo en el centro.
- **CDs y DVDs**: un código Reed–Solomon entrelazado hace que un rayón de un par de milímetros no se note.
- **Sondas espaciales**: las Voyager, lanzadas en 1977, llevan décadas transmitiendo desde los confines del sistema solar con una señal increíblemente débil; los códigos convolucionales y Reed–Solomon la hacen legible.
- **5G, Wi-Fi, televisión satelital**: LDPC y códigos polares, a un paso del límite de Shannon.

## Lo que Shannon Dejó Fuera

Volvamos a la frase del principio: el significado es "irrelevante para el problema de ingeniería". Para la teoría de Shannon, una secuencia aleatoria de letras tiene **más** información que un poema, porque es menos predecible. Shannon lo hizo a propósito: al ignorar el sentido, la teoría funciona igual para voz, imágenes, ADN o paquetes TCP.

Warren Weaver, en la introducción al libro que publicó con Shannon en 1949, distinguía tres niveles del problema de la comunicación:

1. **Técnico**: ¿con qué precisión se pueden transmitir los símbolos?
2. **Semántico**: ¿con qué precisión transmiten los símbolos el significado deseado?
3. **De efectividad**: ¿el significado recibido produce el efecto buscado?

Shannon resolvió el primero casi por completo. Los otros dos siguen abiertos. Hubo intentos: Carnap y Bar-Hillel propusieron en 1952 una "teoría semántica de la información", pero llevaba a resultados extraños, como que una contradicción contiene la máxima información posible (porque descarta todos los estados del mundo).

Esto me parece especialmente curioso con los modelos de lenguaje. Los modelos de lenguaje se entrenan minimizando una magnitud puramente shannoniana, bits de sorpresa por token, que por construcción ignora el significado. Y sin embargo, de esa optimización parece surgir algo que se comporta como comprensión. ¿Es significado real, o una compresión tan buena que se le parece? Es la misma pregunta que exploraba en [Cognición Extendida e Inteligencia Artificial](/blog/cognicion-extendida-e-inteligencia-artificial), vista desde el otro lado.

Si leíste [mi post sobre Gödel](/blog/goedel-and-the-limits-of-proof), esto te va a sonar: existe otra forma de medir la información, la **complejidad de Kolmogorov**, que es la longitud del programa más corto capaz de generar un texto. Es una definición hermosa, pero no es computable: ningún algoritmo puede calcularla en general. Gregory Chaitin usó esa idea para construir su propia versión del teorema de incompletitud. Medir la información también choca con los límites que encontró Gödel.

---

*Si quieres profundizar,* La información *de James Gleick cuenta esta historia, desde los tambores parlantes africanos hasta la genética, con muchísimo cuidado, y* A Mind at Play *de Jimmy Soni y Rob Goodman es una biografía muy disfrutable de Shannon, que además de fundar la era digital construía máquinas que hacían malabares y recorría en monociclo los pasillos de Bell Labs.*

## Referencias

- Hartley, R. V. L. (1928). Transmission of Information. *Bell System Technical Journal*, 7(3), 535–563.
- Shannon, C. E. (1948). A Mathematical Theory of Communication. *Bell System Technical Journal*, 27(3), 379–423; 27(4), 623–656.
- Shannon, C. E., & Weaver, W. (1949). *The Mathematical Theory of Communication*. University of Illinois Press.
- Hamming, R. W. (1950). Error Detecting and Error Correcting Codes. *Bell System Technical Journal*, 29(2), 147–160.
- Shannon, C. E. (1951). Prediction and Entropy of Printed English. *Bell System Technical Journal*, 30(1), 50–64.
- Hamming, R. W. (1997). *The Art of Doing Science and Engineering: Learning to Learn*. Gordon and Breach.
- MacKay, D. J. C. (2003). *Information Theory, Inference, and Learning Algorithms*. Cambridge University Press.
- Cover, T. M., & Thomas, J. A. (2006). *Elements of Information Theory* (2.ª ed.). Wiley.
- Gleick, J. (2012). *La información: historia, teoría, inundación*. Crítica.
- Soni, J., & Goodman, R. (2017). *A Mind at Play: How Claude Shannon Invented the Information Age*. Simon & Schuster.`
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
