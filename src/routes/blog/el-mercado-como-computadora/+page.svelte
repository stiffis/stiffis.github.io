<script>
	import MarkdownRenderer from '$lib/components/MarkdownRenderer.svelte';
	import { language } from '$lib/i18n';

	const content = {
		en: {
			title: 'The Market as a Computer: Kantorovich, Hayek, and Shadow Prices',
			excerpt:
				'A Soviet mathematician tried to plan production and found prices hidden in the equations. What linear programming says about what a price is, and where the knowledge it carries lives.',
			body: `## A Plywood Problem

In 1938 a laboratory of the Leningrad plywood trust consulted a young mathematician, Leonid Kantorovich. The trust had several machines and several kinds of wood, and each machine worked each kind of wood at a different speed. The question was how to divide the work to get as much plywood as possible.

Kantorovich noticed that the problem was a case of something much more general: maximising a linear function subject to many linear constraints. Problems with that shape show up everywhere, from deciding which crops to plant to planning how to ship goods between cities. In 1939 he published a booklet, *Mathematical Methods of Organizing and Planning Production*, with a method to solve them. He had invented what we now call **linear programming**.

The West did not hear about it for almost twenty years. In 1947 George Dantzig, in the United States, independently developed the simplex method, which is still one of the most used algorithms in the world. In 1975 Kantorovich shared the Nobel Prize in Economics with Tjalling Koopmans for their contributions to the theory of optimal allocation of resources.

There was one detail in Kantorovich's method that turned out to be more interesting than the method itself. To solve a problem, it needed some auxiliary numbers, one for each limited resource, which he called "resolving multipliers". Those numbers behaved exactly like prices. A mathematician working for a planned economy, with no markets, had found that the mathematics of planning produced prices on its own.

## A Workshop with Limited Resources

To see where those prices come from, it helps to solve a small problem.

A workshop makes tables and chairs. Each table earns 40 and each chair 25. A table needs 2 boards of wood, 1 hour of work and 1 litre of varnish; a chair needs 1 board, 1 hour and half a litre of varnish. This week there are 100 boards, 80 hours and 90 litres. If $x$ is the number of tables and $y$ the number of chairs, the problem is:

$$
\\begin{aligned}
\\max\\ & 40x + 25y \\\\
\\text{subject to}\\ & 2x + y \\le 100 \\quad \\text{(boards)} \\\\
& x + y \\le 80 \\quad \\text{(hours)} \\\\
& x + 0.5\\,y \\le 90 \\quad \\text{(varnish)} \\\\
& x,\\ y \\ge 0
\\end{aligned}
$$

*You don't need to read the figure to follow the post; it shows the same thing as the text.*

<figure class="fig"><svg viewBox="0 0 400 266" role="img" aria-label="The workshop's feasible region and optimal production" xmlns="http://www.w3.org/2000/svg"><title>The workshop's feasible region and optimal production</title><desc>Combinations of tables and chairs the workshop can make with 100 boards and 80 hours. The best is 20 tables and 60 chairs, at the corner where the two limits meet, with a profit of 2300.</desc><line x1="56" y1="226" x2="336" y2="226" class="fig-axis"/><line x1="56" y1="34" x2="56" y2="226" class="fig-axis"/><text x="126.0" y="241.0" class="fig-muted" text-anchor="middle">20</text><text x="196.0" y="241.0" class="fig-muted" text-anchor="middle">40</text><text x="266.0" y="241.0" class="fig-muted" text-anchor="middle">60</text><text x="336.0" y="241.0" class="fig-muted" text-anchor="middle">80</text><line x1="56" y1="187.6" x2="336" y2="187.6" class="fig-grid"/><text x="50.0" y="191.6" class="fig-muted" text-anchor="end">20</text><line x1="56" y1="149.2" x2="336" y2="149.2" class="fig-grid"/><text x="50.0" y="153.2" class="fig-muted" text-anchor="end">40</text><line x1="56" y1="110.8" x2="336" y2="110.8" class="fig-grid"/><text x="50.0" y="114.8" class="fig-muted" text-anchor="end">60</text><line x1="56" y1="72.4" x2="336" y2="72.4" class="fig-grid"/><text x="50.0" y="76.4" class="fig-muted" text-anchor="end">80</text><line x1="56" y1="34.0" x2="336" y2="34.0" class="fig-grid"/><text x="50.0" y="38.0" class="fig-muted" text-anchor="end">100</text><text x="196.0" y="260.0" class="fig-muted" text-anchor="middle">tables</text><text x="56.0" y="16.0" class="fig-muted" text-anchor="middle">chairs</text><polygon points="56.0,226.0 231.0,226.0 126.0,110.8 56.0,72.4" class="fig-region"/><line x1="56.0" y1="34.0" x2="231.0" y2="226.0" class="fig-bound"/><line x1="56.0" y1="72.4" x2="336.0" y2="226.0" class="fig-bound"/><line x1="257.2" y1="226.0" x2="56.0" y2="49.4" class="fig-line fig-hc"/><text x="66.5" y="32.0" class="fig-muted" text-anchor="start">wood limit</text><text x="255.5" y="178.0" class="fig-muted" text-anchor="start">hours limit</text><text x="70.0" y="214.5" class="fig-text" text-anchor="start">can be made</text><circle cx="126.0" cy="110.8" r="5.5" class="fig-global"/><text x="136.0" y="102.8" class="fig-text" text-anchor="start">20 tables, 60 chairs</text></svg><figcaption>Figure 1. The combinations of tables and chairs the workshop can make (shaded area). The best one is at the corner where the wood limit and the hours limit meet: 20 tables and 60 chairs. The dashed line joins the combinations that would give a profit of 2300.</figcaption></figure>

Each constraint is a straight line, and the combinations that respect all of them form a polygon: the shaded area in Figure 1. The varnish line does not appear because it lies outside the chart; with this much wood and time, varnish never runs out.

The best production is always at a corner of the polygon. Here it is 20 tables and 60 chairs, where the wood limit and the hours limit meet, with a profit of $\\textstyle 40 \\cdot 20 + 25 \\cdot 60 = 2300$. The dashed line joins every combination that would earn exactly 2300; all of them except the corner fall outside what the workshop can make. Dantzig's simplex method does exactly this, at a much larger scale: it walks from corner to corner of a polygon with thousands of sides, always uphill, until it can no longer improve.

## The Prices That Appear on Their Own

Now a different question. How much would the workshop gain if it had one more board?

With 101 boards, the best plan changes to 21 tables and 59 chairs, and the profit rises from 2300 to 2315. One extra board is worth 15. With one extra hour, the best plan is 19 tables and 62 chairs, and the profit rises to 2310: one hour is worth 10. And one more litre of varnish is worth 0, because 40 litres are already left over.

Those three numbers (15, 10 and 0) are called **shadow prices**. Nobody set them. They come out of the problem: they measure how scarce each resource is, given everything else.

They can also be computed directly, without trying extra units one by one. Imagine someone wants to buy all of the workshop's resources and asks what minimum price per board ($p_m$), per hour ($p_h$) and per litre of varnish ($p_b$) the workshop should accept. Selling the resources only makes sense if, for every product, the resources it uses are worth at least the profit it would give. That leads to a second problem, called the **dual**:

$$
\\begin{aligned}
\\min\\ & 100\\,p_m + 80\\,p_h + 90\\,p_b \\\\
\\text{subject to}\\ & 2p_m + p_h + p_b \\ge 40 \\quad \\text{(table)} \\\\
& p_m + p_h + 0.5\\,p_b \\ge 25 \\quad \\text{(chair)} \\\\
& p_m,\\ p_h,\\ p_b \\ge 0
\\end{aligned}
$$

Its solution is $p_m = 15$, $p_h = 10$, $p_b = 0$: the same shadow prices. And the total value of the resources at those prices, $\\textstyle 100 \\cdot 15 + 80 \\cdot 10 = 2300$, is exactly the maximum profit. This is not a coincidence of the example: the **duality theorem** of linear programming guarantees that both problems always reach the same value.

Two more details complete the picture. A resource that is left over has a price of zero, as happens with varnish. And every product that is actually made uses resources worth exactly its profit: a table uses $\\textstyle 2 \\cdot 15 + 10 = 40$ and a chair $\\textstyle 15 + 10 = 25$. With these prices, the workshop has no reason to change anything.

## Whose Price Is the Price of a Board?

The price of 15 does not belong to the board. Nothing in the wood says "15".

Suppose the workshop had 200 boards instead of 100. Wood would stop being a limit, the best plan would become 80 tables, and the shadow price of a board would drop to 0. Meanwhile, an hour of work would rise to 40, because now that is what is missing. The same board, with the same physical properties, is worth 15 in one workshop and 0 in another.

Philosophy distinguishes between intrinsic properties, which a thing has by itself, like its mass, and relational properties, which depend on other things, like being to the left of something. A shadow price is relational in an extreme way: it depends on every resource, every product and every possible use at once. It is a property of the whole system that shows up attached to a single object.

That is what makes the next question interesting. If prices summarise the whole system, someone could try to calculate them for an entire economy.

## The Calculation Debate

In 1920 the Austrian economist Ludwig von Mises argued that a socialist economy could not calculate rationally. Without private ownership of the means of production, there are no markets for them; without markets, there are no prices; and without prices, there is no way of knowing whether using steel to build a bridge is better than using it to build a factory.

In 1936 and 1937 the Polish economist Oskar Lange answered that a central planner could imitate the market: announce prices, see what is left over and what is missing, and adjust them by trial and error until everything balances. Years later, in an essay published in 1967, he went further. If he had to rewrite his answer, he said, it would be much simpler: put the equations on an electronic computer and you would get the solution in less than a second.

The strongest objection came from Friedrich Hayek in 1945, in an article called "The Use of Knowledge in Society". Hayek moved the problem. The difficulty was not solving the equations, but that the data for those equations are not available to anyone. The knowledge an economy needs exists only, in his words, as "dispersed bits of incomplete and frequently contradictory knowledge" in the heads of millions of people: what a machine in a particular workshop can really do, which supplier is late, what a customer wants this week.

His example was tin. Suppose a new use for tin appears somewhere in the world, or a mine closes. Users of tin do not need to know which of the two happened. They only need to see that the price went up, and with that each one saves tin in the way that best suits their own situation. Hayek called it a "marvel": without anyone giving an order, and with only a few people knowing the cause, thousands of people adjust in the right direction. For him, the price system works like a communication network that carries just the information each person needs, compressed into a single number.

## Can a Computer Be the Market?

Part of Lange's bet came true. Today, problems with millions of variables are solved routinely, and since Leonid Khachiyan's work in 1979 we know that linear programming can be solved in polynomial time, which in complexity theory counts as efficient.

Hayek's objection, though, does not depend on the speed of computers. Someone still has to write down the coefficients: how many boards a table needs, how many hours are available. In a real economy those numbers change every day, are scattered across millions of places, and many cannot even be put into words. In addition, whoever reports them has reasons to exaggerate or hide them, because the plan they receive depends on what they report.

Optimisation itself ended up offering a way to look at this. In 1960 Dantzig and Philip Wolfe published a method for problems too large to solve in one piece. The large problem is split into many small ones, one per part, and a coordinating problem sends prices to each part. Each part solves its own problem with those prices, without knowing the others, and replies with what it would do. The coordinator adjusts the prices and repeats. No one ever needs to see the complete problem.

This is a mathematical method, not a description of a real economy, but it shows the idea Kantorovich and Hayek reached from opposite sides. Kantorovich was looking for a plan and found prices. Hayek defended prices and described them as a communication system. In both cases, a price is the answer to a question that involves the whole system, compressed into a single number that each part can use without knowing the rest.

## References

- Dantzig, G. B., & Wolfe, P. (1960). Decomposition Principle for Linear Programs. *Operations Research*, 8(1), 101–111.
- Hayek, F. A. (1945). The Use of Knowledge in Society. *American Economic Review*, 35(4), 519–530.
- Kantorovich, L. V. (1960). Mathematical Methods of Organizing and Planning Production. *Management Science*, 6(4), 366–422. (Original in Russian, 1939.)
- Khachiyan, L. G. (1979). A Polynomial Algorithm in Linear Programming. *Soviet Mathematics Doklady*, 20, 191–194.
- Lange, O. (1936–1937). On the Economic Theory of Socialism. *Review of Economic Studies*, 4(1), 53–71, and 4(2), 123–142.
- Lange, O. (1967). The Computer and the Market. In C. H. Feinstein (Ed.), *Socialism, Capitalism and Economic Growth*. Cambridge University Press.
- Mises, L. von (1920). Die Wirtschaftsrechnung im sozialistischen Gemeinwesen. *Archiv für Sozialwissenschaft und Sozialpolitik*, 47, 86–121.`
		},
		es: {
			title: 'El Mercado como Computadora: Kantorovich, Hayek y los Precios Sombra',
			excerpt:
				'Un matemático soviético intentó planificar la producción y encontró precios escondidos en las ecuaciones. Lo que la programación lineal dice sobre qué es un precio y dónde vive el conocimiento que lleva.',
			body: `## Un Problema de Madera Contrachapada

En 1938, un laboratorio del trust de madera contrachapada de Leningrado consultó a un matemático joven, Leonid Kantorovich. El trust tenía varias máquinas y varios tipos de madera, y cada máquina trabajaba cada tipo de madera a una velocidad distinta. La pregunta era cómo repartir el trabajo para obtener la mayor cantidad posible de madera contrachapada.

Kantorovich notó que el problema era un caso de algo mucho más general: maximizar una función lineal sujeta a muchas restricciones lineales. Los problemas con esa forma aparecen en todas partes, desde decidir qué cultivos sembrar hasta planificar cómo transportar mercancías entre ciudades. En 1939 publicó un folleto, *Métodos matemáticos de organización y planificación de la producción*, con un método para resolverlos. Había inventado lo que hoy llamamos **programación lineal**.

Occidente no se enteró durante casi veinte años. En 1947 George Dantzig, en Estados Unidos, desarrolló por su cuenta el método símplex, que sigue siendo uno de los algoritmos más usados del mundo. En 1975 Kantorovich compartió el Nobel de Economía con Tjalling Koopmans por sus contribuciones a la teoría de la asignación óptima de recursos.

El método de Kantorovich tenía un detalle que terminó siendo más interesante que el método mismo. Para resolver un problema necesitaba unos números auxiliares, uno por cada recurso limitado, que él llamó "multiplicadores resolutivos". Esos números se comportaban exactamente como precios. Un matemático que trabajaba para una economía planificada, sin mercados, había encontrado que las matemáticas de la planificación producían precios por su cuenta.

## Un Taller con Recursos Limitados

Para ver de dónde salen esos precios, conviene resolver un problema pequeño.

Un taller fabrica mesas y sillas. Cada mesa deja una ganancia de 40 y cada silla de 25. Una mesa necesita 2 tablas de madera, 1 hora de trabajo y 1 litro de barniz; una silla, 1 tabla, 1 hora y medio litro de barniz. Esta semana hay 100 tablas, 80 horas y 90 litros. Si $x$ es el número de mesas e $y$ el de sillas, el problema es:

$$
\\begin{aligned}
\\max\\ & 40x + 25y \\\\
\\text{sujeto a}\\ & 2x + y \\le 100 \\quad \\text{(tablas)} \\\\
& x + y \\le 80 \\quad \\text{(horas)} \\\\
& x + 0{,}5\\,y \\le 90 \\quad \\text{(barniz)} \\\\
& x,\\ y \\ge 0
\\end{aligned}
$$

*No hace falta leer la figura para seguir el post; muestra lo mismo que el texto.*

<figure class="fig"><svg viewBox="0 0 400 266" role="img" aria-label="Región factible del taller y producción óptima" xmlns="http://www.w3.org/2000/svg"><title>Región factible del taller y producción óptima</title><desc>Combinaciones de mesas y sillas que el taller puede fabricar con 100 tablas y 80 horas. La mejor es 20 mesas y 60 sillas, en la esquina donde se cruzan los dos límites, con una ganancia de 2300.</desc><line x1="56" y1="226" x2="336" y2="226" class="fig-axis"/><line x1="56" y1="34" x2="56" y2="226" class="fig-axis"/><text x="126.0" y="241.0" class="fig-muted" text-anchor="middle">20</text><text x="196.0" y="241.0" class="fig-muted" text-anchor="middle">40</text><text x="266.0" y="241.0" class="fig-muted" text-anchor="middle">60</text><text x="336.0" y="241.0" class="fig-muted" text-anchor="middle">80</text><line x1="56" y1="187.6" x2="336" y2="187.6" class="fig-grid"/><text x="50.0" y="191.6" class="fig-muted" text-anchor="end">20</text><line x1="56" y1="149.2" x2="336" y2="149.2" class="fig-grid"/><text x="50.0" y="153.2" class="fig-muted" text-anchor="end">40</text><line x1="56" y1="110.8" x2="336" y2="110.8" class="fig-grid"/><text x="50.0" y="114.8" class="fig-muted" text-anchor="end">60</text><line x1="56" y1="72.4" x2="336" y2="72.4" class="fig-grid"/><text x="50.0" y="76.4" class="fig-muted" text-anchor="end">80</text><line x1="56" y1="34.0" x2="336" y2="34.0" class="fig-grid"/><text x="50.0" y="38.0" class="fig-muted" text-anchor="end">100</text><text x="196.0" y="260.0" class="fig-muted" text-anchor="middle">mesas</text><text x="56.0" y="16.0" class="fig-muted" text-anchor="middle">sillas</text><polygon points="56.0,226.0 231.0,226.0 126.0,110.8 56.0,72.4" class="fig-region"/><line x1="56.0" y1="34.0" x2="231.0" y2="226.0" class="fig-bound"/><line x1="56.0" y1="72.4" x2="336.0" y2="226.0" class="fig-bound"/><line x1="257.2" y1="226.0" x2="56.0" y2="49.4" class="fig-line fig-hc"/><text x="66.5" y="32.0" class="fig-muted" text-anchor="start">límite de madera</text><text x="255.5" y="178.0" class="fig-muted" text-anchor="start">límite de horas</text><text x="70.0" y="214.5" class="fig-text" text-anchor="start">se puede fabricar</text><circle cx="126.0" cy="110.8" r="5.5" class="fig-global"/><text x="136.0" y="102.8" class="fig-text" text-anchor="start">20 mesas, 60 sillas</text></svg><figcaption>Figura 1. Las combinaciones de mesas y sillas que el taller puede fabricar (zona sombreada). La mejor está en la esquina donde se cruzan el límite de madera y el de horas: 20 mesas y 60 sillas. La línea punteada une las combinaciones que darían una ganancia de 2300.</figcaption></figure>

Cada restricción es una línea recta, y las combinaciones que las respetan todas forman un polígono: la zona sombreada de la Figura 1. La línea del barniz no aparece porque queda fuera del gráfico; con esta cantidad de madera y de tiempo, el barniz nunca se acaba.

La mejor producción está siempre en una esquina del polígono. Aquí es de 20 mesas y 60 sillas, donde se cruzan el límite de madera y el de horas, con una ganancia de $\\textstyle 40 \\cdot 20 + 25 \\cdot 60 = 2300$. La línea punteada une todas las combinaciones que darían exactamente 2300; todas, menos la esquina, quedan fuera de lo que el taller puede fabricar. El método símplex de Dantzig hace exactamente esto, a una escala mucho mayor: recorre las esquinas de un polígono de miles de lados, siempre cuesta arriba, hasta que ya no puede mejorar.

## Los Precios que Aparecen Solos

Ahora, otra pregunta. ¿Cuánto ganaría el taller si tuviera una tabla más?

Con 101 tablas, el mejor plan cambia a 21 mesas y 59 sillas, y la ganancia sube de 2300 a 2315. Una tabla extra vale 15. Con una hora extra, el mejor plan es de 19 mesas y 62 sillas, y la ganancia sube a 2310: una hora vale 10. Y un litro más de barniz vale 0, porque ya sobran 40 litros.

Esos tres números (15, 10 y 0) se llaman **precios sombra**. Nadie los fijó. Salen del problema: miden qué tan escaso es cada recurso, dado todo lo demás.

También se pueden calcular directamente, sin probar unidades extra una por una. Imagina que alguien quiere comprar todos los recursos del taller y pregunta qué precio mínimo por tabla ($p_m$), por hora ($p_h$) y por litro de barniz ($p_b$) debería aceptar el taller. Vender los recursos solo tiene sentido si, para cada producto, los recursos que usa valen al menos la ganancia que daría. Eso lleva a un segundo problema, llamado **dual**:

$$
\\begin{aligned}
\\min\\ & 100\\,p_m + 80\\,p_h + 90\\,p_b \\\\
\\text{sujeto a}\\ & 2p_m + p_h + p_b \\ge 40 \\quad \\text{(mesa)} \\\\
& p_m + p_h + 0{,}5\\,p_b \\ge 25 \\quad \\text{(silla)} \\\\
& p_m,\\ p_h,\\ p_b \\ge 0
\\end{aligned}
$$

Su solución es $p_m = 15$, $p_h = 10$, $p_b = 0$: los mismos precios sombra. Y el valor total de los recursos a esos precios, $\\textstyle 100 \\cdot 15 + 80 \\cdot 10 = 2300$, es exactamente la ganancia máxima. No es una casualidad del ejemplo: el **teorema de dualidad** de la programación lineal garantiza que los dos problemas siempre llegan al mismo valor.

Dos detalles más completan el cuadro. Un recurso que sobra tiene precio cero, como pasa con el barniz. Y cada producto que sí se fabrica usa recursos que valen exactamente su ganancia: una mesa usa $\\textstyle 2 \\cdot 15 + 10 = 40$ y una silla $\\textstyle 15 + 10 = 25$. Con esos precios, el taller no tiene ninguna razón para cambiar nada.

## ¿De Quién Es el Precio de una Tabla?

El precio de 15 no le pertenece a la tabla. Nada en la madera dice "15".

Supongamos que el taller tuviera 200 tablas en lugar de 100. La madera dejaría de ser un límite, el mejor plan pasaría a ser de 80 mesas, y el precio sombra de una tabla caería a 0. Mientras tanto, una hora de trabajo subiría a 40, porque ahora es lo que falta. La misma tabla, con las mismas propiedades físicas, vale 15 en un taller y 0 en otro.

La filosofía distingue entre propiedades intrínsecas, que una cosa tiene por sí misma, como su masa, y propiedades relacionales, que dependen de otras cosas, como estar a la izquierda de algo. Un precio sombra es relacional de una forma extrema: depende de todos los recursos, todos los productos y todos los usos posibles a la vez. Es una propiedad del sistema completo que aparece pegada a un solo objeto.

Eso es lo que hace interesante la siguiente pregunta. Si los precios resumen el sistema entero, alguien podría intentar calcularlos para una economía completa.

## El Debate del Cálculo

En 1920 el economista austriaco Ludwig von Mises sostuvo que una economía socialista no podía calcular de forma racional. Sin propiedad privada de los medios de producción no hay mercados para ellos; sin mercados no hay precios; y sin precios no hay manera de saber si usar acero para construir un puente es mejor que usarlo para construir una fábrica.

En 1936 y 1937 el economista polaco Oskar Lange respondió que un planificador central podía imitar al mercado: anunciar precios, ver qué sobra y qué falta, y ajustarlos por prueba y error hasta que todo cuadre. Años después, en un ensayo publicado en 1967, fue más lejos. Si tuviera que reescribir su respuesta, dijo, sería mucho más simple: se ponen las ecuaciones en una computadora electrónica y se obtiene la solución en menos de un segundo.

La objeción más fuerte vino de Friedrich Hayek en 1945, en un artículo llamado "El uso del conocimiento en la sociedad". Hayek cambió el problema de lugar. La dificultad no era resolver las ecuaciones, sino que los datos de esas ecuaciones no están disponibles para nadie. El conocimiento que necesita una economía solo existe, en sus palabras, como "fragmentos dispersos de conocimiento incompleto y a menudo contradictorio" en la cabeza de millones de personas: lo que de verdad puede hacer una máquina en un taller concreto, qué proveedor está atrasado, qué quiere un cliente esta semana.

Su ejemplo era el estaño. Supongamos que en algún lugar del mundo aparece un nuevo uso para el estaño, o que cierra una mina. Quienes usan estaño no necesitan saber cuál de las dos cosas pasó. Solo necesitan ver que el precio subió, y con eso cada uno ahorra estaño de la forma que mejor le conviene según su propia situación. Hayek lo llamó una "maravilla": sin que nadie dé una orden, y con muy pocas personas conociendo la causa, miles de personas se ajustan en la dirección correcta. Para él, el sistema de precios funciona como una red de comunicación que transmite justo la información que cada uno necesita, comprimida en un solo número.

## ¿Puede una Computadora Ser el Mercado?

Una parte de la apuesta de Lange se cumplió. Hoy se resuelven de forma rutinaria problemas con millones de variables, y desde el trabajo de Leonid Khachiyan en 1979 sabemos que la programación lineal se puede resolver en tiempo polinomial, que en teoría de la complejidad cuenta como eficiente.

La objeción de Hayek, en cambio, no depende de la velocidad de las computadoras. Alguien tiene que escribir los coeficientes: cuántas tablas necesita una mesa, cuántas horas hay disponibles. En una economía real esos números cambian todos los días, están repartidos en millones de lugares, y muchos ni siquiera se pueden poner en palabras. Además, quien los reporta tiene razones para exagerarlos o esconderlos, porque el plan que recibe depende de lo que reporta.

La propia optimización terminó ofreciendo una manera de mirar esto. En 1960 Dantzig y Philip Wolfe publicaron un método para problemas demasiado grandes para resolverlos de una sola vez. El problema grande se divide en muchos pequeños, uno por cada parte, y un problema coordinador le envía precios a cada parte. Cada una resuelve su propio problema con esos precios, sin conocer a las demás, y responde con lo que haría. El coordinador ajusta los precios y repite. Nadie necesita ver nunca el problema completo.

Es un método matemático, no una descripción de una economía real, pero muestra la idea a la que llegaron Kantorovich y Hayek desde lados opuestos. Kantorovich buscaba un plan y encontró precios. Hayek defendía los precios y los describía como un sistema de comunicación. En los dos casos, un precio es la respuesta a una pregunta que involucra al sistema entero, comprimida en un solo número que cada parte puede usar sin conocer el resto.

## Referencias

- Dantzig, G. B., & Wolfe, P. (1960). Decomposition Principle for Linear Programs. *Operations Research*, 8(1), 101–111.
- Hayek, F. A. (1945). The Use of Knowledge in Society. *American Economic Review*, 35(4), 519–530.
- Kantorovich, L. V. (1960). Mathematical Methods of Organizing and Planning Production. *Management Science*, 6(4), 366–422. (Original en ruso, 1939.)
- Khachiyan, L. G. (1979). A Polynomial Algorithm in Linear Programming. *Soviet Mathematics Doklady*, 20, 191–194.
- Lange, O. (1936–1937). On the Economic Theory of Socialism. *Review of Economic Studies*, 4(1), 53–71, y 4(2), 123–142.
- Lange, O. (1967). The Computer and the Market. En C. H. Feinstein (Ed.), *Socialism, Capitalism and Economic Growth*. Cambridge University Press.
- Mises, L. von (1920). Die Wirtschaftsrechnung im sozialistischen Gemeinwesen. *Archiv für Sozialwissenschaft und Sozialpolitik*, 47, 86–121.`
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
