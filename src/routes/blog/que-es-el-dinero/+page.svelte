<script>
	import MarkdownRenderer from '$lib/components/MarkdownRenderer.svelte';
	import { language } from '$lib/i18n';

	const content = {
		en: {
			title: 'What Is Money? Stones, Cigarettes, and Shared Beliefs',
			excerpt:
				'A stone at the bottom of the sea that kept being used to pay, three people who cannot trade, and the mathematics of why something becomes money only because everyone expects others to accept it.',
			body: `## A Stone at the Bottom of the Sea

On Yap, an island in Micronesia, money was made of stone. The *rai* were limestone discs, some as tall as a person, quarried on the islands of Palau, hundreds of kilometres away, and carried by canoe across the open sea. The largest were so heavy that, when they changed hands, they were not moved. They stayed in the same place, and everyone simply knew they now belonged to someone else.

In 1910 the American anthropologist William Henry Furness published a book about the island and recorded a story the inhabitants told. A family was considered rich because of a huge stone that nobody had seen for generations. An ancestor had been bringing it from Palau when a storm forced the crew to cut it loose, and it sank. When they returned, the crew testified to its size and quality, and the islanders agreed that an accident at sea should not take away its value. The stone stayed at the bottom of the sea, and it kept being used in payments.

Furness also told what happened after Germany bought the Caroline Islands from Spain in 1899. The German administration wanted the islanders to repair the paths, and nobody paid attention. In the end, they sent an official to the districts that were not obeying, to mark a number of the most valuable stones with a black cross, as a sign that the government was claiming them. The paths were repaired at once, and the officials went back to erase the crosses. Without anyone touching a single stone, the inhabitants had felt poorer and then richer again.

Milton Friedman wrote about this story in 1991. What makes it interesting is that it does not seem as strange as it should. A stone at the bottom of the sea that keeps working as money looks a lot like a number in a bank's computer.

## The Problem of Barter

To understand what money is, it helps to imagine a world without it.

In 1875 the British economist William Stanley Jevons described the main difficulty of barter. For two people to exchange things directly, each must have what the other wants, and at the same time. He called it the **double coincidence of wants**, and noted that it rarely happens.

A small model shows how rare. Suppose there are $n$ different goods, that each person has one and wants another, and that the person you meet has any good at random. The probability that they have what you want is $\\tfrac{1}{n}$, and the probability that they also want what you have is another $\\tfrac{1}{n}$. For barter, you need both:

$$
P(\\text{barter}) = \\frac{1}{n} \\cdot \\frac{1}{n} = \\frac{1}{n^2}
$$

If there is a good that everyone accepts, you only need to find someone who has what you want, and pay them with that good: the probability is $\\tfrac{1}{n}$. On average you need $n^2$ meetings to barter and $n$ to buy:

| Goods in the economy | Meetings to barter | Meetings with money |
| --- | --- | --- |
| 10 | 100 | 10 |
| 100 | 10,000 | 100 |
| 1,000 | 1,000,000 | 1,000 |

In an economy with a thousand goods, barter is practically impossible. The obvious solution is to have a good that everyone accepts. The less obvious question is how a society agrees on which good it will be, if nobody decides it.

## Three People Who Cannot Trade

In 1989 the economists Nobuhiro Kiyotaki and Randall Wright published a model that answers exactly that question. Its simplest version has three types of people, and it can be told with three names.

Ana has coffee and wants bread. Beto has tea and wants coffee. Carla has bread and wants tea.

No pair can barter. Beto wants Ana's coffee, but Ana does not want Beto's tea. Carla wants Beto's tea, but Beto does not want Carla's bread. Ana wants Carla's bread, but Carla does not want Ana's coffee. Each pair has half a coincidence, never both halves.

The way out is for someone to accept something they do not want in order to use it later. If Ana accepts Beto's tea in exchange for her coffee, even though she does not drink tea, she can then give it to Carla in exchange for bread. Everyone ends up with what they wanted. In that small economy, tea has become money: a good that is accepted not to be consumed, but to be passed on.

What Kiyotaki and Wright showed is that which good plays that role depends on two things. One is physical: how costly it is to store each good. The other is not: what each person expects the others to accept. Ana accepts tea only if she believes Carla will accept it. If everyone expects coffee to be the accepted good, coffee will be. The same economy, with the same goods and the same people, can organise itself around different kinds of money depending on what each one expects of the others.

## Cigarettes in a Prison Camp

There is a real case that looks a lot like the model. Richard Radford was a British economist who spent part of the Second World War in German prisoner-of-war camps. In 1945 he published an article describing the economy that formed inside.

The prisoners received rations and Red Cross parcels with tinned milk, chocolate, jam, and cigarettes. Since not everyone wanted the same things, trading began right away. At first it was barter, but very soon one good took the role of money: the cigarette. Prices of everything else were set in cigarettes, even for those who did not smoke. They were small, durable, easy to count, and everyone knew others would accept them.

Radford also recorded what happens when the amount of money changes. When parcels arrived in abundance, prices measured in cigarettes went up. When supplies stopped and prisoners smoked their reserves, the cigarettes left were worth more and prices went down. A prison camp had invented money, inflation, and deflation on its own.

## Money That Is Worth Something Because It Is Worth Something

Cigarettes had a value of their own: whoever did not use one to pay could smoke it. A coin of the Peruvian sol, or a banknote, has no use other than paying. Why does anyone accept it?

In a 1991 paper, Kiyotaki and Wright extended their model to this kind of money, called **fiat money**: money that is worth nothing in itself. The result is that two equilibria exist. In one, everyone accepts the money because they expect others to accept it, and that expectation is confirmed every time someone pays. In the other, nobody accepts it because they expect nobody to accept it, and that expectation is also confirmed. Both worlds are consistent. Mathematics does not say which of the two we live in; what decides is what people believe.

This sounds fragile, and sometimes it is. Peru experienced it at the end of the 1980s. The inti, which had replaced the sol in 1985, lost value so fast that inflation exceeded 7,000% in 1990. The origin was the printing of money to cover the state deficit, but when people expect money to be worth less tomorrow, they get rid of it today, and that speeds up the fall. In July 1991 the inti was replaced by the nuevo sol, at a rate of one million intis per sol. A new currency is, among other things, an attempt to start the shared belief over from zero.

## What Kind of Thing Is Money?

In 1995 the philosopher John Searle proposed a formula to describe objects like money: "X counts as Y in context C". A piece of paper with certain marks (X) counts as a ten-sol note (Y) in Peru (C). The paper is a physical fact. That it counts as money is a fact that exists only because a community collectively accepts it.

Searle added a distinction that helps here. Money is **ontologically subjective**: it exists only because of the attitudes of people; without people, there would be paper but no money. But it is **epistemically objective**: that this note is worth ten soles is not anyone's opinion. You can be wrong about it, and the shop will correct you.

Friedman's story about Yap fits this well. In the same text, Friedman recounted an episode from the 1930s. The Bank of France asked the Federal Reserve Bank of New York to convert its dollars into gold. The gold did not leave the basement in New York: the employees simply marked it as French property. Even so, the press reported a loss of gold for the United States. A label in a basement had the same effect as a black cross painted on a stone.

Money, then, is not exactly an illusion. It is a real thing whose existence depends on the fact that many people expect the same thing at the same time. It works while that expectation holds, and it stops working, as Peru saw, when it breaks.

## References

- Friedman, M. (1991). *The Island of Stone Money*. Working Papers in Economics, Hoover Institution, Stanford University.
- Furness, W. H. (1910). *The Island of Stone Money: Uap of the Carolines*. J. B. Lippincott.
- Jevons, W. S. (1875). *Money and the Mechanism of Exchange*.
- Kiyotaki, N., & Wright, R. (1989). On Money as a Medium of Exchange. *Journal of Political Economy*, 97(4), 927–954.
- Kiyotaki, N., & Wright, R. (1991). A Contribution to the Pure Theory of Money. *Journal of Economic Theory*, 53(2), 215–235.
- Radford, R. A. (1945). The Economic Organisation of a P.O.W. Camp. *Economica*, 12(48), 189–201.
- Searle, J. R. (1995). *The Construction of Social Reality*. Free Press.`
		},
		es: {
			title: '¿Qué Es el Dinero? Piedras, Cigarrillos y Creencias Compartidas',
			excerpt:
				'Una piedra en el fondo del mar que se siguió usando para pagar, tres personas que no pueden comerciar, y las matemáticas de por qué algo se vuelve dinero solo porque todos esperan que los demás lo acepten.',
			body: `## Una Piedra en el Fondo del Mar

En Yap, una isla de Micronesia, el dinero era de piedra. Los *rai* eran discos de piedra caliza, algunos tan altos como una persona, que se tallaban en las islas de Palaos, a cientos de kilómetros, y se traían en canoa por mar abierto. Los más grandes pesaban tanto que, cuando cambiaban de dueño, no se movían. Se quedaban en el mismo lugar, y todos simplemente sabían que ahora pertenecían a otra persona.

En 1910 el antropólogo estadounidense William Henry Furness publicó un libro sobre la isla y recogió una historia que contaban sus habitantes. Una familia era considerada rica por una piedra enorme que nadie había visto en generaciones. Un antepasado la traía desde Palaos cuando una tormenta obligó a la tripulación a soltarla, y se hundió. Al volver, los tripulantes dieron testimonio de su tamaño y su calidad, y los isleños acordaron que un accidente en el mar no debía quitarle su valor. La piedra se quedó en el fondo del mar, y se siguió usando en pagos.

Furness contó también lo que pasó después de que Alemania le comprara las islas Carolinas a España en 1899. La administración alemana quería que los isleños repararan los caminos, y nadie le hacía caso. Al final, mandó a un funcionario a los distritos que no obedecían, a marcar con una cruz de pintura negra varias de las piedras más valiosas, como señal de que el gobierno las reclamaba. Los caminos se repararon de inmediato, y los funcionarios volvieron a borrar las cruces. Sin que nadie tocara una sola piedra, los habitantes se habían sentido más pobres y luego otra vez más ricos.

Milton Friedman escribió sobre esta historia en 1991. Lo interesante es que no parece tan extraña como debería. Una piedra en el fondo del mar que sigue funcionando como dinero se parece mucho a un número en la computadora de un banco.

## El Problema del Trueque

Para entender qué es el dinero, ayuda imaginar un mundo sin él.

En 1875 el economista británico William Stanley Jevons describió la principal dificultad del trueque. Para que dos personas intercambien directamente, cada una tiene que tener lo que la otra quiere, y al mismo tiempo. Lo llamó la **doble coincidencia de deseos**, y señaló que rara vez ocurre.

Un modelo pequeño muestra qué tan rara es. Supongamos que hay $n$ bienes distintos, que cada persona tiene uno y quiere otro, y que la persona con la que te encuentras tiene cualquier bien al azar. La probabilidad de que tenga lo que tú quieres es $\\tfrac{1}{n}$, y la de que además quiera lo que tú tienes es otro $\\tfrac{1}{n}$. Para el trueque hacen falta las dos:

$$
P(\\text{trueque}) = \\frac{1}{n} \\cdot \\frac{1}{n} = \\frac{1}{n^2}
$$

Si existe un bien que todos aceptan, basta con encontrar a alguien que tenga lo que quieres y pagarle con ese bien: la probabilidad es $\\tfrac{1}{n}$. En promedio se necesitan $n^2$ encuentros para hacer un trueque y $n$ para comprar:

| Bienes en la economía | Encuentros para un trueque | Encuentros con dinero |
| --- | --- | --- |
| 10 | 100 | 10 |
| 100 | 10.000 | 100 |
| 1.000 | 1.000.000 | 1.000 |

En una economía con mil bienes, el trueque es prácticamente imposible. La solución obvia es tener un bien que todos acepten. La pregunta menos obvia es cómo se pone de acuerdo una sociedad sobre cuál será ese bien, si nadie lo decide.

## Tres Personas que No Pueden Comerciar

En 1989 los economistas Nobuhiro Kiyotaki y Randall Wright publicaron un modelo que responde justamente esa pregunta. Su versión más simple tiene tres tipos de personas, y se puede contar con tres nombres.

Ana tiene café y quiere pan. Beto tiene té y quiere café. Carla tiene pan y quiere té.

Ninguna pareja puede hacer un trueque. Beto quiere el café de Ana, pero Ana no quiere el té de Beto. Carla quiere el té de Beto, pero Beto no quiere el pan de Carla. Ana quiere el pan de Carla, pero Carla no quiere el café de Ana. Cada pareja tiene media coincidencia, nunca las dos mitades.

La salida es que alguien acepte algo que no quiere para usarlo después. Si Ana acepta el té de Beto a cambio de su café, aunque ella no tome té, luego puede dárselo a Carla a cambio de pan. Todos terminan con lo que querían. En esa pequeña economía, el té se ha convertido en dinero: un bien que se acepta no para consumirlo, sino para pasarlo.

Lo que mostraron Kiyotaki y Wright es que qué bien cumple ese papel depende de dos cosas. Una es física: cuánto cuesta guardar cada bien. La otra no: qué espera cada persona que acepten los demás. Ana acepta el té solo si cree que Carla lo aceptará. Si todos esperan que el bien aceptado sea el café, el café lo será. La misma economía, con los mismos bienes y las mismas personas, puede organizarse alrededor de dineros distintos según lo que cada uno espera de los demás.

## Cigarrillos en un Campo de Prisioneros

Hay un caso real que se parece mucho al modelo. Richard Radford fue un economista británico que pasó parte de la Segunda Guerra Mundial en campos alemanes de prisioneros de guerra. En 1945 publicó un artículo en el que describía la economía que se formó adentro.

Los prisioneros recibían raciones y paquetes de la Cruz Roja con leche en lata, chocolate, mermelada y cigarrillos. Como no todos querían lo mismo, el intercambio empezó de inmediato. Al principio era trueque, pero muy pronto un bien tomó el papel de dinero: el cigarrillo. Los precios de todo lo demás se fijaban en cigarrillos, incluso para quienes no fumaban. Eran pequeños, duraderos, fáciles de contar, y todos sabían que los demás los aceptarían.

Radford registró también lo que pasa cuando cambia la cantidad de dinero. Cuando llegaban paquetes en abundancia, los precios medidos en cigarrillos subían. Cuando los suministros se cortaban y los prisioneros fumaban sus reservas, los cigarrillos que quedaban valían más y los precios bajaban. Un campo de prisioneros había inventado por su cuenta el dinero, la inflación y la deflación.

## Dinero que Vale Porque Vale

Los cigarrillos tenían un valor propio: quien no los usaba para pagar podía fumarlos. Una moneda de un sol, o un billete, no tiene más uso que pagar. ¿Por qué alguien la acepta?

En un trabajo de 1991, Kiyotaki y Wright extendieron su modelo a este tipo de dinero, llamado **dinero fiduciario**: dinero que no vale nada por sí mismo. El resultado es que existen dos equilibrios. En uno, todos aceptan el dinero porque esperan que los demás lo acepten, y esa expectativa se confirma cada vez que alguien paga. En el otro, nadie lo acepta porque espera que nadie lo acepte, y esa expectativa también se confirma. Los dos mundos son coherentes. Las matemáticas no dicen en cuál de los dos vivimos; lo que decide es lo que la gente cree.

Esto suena frágil, y a veces lo es. El Perú lo vivió a fines de los años ochenta. El inti, que había reemplazado al sol en 1985, perdió valor tan rápido que la inflación superó el 7.000% en 1990. El origen fue la emisión de dinero para cubrir el déficit del Estado, pero cuando la gente espera que el dinero valga menos mañana, se deshace de él hoy, y eso acelera la caída. En julio de 1991 el inti fue reemplazado por el nuevo sol, a razón de un millón de intis por sol. Una moneda nueva es, entre otras cosas, un intento de empezar de cero la creencia compartida.

## ¿Qué Clase de Cosa Es el Dinero?

En 1995 el filósofo John Searle propuso una fórmula para describir objetos como el dinero: "X cuenta como Y en el contexto C". Un papel con ciertas marcas (X) cuenta como un billete de diez soles (Y) en el Perú (C). El papel es un hecho físico. Que cuente como dinero es un hecho que existe solo porque una comunidad lo acepta colectivamente.

Searle añadió una distinción que sirve aquí. El dinero es **ontológicamente subjetivo**: existe solo por las actitudes de las personas; sin personas, habría papel pero no dinero. Pero es **epistémicamente objetivo**: que este billete vale diez soles no es la opinión de nadie. Uno puede equivocarse al respecto, y en la tienda te van a corregir.

La historia de Friedman sobre Yap encaja bien con esto. En el mismo texto, Friedman contó un episodio de los años treinta. El Banco de Francia le pidió a la Reserva Federal de Nueva York convertir sus dólares en oro. El oro no salió del sótano de Nueva York: los empleados simplemente lo marcaron como propiedad francesa. Aun así, la prensa informó de una pérdida de oro para Estados Unidos. Una etiqueta en un sótano tuvo el mismo efecto que una cruz negra pintada sobre una piedra.

El dinero, entonces, no es exactamente una ilusión. Es una cosa real cuya existencia depende de que muchas personas esperen lo mismo al mismo tiempo. Funciona mientras esa expectativa se sostiene, y deja de funcionar, como vio el Perú, cuando se rompe.

## Referencias

- Friedman, M. (1991). *The Island of Stone Money*. Working Papers in Economics, Hoover Institution, Stanford University.
- Furness, W. H. (1910). *The Island of Stone Money: Uap of the Carolines*. J. B. Lippincott.
- Jevons, W. S. (1875). *Money and the Mechanism of Exchange*.
- Kiyotaki, N., & Wright, R. (1989). On Money as a Medium of Exchange. *Journal of Political Economy*, 97(4), 927–954.
- Kiyotaki, N., & Wright, R. (1991). A Contribution to the Pure Theory of Money. *Journal of Economic Theory*, 53(2), 215–235.
- Radford, R. A. (1945). The Economic Organisation of a P.O.W. Camp. *Economica*, 12(48), 189–201.
- Searle, J. R. (1995). *The Construction of Social Reality*. Free Press.`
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
