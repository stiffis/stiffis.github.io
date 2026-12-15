<script>
	import MarkdownRenderer from '$lib/components/MarkdownRenderer.svelte';
	import { language } from '$lib/i18n';

	const content = {
		en: {
			title: 'Can the Law Be an Algorithm? Rules, Exceptions, and Judges',
			excerpt:
				'Leibniz dreamed of settling disputes by calculating. What happens when people try to turn the law into a program, and why the law still needs judges.',
			body: `## Leibniz's Dream

Before he invented calculus, Gottfried Leibniz was a lawyer. In 1666, at twenty, he earned his doctorate in law at the University of Altdorf with a thesis on "perplexing cases" in law: cases where the rules seem to lead to contradictory answers, or to none at all.

That same year he published a work on the art of combining concepts, and for the rest of his life he pursued an idea that already appears there: a language in which reasoning would be a kind of calculation. If such a language existed, he wrote in several texts, disputes could be settled the way sums are. The people who disagreed would sit down together and say *calculemus*, "let us calculate".

The idea sounds very much like something a programmer would say. A law already looks like a program: if certain conditions hold, a consequence follows. "If a person is born in the country and one of their parents is a citizen, that person is a citizen." In that picture, the judge would be the interpreter that runs the program. Decisions would be predictable, the same for everyone, free of fatigue and prejudice.

Three centuries later, someone tried it seriously.

## A Nationality Law in Prolog

In 1986, a team at Imperial College London led by Marek Sergot and Robert Kowalski published a paper describing how they had translated a large part of the British Nationality Act 1981 into Prolog. Prolog is a programming language made of rules of the form "this is true if that is true", which makes it a natural fit for a law. Given the facts about a person (where they were born, when, who their parents were), the program could work out whether they were a British citizen.

It worked for a large part of the act, and the paper became one of the founding works of the field now called AI and law. Translating a law into logic forces you to decide things the text leaves open: which condition applies first, what happens when two conditions overlap, what a word means when it is used in two places. A human reader fills those gaps with common sense without noticing; a program cannot.

Some requirements, though, cannot be translated at all. To be naturalised, the act requires the applicant to be "of good character". No rule says what good character is. A program can only ask a person, and with that, the decision goes back to a human. The authors themselves presented the work as a proof of concept, not as a system for real use.

So the problem has two parts. Precise rules can be programmed. Vague concepts need someone to judge them. The trouble is that even words that look precise turn out to be vague at the edges.

## A Vehicle in the Park

In 1958 the British philosopher H. L. A. Hart proposed a famous example. A rule says: no vehicles may be taken into the park. A car is clearly forbidden. But what about a bicycle? Roller skates? A toy car? An airplane?

For Hart, every general word has a core of clear cases and a "penumbra" of doubtful ones. Applying a rule in the core is almost mechanical; in the penumbra someone has to decide. In *The Concept of Law* (1961) he called this property the **open texture** of language.

Written as code, the problem becomes obvious:

\`\`\`python
def may_enter(thing):
    return not is_vehicle(thing)
\`\`\`

The rule is trivial. The whole problem lies in \`is_vehicle\`, and nobody wrote that function. You could try a list, but the world keeps producing new cases: electric scooters, drones, motorised wheelchairs. Whoever wrote the rule could not have foreseen them.

That same year, the American jurist Lon Fuller replied with another case. A group of citizens wants to put a World War II truck, in working order, on a pedestal in the park as a memorial. The truck is undoubtedly a vehicle, yet nobody believes this is what the rule meant to forbid. According to Fuller, to apply a rule you have to know its purpose (keeping noise out, protecting pedestrians), and that purpose is not written in the words.

Anyone who programs knows this from experience: code does what you wrote, not what you meant. In law, the distance between the two is where judges work.

## When the Rule Works and the Result Is Wrong

Sometimes the problem is not a vague word but a clear rule that leads somewhere nobody wanted to go.

In 1882, in the state of New York, sixteen-year-old Elmer Palmer poisoned his grandfather, who had named him in his will and who, Elmer feared, was about to change it. The law on wills was clear and said nothing about heirs who murder: if the will is valid, the heir inherits. Applied to the letter, Elmer would keep the inheritance.

In 1889, in *Riggs v. Palmer*, the New York Court of Appeals decided that he could not inherit. It relied on an old principle that appeared in no statute on wills: no one may profit from their own wrong. The dissenting judges argued that courts cannot add exceptions the legislature did not write.

Ronald Dworkin later used this case against Hart. For Dworkin, the law is made of more than rules applied all or nothing; it also contains principles, which are weighed against each other and which judges use to correct the rules when the result is unacceptable.

To a programmer the case is familiar. There is no bug in the rule. The rule simply was not designed for that input, like a program that passes every test and fails in production on a case nobody imagined.

## Rules or Standards

Law has two ways of telling people what to do. A **rule** sets something precise: "maximum 90 km/h". A **standard** sets a criterion: "drive at a reasonable speed for the conditions".

The rule is predictable, cheap to apply, and the same for everyone, but it gets some cases wrong: 90 km/h in thick fog is too fast, and 100 on an empty highway may harm no one. The standard adapts to each case, but it needs someone to judge it, and that judgment can be inconsistent or biased. In 1992 Louis Kaplow summed up the economics of the choice: rules cost more to write and less to apply, standards the other way around. That is why rules suit frequent, similar situations, and standards suit rare, varied ones.

Computing has the same dilemma. A threshold written into the code (block any account with more than five failed attempts) works like a rule. A machine learning model trained on thousands of examples works more like a standard: it adapts to each case, but it does not always say why it decided what it decided. In that sense, modern artificial intelligence resembles a judge applying a standard more than Leibniz's calculator.

## Code Is Law

In 1999 the jurist Lawrence Lessig noted that on the internet, the architecture of software regulates behaviour as much as laws do: what a program allows or prevents works like a rule. He summed it up as "code is law".

Smart contracts took the idea literally: an agreement written as a program that executes itself, with no need for judges. In 2016, on the Ethereum blockchain, a fund called The DAO was run this way. In June of that year someone exploited a flaw in its code and drained about 3.6 million ether, worth tens of millions of dollars at the time.

A letter attributed to the attacker, whose authenticity was never confirmed, argued that they had only used a function the contract allowed. If the code is the contract, they had taken nothing that was not theirs.

Most of the Ethereum community answered with a "hard fork": in July 2016 they changed the software to reverse the movement of funds. In practice they decided that the intention of the code should prevail over its letter, just as the court in *Riggs v. Palmer* had done. A minority refused, and their version of the chain continues today as Ethereum Classic.

A system designed to need no judges ended up making a judgment about what the contract meant. The only difference is that it was made by thousands of users and a software update instead of a court.

## A Program That Cannot Return an Error

A program can stop with an error saying "case not handled". A judge cannot.

Article 4 of the French Civil Code of 1804 says that a judge who refuses to decide a case on the grounds that the law is silent, obscure, or insufficient can be prosecuted for denial of justice. The Peruvian Civil Code of 1984 says something similar in Article VIII of its Preliminary Title: judges cannot fail to administer justice because of a defect or gap in the law, and in such cases they must apply the general principles of law.

In programming terms, the law demands a total function: one that returns an answer for every input, including inputs nobody foresaw. With a finite set of rules and a world that keeps producing new cases, the only way to meet that demand is to have someone who reasons from principles when the rules run out.

In the post on [Gödel](/blog/goedel-and-the-limits-of-proof) we saw that even a formal system for arithmetic leaves true statements it cannot prove. The limit of law is different and much more mundane, since it comes from language and from the future rather than from a theorem. The lesson is similar, though: a finite set of rules does not settle every case on its own.

## Where Algorithms Do Help

None of this means computers have no place in law. Calculating a tax, a pension, or a procedural deadline means applying precise rules to many cases, and a program does that better than a person. The danger appears when something that needs judgment is automated as if it were a rule.

Between 2016 and 2019, the Australian government used an automated system, later known as Robodebt, to detect people who had received more benefits than they were entitled to. The system took each person's annual income, as reported to the tax office, and spread it evenly across every fortnight of the year. For anyone with irregular income, such as seasonal workers, that average made it look as if they had earned money in fortnights when they had earned nothing, and the system sent them debt notices automatically. It was then up to them to prove they owed nothing.

In 2019 the Federal Court declared that this way of calculating debts was unlawful. In 2023 a Royal Commission described the scheme as "a crude and cruel mechanism, neither fair nor legal".

## What Calculation Leaves Out

Leibniz's dream comes partly true. The parts of law that are calculation can be calculated, and translating a law into code is a good way to find its gaps. What remains (deciding whether a word covers a case nobody imagined, noticing when the correct application of a rule produces an absurd result, answering when the law is silent) is judgment.

A court ruling can be appealed because a judge signed it and gave reasons. When a decision is automated, that place still has to be filled by someone who can explain the decision and answer for it.

## References

- Dworkin, R. (1977). *Taking Rights Seriously*. Harvard University Press.
- Fuller, L. L. (1958). Positivism and Fidelity to Law: A Reply to Professor Hart. *Harvard Law Review*, 71(4), 630–672.
- Hart, H. L. A. (1958). Positivism and the Separation of Law and Morals. *Harvard Law Review*, 71(4), 593–629.
- Hart, H. L. A. (1961). *The Concept of Law*. Clarendon Press.
- Kaplow, L. (1992). Rules Versus Standards: An Economic Analysis. *Duke Law Journal*, 42(3), 557–629.
- Lessig, L. (1999). *Code and Other Laws of Cyberspace*. Basic Books.
- Riggs v. Palmer, 115 N.Y. 506 (1889).
- Royal Commission into the Robodebt Scheme (2023). *Report*. Commonwealth of Australia.
- Sergot, M. J., Sadri, F., Kowalski, R. A., Kriwaczek, F., Hammond, P., & Cory, H. T. (1986). The British Nationality Act as a logic program. *Communications of the ACM*, 29(5), 370–386.
- French Civil Code (1804), Article 4. Peruvian Civil Code (1984), Preliminary Title, Article VIII.`
		},
		es: {
			title: '¿Puede la Ley Ser un Algoritmo? Reglas, Excepciones y Jueces',
			excerpt:
				'Leibniz soñaba con resolver los pleitos calculando. Lo que pasa cuando se intenta convertir la ley en un programa, y por qué el derecho sigue necesitando jueces.',
			body: `## El Sueño de Leibniz

Antes de inventar el cálculo, Gottfried Leibniz fue jurista. En 1666, con veinte años, se doctoró en derecho en la Universidad de Altdorf con una tesis sobre los "casos perplejos" del derecho: casos en los que las reglas parecen llevar a respuestas contradictorias, o a ninguna.

Ese mismo año publicó un trabajo sobre el arte de combinar conceptos, y durante el resto de su vida persiguió una idea que ya aparece ahí: un lenguaje en el que razonar fuera una forma de calcular. Si ese lenguaje existiera, escribió en varios textos, las disputas se resolverían como se resuelven las cuentas. Quienes no estuvieran de acuerdo se sentarían juntos y dirían *calculemus*, "calculemos".

La idea suena muy de programador. Una ley ya parece un programa: si se cumplen ciertas condiciones, se sigue una consecuencia. "Si una persona nace en el país y uno de sus padres es ciudadano, esa persona es ciudadana." En esa imagen, el juez sería el intérprete que ejecuta el programa. Las decisiones serían previsibles, iguales para todos, sin cansancio ni prejuicios.

Tres siglos después, alguien lo intentó en serio.

## Una Ley de Nacionalidad en Prolog

En 1986, un equipo del Imperial College de Londres, encabezado por Marek Sergot y Robert Kowalski, publicó un artículo en el que contaba cómo había traducido gran parte de la Ley de Nacionalidad Británica de 1981 a Prolog. Prolog es un lenguaje de programación hecho de reglas del tipo "esto es cierto si aquello es cierto", así que encaja de forma natural con una ley. Con los datos de una persona (dónde nació, cuándo, quiénes son sus padres), el programa podía deducir si era ciudadana británica.

Funcionó para buena parte de la ley, y el artículo se convirtió en uno de los trabajos fundadores del campo que hoy se llama inteligencia artificial y derecho. Traducir una ley a lógica obliga a decidir cosas que el texto deja abiertas: qué condición se aplica primero, qué pasa cuando dos se superponen, qué significa una palabra que aparece en dos lugares. Una persona que lee llena esos huecos con sentido común sin darse cuenta; un programa no puede.

Algunos requisitos, en cambio, no se pueden traducir. Para naturalizarse, la ley exige que el solicitante sea "de buen carácter". Ninguna regla dice qué es tener buen carácter. Un programa solo puede preguntárselo a una persona, y con eso la decisión vuelve a manos humanas. Los propios autores presentaron el trabajo como una prueba de concepto, no como un sistema para usar en la práctica.

El problema, entonces, tiene dos partes. Las reglas precisas se pueden programar. Los conceptos vagos necesitan que alguien los juzgue. La dificultad está en que incluso las palabras que parecen precisas resultan vagas en los bordes.

## Un Vehículo en el Parque

En 1958 el filósofo británico H. L. A. Hart propuso un ejemplo que se volvió famoso. Una norma dice: prohibido entrar con vehículos al parque. Un auto está claramente prohibido. ¿Y una bicicleta? ¿Unos patines? ¿Un auto de juguete? ¿Un avión?

Para Hart, toda palabra general tiene un núcleo de casos claros y una "penumbra" de casos dudosos. En el núcleo, aplicar la norma es casi mecánico; en la penumbra, alguien tiene que decidir. En *El concepto de derecho* (1961) llamó a esta propiedad la **textura abierta** del lenguaje.

Escrito como código, el problema salta a la vista:

\`\`\`python
def puede_entrar(cosa):
    return not es_vehiculo(cosa)
\`\`\`

La regla es trivial. Todo el problema está en \`es_vehiculo\`, y esa función no la escribió nadie. Se podría intentar con una lista, pero el mundo sigue produciendo casos nuevos: scooters eléctricos, drones, sillas de ruedas con motor. Quien redactó la norma no podía preverlos.

Ese mismo año, el jurista estadounidense Lon Fuller respondió con otro caso. Un grupo de vecinos quiere poner en el parque, sobre un pedestal y como monumento, un camión de la Segunda Guerra Mundial que todavía funciona. El camión es sin duda un vehículo, y aun así nadie cree que la norma quisiera prohibir eso. Según Fuller, para aplicar una regla hay que conocer su propósito (evitar el ruido, proteger a los peatones), y ese propósito no está escrito en las palabras.

Quien programa lo sabe por experiencia: el código hace lo que escribiste, no lo que querías decir. En el derecho, la distancia entre las dos cosas es el lugar donde trabajan los jueces.

## Cuando la Regla Funciona y el Resultado Está Mal

A veces el problema no es una palabra vaga, sino una regla clara que lleva a un lugar al que nadie quería llegar.

En 1882, en el estado de Nueva York, Elmer Palmer, de dieciséis años, envenenó a su abuelo, que lo había nombrado heredero en su testamento y que, según temía Elmer, estaba por cambiarlo. La ley de testamentos era clara y no decía nada sobre herederos asesinos: si el testamento es válido, el heredero hereda. Aplicada al pie de la letra, Elmer se quedaba con la herencia.

En 1889, en el caso *Riggs contra Palmer*, el Tribunal de Apelaciones de Nueva York decidió que no podía heredar. Se apoyó en un principio antiguo que no aparecía en ninguna ley de testamentos: nadie puede beneficiarse de su propio delito. Los jueces en minoría sostuvieron que los tribunales no pueden añadir excepciones que el legislador no escribió.

Ronald Dworkin usó después este caso contra Hart. Para Dworkin, el derecho no está hecho solo de reglas que se aplican todo o nada; también tiene principios, que se sopesan entre sí y que los jueces usan para corregir las reglas cuando el resultado es inaceptable.

Para un programador, el caso es conocido. La regla no tiene un error. Simplemente no fue diseñada para esa entrada, como un programa que pasa todas las pruebas y falla en producción con un caso que nadie imaginó.

## Reglas o Estándares

El derecho tiene dos formas de decir qué hacer. Una **regla** fija algo preciso: "máximo 90 km/h". Un **estándar** fija un criterio: "conduce a una velocidad razonable según las condiciones".

La regla es previsible, barata de aplicar e igual para todos, pero se equivoca en algunos casos: 90 km/h con niebla espesa es demasiado, y 100 en una carretera vacía puede no dañar a nadie. El estándar se adapta a cada caso, pero necesita que alguien lo juzgue, y ese juicio puede ser inconsistente o tener sesgos. En 1992 Louis Kaplow resumió la economía de la elección: las reglas cuestan más al escribirlas y menos al aplicarlas, y los estándares al revés. Por eso las reglas convienen para situaciones frecuentes y parecidas, y los estándares para las raras y variadas.

En computación existe el mismo dilema. Un umbral escrito en el código (bloquear la cuenta después de cinco intentos fallidos) funciona como una regla. Un modelo de aprendizaje automático entrenado con miles de ejemplos funciona más bien como un estándar: se adapta a cada caso, pero no siempre dice por qué decidió lo que decidió. En ese sentido, la inteligencia artificial moderna se parece más a un juez que aplica un estándar que a la calculadora de Leibniz.

## El Código Es Ley

En 1999 el jurista Lawrence Lessig señaló que en internet la arquitectura del software regula la conducta tanto como las leyes: lo que un programa permite o impide funciona como una norma. Lo resumió en la frase "el código es ley".

Los contratos inteligentes tomaron la idea al pie de la letra: un acuerdo escrito como un programa que se ejecuta solo, sin necesidad de jueces. En 2016, en la cadena de bloques Ethereum, funcionaba así un fondo llamado The DAO. En junio de ese año alguien aprovechó un fallo en su código y sacó unos 3,6 millones de ether, que entonces valían decenas de millones de dólares.

Una carta atribuida al atacante, cuya autenticidad nunca se confirmó, argumentaba que solo había usado una función que el contrato permitía. Si el código es el contrato, no se había llevado nada que no le perteneciera.

La mayoría de la comunidad de Ethereum respondió con una "bifurcación dura": en julio de 2016 cambiaron el software para revertir el movimiento de fondos. En la práctica, decidieron que la intención del código debía prevalecer sobre su letra, igual que el tribunal en *Riggs contra Palmer*. Una minoría no aceptó el cambio, y su versión de la cadena sigue existiendo hoy como Ethereum Classic.

Un sistema diseñado para no necesitar jueces terminó tomando una decisión sobre qué quería decir el contrato. La única diferencia es que la tomaron miles de usuarios con una actualización de software en lugar de un tribunal.

## Un Programa que No Puede Devolver Error

Un programa puede detenerse con un error que diga "caso no contemplado". Un juez no.

El artículo 4 del Código Civil francés de 1804 establece que el juez que se niegue a juzgar con el pretexto de que la ley calla, es oscura o es insuficiente puede ser perseguido por denegación de justicia. El Código Civil peruano de 1984 dice algo parecido en el artículo VIII de su Título Preliminar: "Los jueces no pueden dejar de administrar justicia por defecto o deficiencia de la ley. En tales casos, deben aplicar los principios generales del derecho y, preferentemente, los que inspiran el derecho peruano."

En términos de programación, la ley exige una función total: una que devuelva una respuesta para cualquier entrada, incluidas las que nadie previó. Con un conjunto finito de reglas y un mundo que sigue produciendo casos nuevos, la única forma de cumplir esa exigencia es que haya alguien que razone a partir de principios cuando las reglas se acaban.

En el post sobre [Gödel](/blog/goedel-and-the-limits-of-proof) vimos que incluso un sistema formal para la aritmética deja afirmaciones verdaderas que no puede demostrar. El límite del derecho es distinto y mucho más cotidiano, porque viene del lenguaje y del futuro, no de un teorema. La lección se parece, sin embargo: un conjunto finito de reglas no resuelve por sí solo todos los casos.

## Dónde Sí Sirven los Algoritmos

Nada de esto significa que las computadoras no tengan lugar en el derecho. Calcular un impuesto, una pensión o un plazo procesal es aplicar reglas precisas a muchos casos, y un programa lo hace mejor que una persona. El peligro aparece cuando se automatiza como si fuera una regla algo que necesita juicio.

Entre 2016 y 2019, el gobierno de Australia usó un sistema automático, conocido después como Robodebt, para detectar a personas que habían recibido más ayudas sociales de las que les correspondían. El sistema tomaba el ingreso anual de cada persona, según lo declarado a la oficina de impuestos, y lo repartía en partes iguales entre todas las quincenas del año. Para quien tenía ingresos irregulares, como los trabajadores de temporada, ese promedio hacía parecer que habían ganado dinero en quincenas en las que no ganaron nada, y el sistema les enviaba avisos de deuda de forma automática. Eran ellos quienes tenían que demostrar que no debían nada.

En 2019 el Tribunal Federal declaró que esa forma de calcular las deudas era ilegal. En 2023 una comisión real de investigación describió el sistema como "un mecanismo burdo y cruel, ni justo ni legal".

## Lo que el Cálculo Deja Fuera

El sueño de Leibniz se cumple a medias. Las partes del derecho que son cálculo se pueden calcular, y traducir una ley a código es una buena manera de encontrar sus huecos. Lo que queda (decidir si una palabra cubre un caso que nadie imaginó, notar cuándo la aplicación correcta de una regla produce un resultado absurdo, responder cuando la ley calla) es juicio.

Una sentencia se puede apelar porque un juez la firmó y dio sus razones. Cuando una decisión se automatiza, ese lugar sigue necesitando a alguien que pueda explicar la decisión y responder por ella.

## Referencias

- Dworkin, R. (1977). *Taking Rights Seriously*. Harvard University Press.
- Fuller, L. L. (1958). Positivism and Fidelity to Law: A Reply to Professor Hart. *Harvard Law Review*, 71(4), 630–672.
- Hart, H. L. A. (1958). Positivism and the Separation of Law and Morals. *Harvard Law Review*, 71(4), 593–629.
- Hart, H. L. A. (1961). *The Concept of Law*. Clarendon Press.
- Kaplow, L. (1992). Rules Versus Standards: An Economic Analysis. *Duke Law Journal*, 42(3), 557–629.
- Lessig, L. (1999). *Code and Other Laws of Cyberspace*. Basic Books.
- Riggs v. Palmer, 115 N.Y. 506 (1889).
- Royal Commission into the Robodebt Scheme (2023). *Report*. Commonwealth of Australia.
- Sergot, M. J., Sadri, F., Kowalski, R. A., Kriwaczek, F., Hammond, P., & Cory, H. T. (1986). The British Nationality Act as a logic program. *Communications of the ACM*, 29(5), 370–386.
- Código Civil francés (1804), artículo 4. Código Civil del Perú (1984), Título Preliminar, artículo VIII.`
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
