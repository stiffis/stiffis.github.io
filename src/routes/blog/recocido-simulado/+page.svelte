<script>
	import MarkdownRenderer from '$lib/components/MarkdownRenderer.svelte';
	import { language } from '$lib/i18n';

	const content = {
		en: {
			title: 'Simulated Annealing: Why Sometimes You Have to Get Worse to Get Better',
			excerpt:
				'How an algorithm borrowed from metallurgy escapes mediocre solutions, and what that says about changing course.',
			body: `## Walking Down a Mountain in the Fog

Imagine you are on a mountain at night, in thick fog, and you want to reach the lowest point of the valley. You can only see the ground at your feet. The obvious strategy is to always take a step downhill: look around, find where the ground slopes down, and go that way. When no step goes down anymore, you stop.

In computing this strategy has a name: **local search**, or in its simplest form, *hill climbing* (it is usually explained as looking for the highest point; going down is the same thing in reverse). It is fast and works surprisingly well on many problems. But it has a serious flaw. The place where you stop is a point from which every step goes up, and that does not mean it is the lowest point on the mountain. It could be a small hollow halfway down the slope, while the real valley is a kilometer away, behind a ridge.

That hollow is called a **local minimum**: a solution that looks like the best one only because everything around it is worse. The truly lowest point is called the **global minimum**. The trouble is that from inside a local minimum, there is no way to tell it apart from the global one just by looking around.

Many real problems are full of these hollows. Placing the components of a chip so the wires are as short as possible, planning the route of a courier who visits a hundred addresses, assigning timetables to teachers and classrooms: all of them have an astronomical number of possible solutions and a landscape full of local minima.

## What Blacksmiths Know

The solution came from metallurgy. When a blacksmith or a factory wants a metal to end up soft and free of internal stresses, they **anneal** it: they heat it a lot and then let it cool slowly.

At high temperature the atoms move very freely, even into worse positions. As the metal cools they move less and less, and if the cooling is slow they have time to settle into an ordered, low-energy structure. If the metal is cooled suddenly instead, the atoms get stuck in an imperfect arrangement, full of defects and internal stresses.

The key is that, at the beginning, the system accepts getting worse. An atom can jump to a higher-energy position because the heat allows it, and thanks to that it can leave a mediocre arrangement and find a better one later.

## The Algorithm

In 1983 Scott Kirkpatrick, C. Daniel Gelatt, and Mario Vecchi, researchers at IBM, published an article in *Science* titled "Optimization by Simulated Annealing". Their idea was to copy that process on a computer. Vlado Černý reached the same idea independently and published it in 1985. Both built on a method from 1953, the Metropolis algorithm, which had been created to simulate how the atoms of a material behave at a given temperature.

Simulated annealing works like this:

1. Start with any solution and a high "temperature".
2. Propose a small random change: move a component on the chip, swap two stops on the route.
3. If the change improves the solution, accept it.
4. If it makes the solution worse, *sometimes* accept it anyway. The probability depends on how much worse it is and on the current temperature.
5. Lower the temperature a little and repeat.

The rule in step 4 is the Metropolis rule. If the change makes the solution worse by an amount ΔE, it is accepted with probability:

\`\`\`
P = e^(−ΔE / T)
\`\`\`

When the temperature T is high, almost any change is accepted, even bad ones, and the algorithm explores freely. When T is low, only very small setbacks are accepted, and large ones almost never. At the end, with T close to zero, the algorithm behaves like the one that only goes downhill, and it settles into the best valley it found.

In code it fits in a few lines:

\`\`\`python
import math
import random

def anneal(solution, cost, neighbor, t=10.0, cooling=0.995, t_min=1e-3):
    current = best = solution
    while t > t_min:
        candidate = neighbor(current)
        delta = cost(candidate) - cost(current)
        if delta < 0 or random.random() < math.exp(-delta / t):
            current = candidate
            if cost(current) < cost(best):
                best = current
        t *= cooling
    return best
\`\`\`

## Getting Worse on Purpose

What is interesting about this algorithm is that it turns into a method something people find very hard to accept: to reach something better, you sometimes have to go through something worse.

It happens with any skill you relearn. Someone who types with two fingers and decides to learn touch typing types more slowly for weeks. Someone who switches to a new code editor after years with another one loses productivity at first. An athlete who corrects their technique usually performs worse for a while before performing better. In all these cases the old technique was a local minimum: it worked, and any small change made it worse in the short term.

It also happens with bigger decisions. Changing careers means becoming a beginner again, earning less, or getting less recognition for a while. Moving to another city means losing, at least for a few months, the network of friends and routines that made life easy. Leaving a relationship or a job that is "not bad" means going through a stage that, measured day by day, is worse than what you had.

From the inside, a local minimum feels like stability. Everything within one step looks worse, and that makes staying seem like the sensible decision. What simulated annealing shows is that this feeling proves very little: being in the best place nearby does not mean being in the best place possible.

## How Much Heat

The algorithm also teaches something about *how* to accept getting worse, and this is where the comparison becomes most useful.

First, the temperature matters. If it stays too high for too long, the algorithm accepts anything and never settles: it jumps from one place to another without taking advantage of what it found. In a life, that looks like changing projects, cities, or plans every time something gets hard. If the temperature is too low from the start, the algorithm never leaves the first hollow it finds.

Second, the cooling rate matters. The usual approach is to explore a lot at first and less and less afterwards. It makes sense for big changes to be easier to accept in stages of exploration, and for you to settle over time into what works. It resembles the 37% rule from [Love According to Algorithms](/blog/el-amor-segun-los-algoritmos): explore first, commit later. But cooling too fast is the equivalent of metal cooled all at once: you get stuck in the first acceptable configuration.

Third, the algorithm does not accept every setback equally easily. The formula makes small setbacks frequent and huge ones very rare. In other words, trying something new does not require burning your boats. Sometimes a small change you can undo, such as a course, a side project, or a few weeks somewhere else, is enough to find out whether there is a deeper valley on the other side of the ridge.

Fourth, the algorithm keeps the best solution it has found. Exploring does not mean forgetting what already worked: if the new path turns out worse, you can go back. In life you cannot always go back, but you often can more than it seems.

## What the Algorithm Does Not Promise

It is worth not exaggerating. Simulated annealing does not guarantee finding the best possible solution in a reasonable time. It has been proven that if the temperature drops slowly enough, it reaches the global minimum with probability approaching one, but the required rate is so slow that nobody uses it in practice. In practice it settles for very good solutions, and that is usually enough.

It also never knows whether it has reached the best valley. No algorithm of this kind can know that by looking only at its surroundings, and neither can people. What it does do is avoid confusing "the best I can see from here" with "the best there is", and spend part of its time, especially at the beginning, checking.

---

*If you want to go deeper, the original 1983 article by Kirkpatrick, Gelatt, and Vecchi is very readable for a scientific paper, and* Algorithms to Live By *by Brian Christian and Tom Griffiths has a chapter on how randomness helps escape local optima.*

## References

- Metropolis, N., Rosenbluth, A. W., Rosenbluth, M. N., Teller, A. H., & Teller, E. (1953). Equation of State Calculations by Fast Computing Machines. *The Journal of Chemical Physics*, 21(6), 1087–1092.
- Kirkpatrick, S., Gelatt, C. D., & Vecchi, M. P. (1983). Optimization by Simulated Annealing. *Science*, 220(4598), 671–680.
- Černý, V. (1985). A thermodynamical approach to the traveling salesman problem: An efficient simulation algorithm. *Journal of Optimization Theory and Applications*, 45(1), 41–51.
- Geman, S., & Geman, D. (1984). Stochastic Relaxation, Gibbs Distributions, and the Bayesian Restoration of Images. *IEEE Transactions on Pattern Analysis and Machine Intelligence*, 6(6), 721–741.
- Hajek, B. (1988). Cooling Schedules for Optimal Annealing. *Mathematics of Operations Research*, 13(2), 311–329.
- Christian, B., & Griffiths, T. (2016). *Algorithms to Live By: The Computer Science of Human Decisions*. Henry Holt.`
		},
		es: {
			title: 'Recocido Simulado: Por Qué a Veces Hay que Empeorar para Mejorar',
			excerpt:
				'Cómo un algoritmo inspirado en la metalurgia escapa de las soluciones mediocres, y qué dice eso sobre cambiar de rumbo.',
			body: `## Bajar una Montaña con Niebla

Imagina que estás en una montaña, de noche y con mucha niebla, y quieres llegar al punto más bajo del valle. Solo ves el suelo que tienes a los pies. La estrategia obvia es dar siempre un paso hacia abajo: miras alrededor, buscas por dónde baja el terreno y vas por ahí. Cuando ya no hay ningún paso que baje, te detienes.

En computación esta estrategia tiene nombre: **búsqueda local** o, en su forma más simple, *hill climbing* ("escalar la colina"; suele explicarse buscando el punto más alto, y bajar es lo mismo al revés). Es rápida y funciona sorprendentemente bien en muchos problemas. Pero tiene un defecto grave. El lugar donde te detienes es un punto desde el que todos los pasos suben, y eso no significa que sea el punto más bajo de la montaña. Puede ser un hoyo pequeño a mitad de la ladera, mientras el verdadero valle está a un kilómetro, detrás de una loma.

A ese hoyo se le llama **mínimo local**: una solución que parece la mejor solo porque todo lo que tiene alrededor es peor. Al punto más bajo de verdad se le llama **mínimo global**. El problema es que, desde dentro de un mínimo local, no hay forma de distinguirlo del global mirando solo alrededor.

Muchos problemas reales están llenos de esos hoyos. Colocar los componentes de un chip para que los cables sean lo más cortos posible, planificar la ruta de un repartidor que visita cien direcciones, asignar horarios a profesores y aulas: todos tienen una cantidad astronómica de soluciones posibles y un paisaje lleno de mínimos locales.

## Lo que Saben los Herreros

La solución vino de la metalurgia. Cuando un herrero o una fábrica quieren que un metal quede blando y sin tensiones internas, lo **recuecen**: lo calientan mucho y luego dejan que se enfríe despacio.

A alta temperatura, los átomos se mueven con mucha libertad, incluso hacia posiciones peores. A medida que el metal se enfría, se mueven cada vez menos, y si el enfriamiento es lento tienen tiempo de acomodarse en una estructura ordenada y de baja energía. Si en cambio el metal se enfría de golpe, los átomos quedan atrapados en un orden imperfecto, lleno de defectos y tensiones internas.

La clave es que, al principio, el sistema acepta empeorar. Un átomo puede saltar a una posición de más energía porque el calor se lo permite, y gracias a eso puede salir de un acomodo mediocre y encontrar uno mejor más adelante.

## El Algoritmo

En 1983, Scott Kirkpatrick, C. Daniel Gelatt y Mario Vecchi, investigadores de IBM, publicaron en *Science* un artículo titulado "Optimization by Simulated Annealing". Su idea era copiar ese proceso en un ordenador. Vlado Černý llegó a la misma idea por su cuenta y la publicó en 1985. Los dos se apoyaron en un método de 1953, el algoritmo de Metropolis, que se había creado para simular cómo se comportan los átomos de un material a una temperatura dada.

El recocido simulado funciona así:

1. Empiezas con una solución cualquiera y una "temperatura" alta.
2. Propones un cambio pequeño al azar: mover un componente del chip, intercambiar dos paradas de la ruta.
3. Si el cambio mejora la solución, lo aceptas.
4. Si la empeora, *a veces* también lo aceptas. La probabilidad depende de cuánto empeora y de la temperatura del momento.
5. Bajas un poco la temperatura y repites.

La regla del paso 4 es la de Metropolis. Si el cambio empeora la solución en una cantidad ΔE, se acepta con probabilidad:

\`\`\`
P = e^(−ΔE / T)
\`\`\`

Con la temperatura T alta, casi cualquier cambio se acepta, incluso los malos, y el algoritmo explora con libertad. Con T baja, solo se aceptan los empeoramientos muy pequeños, y los grandes casi nunca. Al final, con T cerca de cero, el algoritmo se comporta como el que solo baja, y se asienta en el mejor valle que encontró.

En código cabe en unas pocas líneas:

\`\`\`python
import math
import random

def recocido(solucion, costo, vecino, t=10.0, enfriamiento=0.995, t_min=1e-3):
    actual = mejor = solucion
    while t > t_min:
        candidata = vecino(actual)
        delta = costo(candidata) - costo(actual)
        if delta < 0 or random.random() < math.exp(-delta / t):
            actual = candidata
            if costo(actual) < costo(mejor):
                mejor = actual
        t *= enfriamiento
    return mejor
\`\`\`

## Empeorar a Propósito

Lo interesante de este algoritmo es que convierte en método algo que a las personas nos cuesta mucho aceptar: para llegar a algo mejor, a veces hay que pasar por algo peor.

Pasa con cualquier habilidad que se vuelve a aprender. Quien escribe con dos dedos y decide aprender mecanografía escribe más lento durante semanas. Quien cambia de editor de código después de años usando otro pierde productividad al principio. Un deportista que corrige su técnica suele rendir peor un tiempo antes de rendir mejor. En todos esos casos, la técnica vieja era un mínimo local: funcionaba, y cualquier cambio pequeño la empeoraba a corto plazo.

Pasa también con decisiones más grandes. Cambiar de carrera significa volver a ser principiante, ganar menos o tener menos reconocimiento por un tiempo. Mudarse a otra ciudad significa perder, al menos durante unos meses, la red de amigos y costumbres que hacía fácil la vida. Dejar una relación o un trabajo que "no está mal" significa pasar por una etapa que, medida día a día, es peor que lo que había.

Desde dentro, un mínimo local se siente como estabilidad. Todo lo que está a un paso parece peor, y eso hace que quedarse parezca la decisión sensata. Lo que muestra el recocido simulado es que esa sensación prueba muy poco: estar en el mejor lugar de los alrededores no significa estar en el mejor lugar posible.

## Cuánto Calor

El algoritmo también enseña algo sobre *cómo* aceptar empeorar, y aquí es donde la comparación se vuelve más útil.

Primero, la temperatura importa. Si se mantiene demasiado alta durante demasiado tiempo, el algoritmo acepta cualquier cosa y nunca se asienta: salta de un lado a otro sin aprovechar lo que encontró. En una vida, eso se parece a cambiar de proyecto, de ciudad o de plan cada vez que algo se pone difícil. Si la temperatura es demasiado baja desde el principio, el algoritmo nunca sale del primer hoyo que encuentra.

Segundo, el ritmo de enfriamiento importa. Lo habitual es explorar mucho al principio y cada vez menos después. Tiene sentido que los cambios grandes sean más fáciles de aceptar en las etapas de exploración, y que con el tiempo uno se vaya asentando en lo que funciona. Se parece a la regla del 37% de [El Amor Según los Algoritmos](/blog/el-amor-segun-los-algoritmos): primero explorar, después comprometerse. Pero enfriar demasiado rápido equivale al metal enfriado de golpe: uno se queda atrapado en la primera configuración aceptable.

Tercero, el algoritmo no acepta todos los empeoramientos con la misma facilidad. La fórmula hace que los pequeños se acepten a menudo y los enormes casi nunca. Dicho de otra forma, probar algo nuevo no exige quemar las naves. A veces basta con un cambio pequeño que se puede deshacer, como un curso, un proyecto paralelo o unas semanas en otro lugar, para descubrir si al otro lado de la loma hay un valle más profundo.

Cuarto, el algoritmo guarda la mejor solución que encontró. Explorar no significa olvidar lo que ya funcionaba: si el camino nuevo resulta peor, se puede volver. En la vida no siempre se puede volver atrás, pero muchas veces se puede más de lo que parece.

## Lo que el Algoritmo No Promete

Conviene no exagerar. El recocido simulado no garantiza encontrar la mejor solución posible en un tiempo razonable. Se ha demostrado que, si la temperatura baja lo bastante despacio, llega al mínimo global con una probabilidad que tiende a uno, pero el ritmo necesario es tan lento que nadie lo usa en la práctica. En la práctica se conforma con soluciones muy buenas, y eso suele bastar.

Tampoco sabe nunca si ya llegó al mejor valle. Ningún algoritmo de este tipo puede saberlo mirando solo a su alrededor, y las personas tampoco. Lo que sí hace es no confundir "lo mejor que veo desde aquí" con "lo mejor que existe", y dedicar parte de su tiempo, sobre todo al principio, a comprobarlo.

---

*Si quieres profundizar, el artículo original de 1983 de Kirkpatrick, Gelatt y Vecchi es muy legible para ser un paper científico, y* Algorithms to Live By *de Brian Christian y Tom Griffiths tiene un capítulo sobre cómo el azar ayuda a escapar de los óptimos locales.*

## Referencias

- Metropolis, N., Rosenbluth, A. W., Rosenbluth, M. N., Teller, A. H., & Teller, E. (1953). Equation of State Calculations by Fast Computing Machines. *The Journal of Chemical Physics*, 21(6), 1087–1092.
- Kirkpatrick, S., Gelatt, C. D., & Vecchi, M. P. (1983). Optimization by Simulated Annealing. *Science*, 220(4598), 671–680.
- Černý, V. (1985). A thermodynamical approach to the traveling salesman problem: An efficient simulation algorithm. *Journal of Optimization Theory and Applications*, 45(1), 41–51.
- Geman, S., & Geman, D. (1984). Stochastic Relaxation, Gibbs Distributions, and the Bayesian Restoration of Images. *IEEE Transactions on Pattern Analysis and Machine Intelligence*, 6(6), 721–741.
- Hajek, B. (1988). Cooling Schedules for Optimal Annealing. *Mathematics of Operations Research*, 13(2), 311–329.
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
