<script>
	import MarkdownRenderer from '$lib/components/MarkdownRenderer.svelte';
	import { language } from '$lib/i18n';

	const content = {
		en: {
			title: 'The Paradox of Efficient Markets: Bachelier, Chance, and Information',
			excerpt:
				'Why prices should move at random, why we see patterns in them anyway, and the proof that a perfectly efficient market cannot exist.',
			body: `## A Forgotten Thesis

On 29 March 1900, a young Frenchman named Louis Bachelier defended his mathematics doctorate at the Sorbonne. His thesis, *Théorie de la spéculation*, studied something few mathematicians took seriously at the time: the prices of French government bonds on the Paris stock exchange, and the options traded on them.

Bachelier modelled price changes as the result of chance: at each moment, the price goes up or down by a small random amount. With that idea he derived the mathematics of what we now call Brownian motion, five years before Albert Einstein used the same mathematics in 1905 to explain the movement of particles suspended in a liquid. Henri Poincaré, his supervisor, praised the work. Even so, the thesis received the grade "honorable", not the "très honorable" that opened the doors of French universities, and Bachelier spent years in temporary positions.

His work was forgotten for half a century. In the 1950s the statistician Leonard Savage sent postcards to several economists asking whether they knew of Bachelier. One of them, Paul Samuelson, went looking in the MIT library and found the 1900 thesis. From then on, Bachelier's ideas became one of the starting points of modern finance theory.

## Why Prices Should Be Unpredictable

In 1965 Samuelson published an argument with a provocative title: "Proof That Properly Anticipated Prices Fluctuate Randomly". The idea is simple.

Suppose everyone knew that a share will be worth more tomorrow. Then they would buy it today, and in doing so they would push today's price up until the expected rise disappeared. The same happens in reverse with an expected fall. If people use all the information they have, any predictable change is absorbed into the price before it happens. What remains are the changes nobody could foresee: genuine news, which by definition arrives at random.

Ignoring the normal return that compensates for waiting and risk, this is written as:

$$
\\mathbb{E}\\left[\\,P_{t+1} \\mid \\text{everything known today}\\,\\right] = P_t
$$

The best forecast of tomorrow's price is today's price. A process with this property is called a **martingale**, and Bachelier had already reached a similar conclusion: on average, the speculator's expected gain is zero.

There is an odd consequence. The randomness of prices would not be a sign that the market is chaotic or irrational, but the opposite: a sign that it uses information well. A perfectly predictable price would be a price someone is not taking advantage of.

## Seeing Patterns in Chance

If prices move at random, why do so many people claim to see trends, supports, and rebounds in charts?

In 1959 Harry Roberts, a statistician at the University of Chicago, published a simple experiment. He generated price series using random numbers, with weekly changes similar in size to those of real stocks, and drew them as charts. The result looked very much like stock charts, with all the shapes analysts usually interpret: rallies, ceilings, sudden falls. Figure 1 repeats the idea.

*You don't need to read the figure to follow the post; it shows the same thing as the text.*

<figure class="fig"><svg viewBox="0 0 400 240" role="img" aria-label="Three prices simulated with random changes" xmlns="http://www.w3.org/2000/svg"><title>Three prices simulated with random changes</title><desc>Three series of 104 weeks starting at 40. Each week the price goes up or down by a random percentage of about 2%. None of them is a real stock.</desc><line x1="50" y1="200" x2="370" y2="200" class="fig-axis"/><line x1="50" y1="14" x2="50" y2="200" class="fig-axis"/><line x1="50" y1="200.0" x2="370" y2="200.0" class="fig-grid"/><text x="44.0" y="204.0" class="fig-muted" text-anchor="end">25</text><line x1="50" y1="169.0" x2="370" y2="169.0" class="fig-grid"/><text x="44.0" y="173.0" class="fig-muted" text-anchor="end">30</text><line x1="50" y1="138.0" x2="370" y2="138.0" class="fig-grid"/><text x="44.0" y="142.0" class="fig-muted" text-anchor="end">35</text><line x1="50" y1="107.0" x2="370" y2="107.0" class="fig-grid"/><text x="44.0" y="111.0" class="fig-muted" text-anchor="end">40</text><line x1="50" y1="76.0" x2="370" y2="76.0" class="fig-grid"/><text x="44.0" y="80.0" class="fig-muted" text-anchor="end">45</text><line x1="50" y1="45.0" x2="370" y2="45.0" class="fig-grid"/><text x="44.0" y="49.0" class="fig-muted" text-anchor="end">50</text><line x1="50" y1="14.0" x2="370" y2="14.0" class="fig-grid"/><text x="44.0" y="18.0" class="fig-muted" text-anchor="end">55</text><text x="50.0" y="215.0" class="fig-muted" text-anchor="middle">0</text><text x="130.0" y="215.0" class="fig-muted" text-anchor="middle">26</text><text x="210.0" y="215.0" class="fig-muted" text-anchor="middle">52</text><text x="290.0" y="215.0" class="fig-muted" text-anchor="middle">78</text><text x="370.0" y="215.0" class="fig-muted" text-anchor="middle">104</text><text x="210.0" y="234.0" class="fig-muted" text-anchor="middle">week</text><text x="44.0" y="10.0" class="fig-muted" text-anchor="end">price</text><path d="M50.0,107.0 L53.1,111.3 L56.2,118.0 L59.2,118.5 L62.3,125.7 L65.4,126.6 L68.5,127.3 L71.5,132.3 L74.6,136.9 L77.7,145.0 L80.8,139.3 L83.8,147.0 L86.9,152.8 L90.0,142.5 L93.1,141.6 L96.2,144.6 L99.2,141.2 L102.3,139.0 L105.4,142.0 L108.5,139.8 L111.5,141.4 L114.6,134.3 L117.7,127.6 L120.8,127.0 L123.8,131.1 L126.9,127.3 L130.0,130.8 L133.1,136.0 L136.2,131.8 L139.2,140.9 L142.3,136.9 L145.4,133.4 L148.5,137.8 L151.5,134.4 L154.6,132.2 L157.7,136.1 L160.8,132.0 L163.8,132.3 L166.9,134.0 L170.0,139.6 L173.1,138.8 L176.2,141.3 L179.2,146.8 L182.3,146.2 L185.4,151.3 L188.5,148.9 L191.5,146.7 L194.6,150.3 L197.7,161.0 L200.8,171.4 L203.8,161.3 L206.9,160.2 L210.0,159.0 L213.1,164.8 L216.2,169.8 L219.2,177.0 L222.3,170.1 L225.4,173.2 L228.5,172.9 L231.5,169.8 L234.6,165.6 L237.7,162.7 L240.8,159.6 L243.8,170.2 L246.9,172.8 L250.0,170.1 L253.1,169.3 L256.2,171.1 L259.2,171.0 L262.3,175.3 L265.4,169.4 L268.5,161.2 L271.5,165.6 L274.6,168.7 L277.7,169.4 L280.8,171.3 L283.8,173.7 L286.9,170.9 L290.0,166.5 L293.1,176.6 L296.2,174.3 L299.2,177.1 L302.3,176.7 L305.4,172.3 L308.5,169.2 L311.5,169.2 L314.6,173.7 L317.7,175.6 L320.8,178.6 L323.8,178.6 L326.9,184.4 L330.0,191.5 L333.1,185.3 L336.2,182.7 L339.2,182.0 L342.3,178.5 L345.4,178.1 L348.5,174.2 L351.5,164.3 L354.6,155.6 L357.7,163.4 L360.8,172.5 L363.8,175.4 L366.9,177.5 L370.0,177.4" class="fig-line fig-s1"/><path d="M50.0,107.0 L53.1,104.2 L56.2,105.6 L59.2,112.3 L62.3,114.8 L65.4,110.1 L68.5,114.0 L71.5,110.1 L74.6,99.7 L77.7,99.5 L80.8,101.0 L83.8,93.3 L86.9,86.1 L90.0,70.9 L93.1,71.8 L96.2,67.9 L99.2,65.8 L102.3,71.0 L105.4,75.6 L108.5,76.5 L111.5,86.1 L114.6,89.0 L117.7,78.2 L120.8,77.6 L123.8,71.8 L126.9,69.4 L130.0,75.3 L133.1,69.8 L136.2,69.4 L139.2,68.9 L142.3,68.0 L145.4,75.8 L148.5,73.0 L151.5,68.1 L154.6,58.6 L157.7,63.5 L160.8,62.2 L163.8,59.4 L166.9,58.6 L170.0,55.3 L173.1,60.7 L176.2,64.0 L179.2,58.5 L182.3,60.1 L185.4,53.4 L188.5,71.1 L191.5,73.6 L194.6,85.8 L197.7,77.8 L200.8,65.2 L203.8,79.6 L206.9,83.8 L210.0,78.5 L213.1,76.9 L216.2,91.3 L219.2,84.6 L222.3,73.4 L225.4,75.8 L228.5,87.8 L231.5,79.7 L234.6,80.2 L237.7,81.8 L240.8,80.1 L243.8,80.4 L246.9,79.0 L250.0,76.2 L253.1,75.3 L256.2,72.8 L259.2,65.7 L262.3,60.7 L265.4,62.0 L268.5,60.1 L271.5,62.4 L274.6,57.4 L277.7,52.7 L280.8,57.5 L283.8,74.2 L286.9,87.9 L290.0,93.9 L293.1,91.1 L296.2,95.1 L299.2,90.8 L302.3,84.7 L305.4,81.8 L308.5,84.0 L311.5,82.8 L314.6,92.0 L317.7,81.5 L320.8,73.4 L323.8,77.9 L326.9,82.8 L330.0,71.2 L333.1,70.7 L336.2,74.4 L339.2,64.2 L342.3,63.9 L345.4,63.2 L348.5,49.7 L351.5,49.6 L354.6,57.1 L357.7,45.7 L360.8,40.9 L363.8,51.7 L366.9,48.7 L370.0,45.2" class="fig-line fig-s2"/><path d="M50.0,107.0 L53.1,114.4 L56.2,106.9 L59.2,124.3 L62.3,113.2 L65.4,103.9 L68.5,107.4 L71.5,117.5 L74.6,115.4 L77.7,108.4 L80.8,112.1 L83.8,114.1 L86.9,103.7 L90.0,109.2 L93.1,106.8 L96.2,108.8 L99.2,121.1 L102.3,117.3 L105.4,116.2 L108.5,124.5 L111.5,117.2 L114.6,114.6 L117.7,112.1 L120.8,112.8 L123.8,119.4 L126.9,116.5 L130.0,114.7 L133.1,112.2 L136.2,121.5 L139.2,116.0 L142.3,115.4 L145.4,118.7 L148.5,121.1 L151.5,123.2 L154.6,112.3 L157.7,109.0 L160.8,117.5 L163.8,112.6 L166.9,122.2 L170.0,128.7 L173.1,123.4 L176.2,128.7 L179.2,125.6 L182.3,124.0 L185.4,129.2 L188.5,129.4 L191.5,127.6 L194.6,123.0 L197.7,119.2 L200.8,114.6 L203.8,123.6 L206.9,121.1 L210.0,125.3 L213.1,113.2 L216.2,106.9 L219.2,96.9 L222.3,100.0 L225.4,100.7 L228.5,105.5 L231.5,113.4 L234.6,114.8 L237.7,112.3 L240.8,118.1 L243.8,114.7 L246.9,107.1 L250.0,108.2 L253.1,110.5 L256.2,104.5 L259.2,111.5 L262.3,95.5 L265.4,100.0 L268.5,103.0 L271.5,96.6 L274.6,85.2 L277.7,85.9 L280.8,88.6 L283.8,97.1 L286.9,97.0 L290.0,106.1 L293.1,107.5 L296.2,115.7 L299.2,124.6 L302.3,137.0 L305.4,139.7 L308.5,139.6 L311.5,139.6 L314.6,137.9 L317.7,143.5 L320.8,144.6 L323.8,144.3 L326.9,140.7 L330.0,141.5 L333.1,143.4 L336.2,154.6 L339.2,156.1 L342.3,153.8 L345.4,154.0 L348.5,147.6 L351.5,157.8 L354.6,158.5 L357.7,145.8 L360.8,134.8 L363.8,137.6 L366.9,137.7 L370.0,141.8" class="fig-line fig-s3"/><text x="376.0" y="49.2" class="fig-text" text-anchor="start">B</text><text x="376.0" y="145.8" class="fig-text" text-anchor="start">C</text><text x="376.0" y="181.4" class="fig-text" text-anchor="start">A</text></svg><figcaption>Figure 1. Three prices simulated over two years, following Roberts' idea. Each week the price goes up or down by a percentage chosen at random, about 2% on average. None of the series is a real stock.</figcaption></figure>

None of the three series has a trend or a pattern: every week, the next change is chosen at random, regardless of what happened before. Even so, it is hard not to see in A a long, steady fall, in B a rally followed by months of stagnation and a new climb, and in C a calm price that suddenly collapses and then bounces back. Our brain looks for structure even where there is none, and that makes it hard to tell whether a pattern on a chart is real or a product of chance.

## The Efficient Market Hypothesis

In 1970 Eugene Fama gathered these ideas in an article that gave the theory its name: the **efficient market hypothesis**. A market is efficient if prices reflect all available information. Fama distinguished three versions, depending on what "available information" means:

- **Weak**: prices reflect all past prices. Studying the chart does not let you predict the future.
- **Semi-strong**: they also reflect all public information, such as news and financial statements. Reading the newspaper does not give you an edge either.
- **Strong**: they reflect even private information. Not even someone with inside information could beat the market.

The data supported the weak and semi-strong versions fairly well, and almost nobody defends the strong one. There is an old joke about it. An economist and a friend are walking down the street, and the friend sees a 20-dollar bill on the ground. The economist tells him not to bother picking it up: if it were real, someone would already have taken it.

The joke points at a real problem, and two economists turned it into a theorem.

## The Paradox

In 1980 Sanford Grossman and Joseph Stiglitz published an article titled "On the Impossibility of Informationally Efficient Markets". Their argument starts from something the theory usually ignores: getting information costs something. Analysing a company, reading its accounts, or understanding an industry takes time and money.

Suppose a market were perfectly efficient. Then the price would already contain all information, and anyone who paid to investigate would discover nothing the price had not already said. Nobody would have a reason to pay for information. But if nobody investigates, the price cannot contain information that nobody has. The perfectly efficient market destroys the reason that made it efficient.

The way out they proposed is an equilibrium with a little inefficiency. Let $\\lambda$ be the share of people who pay a cost $c$ to inform themselves, and $B(\\lambda)$ the benefit of doing so. The more people are informed, the more of their information ends up reflected in the price, and the less it is worth to be one more informed person: $B$ falls as $\\lambda$ grows. People keep informing themselves until the benefit only just pays the cost:

$$
B(\\lambda^*) = c
$$

At that point $\\lambda^*$, the price reveals much of what the informed know, but not all of it. That small gap is precisely what pays the informed for their work. If information cost nothing, $c = 0$, the market could be perfectly efficient. Since it always costs something, it cannot be.

## What the Data Say

In practice, the paradox has a very concrete consequence. Most investors who pay a fund manager to choose stocks get worse results than if they had simply bought an index that holds the whole market, such as the S&P 500. According to S&P Dow Jones Indices, over the 15 years ending in December 2024 there was no category of U.S. equity funds in which most active managers beat their benchmark.

That is consistent with Grossman and Stiglitz. The market is efficient enough that beating it is very difficult, but someone has to try for that to be true. Those who buy index funds benefit from the work of those who investigate, without paying for it.

The debate did not end, though. In 2013 the Nobel Prize in Economics was shared by Fama and Robert Shiller, whose work had shown that stock prices fluctuate much more than the dividends of companies justify, and that over long periods they are partly predictable. The committee did not choose between the two: it rewarded both for their empirical analysis of asset prices.

## Where Is the Information?

The efficient market hypothesis says that a price "contains" information. It is worth asking what that means.

No one knows everything the price of a share reflects. Each investor knows something partial: one understands the industry, another knows the company's managers, another follows the price of raw materials. When they buy and sell, each one pushes the price a little, and the final number ends up summarising knowledge that is not complete in any single head. It is the same idea Hayek had about prices in general, which I wrote about in [The Market as a Computer](/blog/el-mercado-como-computadora).

The paradox adds something stranger. The market's efficiency is a property of the whole that depends on the parts not taking it for granted. If every investor believed the market were perfectly efficient and stopped investigating, the market would stop being efficient. The property only exists while enough people act as if it did not exist.

## References

- Bachelier, L. (1900). Théorie de la spéculation. *Annales scientifiques de l'École Normale Supérieure*, 17, 21–86.
- Fama, E. F. (1970). Efficient Capital Markets: A Review of Theory and Empirical Work. *Journal of Finance*, 25(2), 383–417.
- Grossman, S. J., & Stiglitz, J. E. (1980). On the Impossibility of Informationally Efficient Markets. *American Economic Review*, 70(3), 393–408.
- Roberts, H. V. (1959). Stock-Market "Patterns" and Financial Analysis: Methodological Suggestions. *Journal of Finance*, 14(1), 1–10.
- S&P Dow Jones Indices (2025). *SPIVA U.S. Scorecard, Year-End 2024*.
- Samuelson, P. A. (1965). Proof That Properly Anticipated Prices Fluctuate Randomly. *Industrial Management Review*, 6(2), 41–49.
- Shiller, R. J. (1981). Do Stock Prices Move Too Much to be Justified by Subsequent Changes in Dividends? *American Economic Review*, 71(3), 421–436.`
		},
		es: {
			title: 'La Paradoja de los Mercados Eficientes: Bachelier, el Azar y la Información',
			excerpt:
				'Por qué los precios deberían moverse al azar, por qué igual vemos patrones en ellos, y la demostración de que un mercado perfectamente eficiente no puede existir.',
			body: `## Una Tesis Olvidada

El 29 de marzo de 1900, un joven francés llamado Louis Bachelier defendió su doctorado en matemáticas en la Sorbona. Su tesis, *Théorie de la spéculation*, estudiaba algo que pocos matemáticos tomaban en serio en esa época: los precios de los bonos del gobierno francés en la bolsa de París y las opciones que se negociaban sobre ellos.

Bachelier modeló los cambios de precio como resultado del azar: en cada momento, el precio sube o baja una cantidad pequeña y aleatoria. Con esa idea dedujo las matemáticas de lo que hoy llamamos movimiento browniano, cinco años antes de que Albert Einstein usara las mismas matemáticas en 1905 para explicar el movimiento de las partículas suspendidas en un líquido. Henri Poincaré, su director, elogió el trabajo. Aun así, la tesis recibió la calificación de "honorable", no la de "très honorable" que abría las puertas de las universidades francesas, y Bachelier pasó años en puestos temporales.

Su trabajo quedó olvidado durante medio siglo. En los años cincuenta, el estadístico Leonard Savage envió postales a varios economistas preguntándoles si conocían a Bachelier. Uno de ellos, Paul Samuelson, lo buscó en la biblioteca del MIT y encontró la tesis de 1900. Desde entonces, las ideas de Bachelier pasaron a ser uno de los puntos de partida de la teoría financiera moderna.

## Por Qué los Precios Deberían Ser Impredecibles

En 1965 Samuelson publicó un argumento con un título provocador: "Prueba de que los precios correctamente anticipados fluctúan al azar". La idea es sencilla.

Supongamos que todos supieran que una acción valdrá más mañana. Entonces la comprarían hoy, y al hacerlo empujarían el precio de hoy hacia arriba hasta que la subida esperada desapareciera. Lo mismo pasa al revés con una bajada esperada. Si la gente usa toda la información que tiene, cualquier cambio predecible queda absorbido en el precio antes de ocurrir. Lo que queda son los cambios que nadie podía prever: las noticias de verdad, que por definición llegan al azar.

Dejando de lado el rendimiento normal que compensa por esperar y por el riesgo, esto se escribe así:

$$
\\mathbb{E}\\left[\\,P_{t+1} \\mid \\text{todo lo que se sabe hoy}\\,\\right] = P_t
$$

El mejor pronóstico del precio de mañana es el precio de hoy. Un proceso con esta propiedad se llama **martingala**, y Bachelier ya había llegado a una conclusión parecida: en promedio, la ganancia esperada del especulador es cero.

Hay una consecuencia curiosa. Que los precios sean aleatorios no sería una señal de que el mercado es caótico o irracional, sino de lo contrario: de que usa bien la información. Un precio perfectamente predecible sería un precio que alguien no está aprovechando.

## Ver Patrones en el Azar

Si los precios se mueven al azar, ¿por qué tanta gente asegura ver tendencias, soportes y rebotes en los gráficos?

En 1959 Harry Roberts, estadístico de la Universidad de Chicago, publicó un experimento sencillo. Generó series de precios con números aleatorios, con cambios semanales de un tamaño parecido al de las acciones reales, y las dibujó como gráficos. El resultado se parecía mucho a los gráficos de la bolsa, con todas las formas que los analistas suelen interpretar: subidas sostenidas, techos, caídas bruscas. La Figura 1 repite la idea.

*No hace falta leer la figura para seguir el post; muestra lo mismo que el texto.*

<figure class="fig"><svg viewBox="0 0 400 240" role="img" aria-label="Tres precios simulados con cambios al azar" xmlns="http://www.w3.org/2000/svg"><title>Tres precios simulados con cambios al azar</title><desc>Tres series de 104 semanas que empiezan en 40. Cada semana el precio sube o baja un porcentaje elegido al azar, de alrededor de 2%. Ninguna es una acción real.</desc><line x1="50" y1="200" x2="370" y2="200" class="fig-axis"/><line x1="50" y1="14" x2="50" y2="200" class="fig-axis"/><line x1="50" y1="200.0" x2="370" y2="200.0" class="fig-grid"/><text x="44.0" y="204.0" class="fig-muted" text-anchor="end">25</text><line x1="50" y1="169.0" x2="370" y2="169.0" class="fig-grid"/><text x="44.0" y="173.0" class="fig-muted" text-anchor="end">30</text><line x1="50" y1="138.0" x2="370" y2="138.0" class="fig-grid"/><text x="44.0" y="142.0" class="fig-muted" text-anchor="end">35</text><line x1="50" y1="107.0" x2="370" y2="107.0" class="fig-grid"/><text x="44.0" y="111.0" class="fig-muted" text-anchor="end">40</text><line x1="50" y1="76.0" x2="370" y2="76.0" class="fig-grid"/><text x="44.0" y="80.0" class="fig-muted" text-anchor="end">45</text><line x1="50" y1="45.0" x2="370" y2="45.0" class="fig-grid"/><text x="44.0" y="49.0" class="fig-muted" text-anchor="end">50</text><line x1="50" y1="14.0" x2="370" y2="14.0" class="fig-grid"/><text x="44.0" y="18.0" class="fig-muted" text-anchor="end">55</text><text x="50.0" y="215.0" class="fig-muted" text-anchor="middle">0</text><text x="130.0" y="215.0" class="fig-muted" text-anchor="middle">26</text><text x="210.0" y="215.0" class="fig-muted" text-anchor="middle">52</text><text x="290.0" y="215.0" class="fig-muted" text-anchor="middle">78</text><text x="370.0" y="215.0" class="fig-muted" text-anchor="middle">104</text><text x="210.0" y="234.0" class="fig-muted" text-anchor="middle">semana</text><text x="44.0" y="10.0" class="fig-muted" text-anchor="end">precio</text><path d="M50.0,107.0 L53.1,111.3 L56.2,118.0 L59.2,118.5 L62.3,125.7 L65.4,126.6 L68.5,127.3 L71.5,132.3 L74.6,136.9 L77.7,145.0 L80.8,139.3 L83.8,147.0 L86.9,152.8 L90.0,142.5 L93.1,141.6 L96.2,144.6 L99.2,141.2 L102.3,139.0 L105.4,142.0 L108.5,139.8 L111.5,141.4 L114.6,134.3 L117.7,127.6 L120.8,127.0 L123.8,131.1 L126.9,127.3 L130.0,130.8 L133.1,136.0 L136.2,131.8 L139.2,140.9 L142.3,136.9 L145.4,133.4 L148.5,137.8 L151.5,134.4 L154.6,132.2 L157.7,136.1 L160.8,132.0 L163.8,132.3 L166.9,134.0 L170.0,139.6 L173.1,138.8 L176.2,141.3 L179.2,146.8 L182.3,146.2 L185.4,151.3 L188.5,148.9 L191.5,146.7 L194.6,150.3 L197.7,161.0 L200.8,171.4 L203.8,161.3 L206.9,160.2 L210.0,159.0 L213.1,164.8 L216.2,169.8 L219.2,177.0 L222.3,170.1 L225.4,173.2 L228.5,172.9 L231.5,169.8 L234.6,165.6 L237.7,162.7 L240.8,159.6 L243.8,170.2 L246.9,172.8 L250.0,170.1 L253.1,169.3 L256.2,171.1 L259.2,171.0 L262.3,175.3 L265.4,169.4 L268.5,161.2 L271.5,165.6 L274.6,168.7 L277.7,169.4 L280.8,171.3 L283.8,173.7 L286.9,170.9 L290.0,166.5 L293.1,176.6 L296.2,174.3 L299.2,177.1 L302.3,176.7 L305.4,172.3 L308.5,169.2 L311.5,169.2 L314.6,173.7 L317.7,175.6 L320.8,178.6 L323.8,178.6 L326.9,184.4 L330.0,191.5 L333.1,185.3 L336.2,182.7 L339.2,182.0 L342.3,178.5 L345.4,178.1 L348.5,174.2 L351.5,164.3 L354.6,155.6 L357.7,163.4 L360.8,172.5 L363.8,175.4 L366.9,177.5 L370.0,177.4" class="fig-line fig-s1"/><path d="M50.0,107.0 L53.1,104.2 L56.2,105.6 L59.2,112.3 L62.3,114.8 L65.4,110.1 L68.5,114.0 L71.5,110.1 L74.6,99.7 L77.7,99.5 L80.8,101.0 L83.8,93.3 L86.9,86.1 L90.0,70.9 L93.1,71.8 L96.2,67.9 L99.2,65.8 L102.3,71.0 L105.4,75.6 L108.5,76.5 L111.5,86.1 L114.6,89.0 L117.7,78.2 L120.8,77.6 L123.8,71.8 L126.9,69.4 L130.0,75.3 L133.1,69.8 L136.2,69.4 L139.2,68.9 L142.3,68.0 L145.4,75.8 L148.5,73.0 L151.5,68.1 L154.6,58.6 L157.7,63.5 L160.8,62.2 L163.8,59.4 L166.9,58.6 L170.0,55.3 L173.1,60.7 L176.2,64.0 L179.2,58.5 L182.3,60.1 L185.4,53.4 L188.5,71.1 L191.5,73.6 L194.6,85.8 L197.7,77.8 L200.8,65.2 L203.8,79.6 L206.9,83.8 L210.0,78.5 L213.1,76.9 L216.2,91.3 L219.2,84.6 L222.3,73.4 L225.4,75.8 L228.5,87.8 L231.5,79.7 L234.6,80.2 L237.7,81.8 L240.8,80.1 L243.8,80.4 L246.9,79.0 L250.0,76.2 L253.1,75.3 L256.2,72.8 L259.2,65.7 L262.3,60.7 L265.4,62.0 L268.5,60.1 L271.5,62.4 L274.6,57.4 L277.7,52.7 L280.8,57.5 L283.8,74.2 L286.9,87.9 L290.0,93.9 L293.1,91.1 L296.2,95.1 L299.2,90.8 L302.3,84.7 L305.4,81.8 L308.5,84.0 L311.5,82.8 L314.6,92.0 L317.7,81.5 L320.8,73.4 L323.8,77.9 L326.9,82.8 L330.0,71.2 L333.1,70.7 L336.2,74.4 L339.2,64.2 L342.3,63.9 L345.4,63.2 L348.5,49.7 L351.5,49.6 L354.6,57.1 L357.7,45.7 L360.8,40.9 L363.8,51.7 L366.9,48.7 L370.0,45.2" class="fig-line fig-s2"/><path d="M50.0,107.0 L53.1,114.4 L56.2,106.9 L59.2,124.3 L62.3,113.2 L65.4,103.9 L68.5,107.4 L71.5,117.5 L74.6,115.4 L77.7,108.4 L80.8,112.1 L83.8,114.1 L86.9,103.7 L90.0,109.2 L93.1,106.8 L96.2,108.8 L99.2,121.1 L102.3,117.3 L105.4,116.2 L108.5,124.5 L111.5,117.2 L114.6,114.6 L117.7,112.1 L120.8,112.8 L123.8,119.4 L126.9,116.5 L130.0,114.7 L133.1,112.2 L136.2,121.5 L139.2,116.0 L142.3,115.4 L145.4,118.7 L148.5,121.1 L151.5,123.2 L154.6,112.3 L157.7,109.0 L160.8,117.5 L163.8,112.6 L166.9,122.2 L170.0,128.7 L173.1,123.4 L176.2,128.7 L179.2,125.6 L182.3,124.0 L185.4,129.2 L188.5,129.4 L191.5,127.6 L194.6,123.0 L197.7,119.2 L200.8,114.6 L203.8,123.6 L206.9,121.1 L210.0,125.3 L213.1,113.2 L216.2,106.9 L219.2,96.9 L222.3,100.0 L225.4,100.7 L228.5,105.5 L231.5,113.4 L234.6,114.8 L237.7,112.3 L240.8,118.1 L243.8,114.7 L246.9,107.1 L250.0,108.2 L253.1,110.5 L256.2,104.5 L259.2,111.5 L262.3,95.5 L265.4,100.0 L268.5,103.0 L271.5,96.6 L274.6,85.2 L277.7,85.9 L280.8,88.6 L283.8,97.1 L286.9,97.0 L290.0,106.1 L293.1,107.5 L296.2,115.7 L299.2,124.6 L302.3,137.0 L305.4,139.7 L308.5,139.6 L311.5,139.6 L314.6,137.9 L317.7,143.5 L320.8,144.6 L323.8,144.3 L326.9,140.7 L330.0,141.5 L333.1,143.4 L336.2,154.6 L339.2,156.1 L342.3,153.8 L345.4,154.0 L348.5,147.6 L351.5,157.8 L354.6,158.5 L357.7,145.8 L360.8,134.8 L363.8,137.6 L366.9,137.7 L370.0,141.8" class="fig-line fig-s3"/><text x="376.0" y="49.2" class="fig-text" text-anchor="start">B</text><text x="376.0" y="145.8" class="fig-text" text-anchor="start">C</text><text x="376.0" y="181.4" class="fig-text" text-anchor="start">A</text></svg><figcaption>Figura 1. Tres precios simulados durante dos años, siguiendo la idea de Roberts. Cada semana el precio sube o baja un porcentaje elegido al azar, de alrededor de 2% en promedio. Ninguna serie es una acción real.</figcaption></figure>

Ninguna de las tres series tiene una tendencia ni un patrón: cada semana, el cambio siguiente se elige al azar, sin importar lo que pasó antes. Aun así, cuesta no ver en A una caída larga y sostenida, en B una subida seguida de meses de estancamiento y un nuevo ascenso, y en C un precio tranquilo que de pronto se desploma y luego rebota. Nuestro cerebro busca estructura incluso donde no la hay, y eso hace difícil saber si un patrón en un gráfico es real o un producto del azar.

## La Hipótesis de los Mercados Eficientes

En 1970 Eugene Fama reunió estas ideas en un artículo que le dio nombre a la teoría: la **hipótesis de los mercados eficientes**. Un mercado es eficiente si los precios reflejan toda la información disponible. Fama distinguió tres versiones, según qué se entienda por "información disponible":

- **Débil**: los precios reflejan todos los precios pasados. Estudiar el gráfico no permite predecir el futuro.
- **Semifuerte**: reflejan además toda la información pública, como noticias y estados financieros. Leer el periódico tampoco da ventaja.
- **Fuerte**: reflejan incluso la información privada. Ni siquiera alguien con información interna podría ganarle al mercado.

Los datos respaldaron bastante bien las versiones débil y semifuerte, y casi nadie defiende la fuerte. Hay un chiste viejo al respecto. Un economista camina por la calle con un amigo, y el amigo ve un billete de 20 dólares en el suelo. El economista le dice que no se moleste en recogerlo: si fuera real, alguien ya lo habría tomado.

El chiste apunta a un problema real, y dos economistas lo convirtieron en un teorema.

## La Paradoja

En 1980 Sanford Grossman y Joseph Stiglitz publicaron un artículo titulado "Sobre la imposibilidad de los mercados informacionalmente eficientes". Su argumento parte de algo que la teoría solía ignorar: conseguir información cuesta. Analizar una empresa, leer sus cuentas o entender una industria requiere tiempo y dinero.

Supongamos que un mercado fuera perfectamente eficiente. Entonces el precio ya contendría toda la información, y quien pagara por investigar no descubriría nada que el precio no dijera ya. Nadie tendría razones para pagar por información. Pero si nadie investiga, el precio no puede contener información que nadie tiene. El mercado perfectamente eficiente destruye la razón que lo hacía eficiente.

La salida que propusieron es un equilibrio con un poco de ineficiencia. Sea $\\lambda$ la fracción de personas que pagan un costo $c$ por informarse, y $B(\\lambda)$ el beneficio de hacerlo. Mientras más personas están informadas, más de su información queda reflejada en el precio, y menos vale ser una persona informada más: $B$ baja a medida que $\\lambda$ sube. La gente se sigue informando hasta que el beneficio apenas paga el costo:

$$
B(\\lambda^*) = c
$$

En ese punto $\\lambda^*$, el precio revela mucho de lo que saben los informados, pero no todo. Esa pequeña diferencia es justamente lo que les paga a los informados su trabajo. Si la información no costara nada, $c = 0$, el mercado podría ser perfectamente eficiente. Como siempre cuesta algo, no puede serlo.

## Lo que Dicen los Datos

En la práctica, la paradoja tiene una consecuencia muy concreta. La mayoría de los inversionistas que le pagan a un gestor para que elija acciones obtienen peores resultados que si hubieran comprado un índice que contiene todo el mercado, como el S&P 500. Según S&P Dow Jones Indices, en los 15 años que terminaron en diciembre de 2024 no hubo ninguna categoría de fondos de acciones de Estados Unidos en la que la mayoría de los gestores activos superara a su índice de referencia.

Eso es coherente con Grossman y Stiglitz. El mercado es lo bastante eficiente como para que ganarle sea muy difícil, pero alguien tiene que intentarlo para que eso siga siendo cierto. Quienes compran fondos indexados se benefician del trabajo de quienes investigan, sin pagarlo.

El debate, de todas formas, no terminó. En 2013 el Nobel de Economía lo compartieron Fama y Robert Shiller, cuyo trabajo había mostrado que los precios de las acciones fluctúan mucho más de lo que justifican los dividendos de las empresas, y que en plazos largos son en parte predecibles. El comité no eligió entre los dos: premió a ambos por su análisis empírico de los precios de los activos.

## ¿Dónde Está la Información?

La hipótesis de los mercados eficientes dice que un precio "contiene" información. Vale la pena preguntarse qué significa eso.

Nadie sabe todo lo que refleja el precio de una acción. Cada inversionista sabe algo parcial: uno entiende la industria, otro conoce a los directivos de la empresa, otro sigue el precio de las materias primas. Al comprar y vender, cada uno empuja un poco el precio, y el número final termina resumiendo un conocimiento que no está completo en ninguna cabeza. Es la misma idea que Hayek tenía sobre los precios en general, de la que escribí en [El Mercado como Computadora](/blog/el-mercado-como-computadora).

La paradoja añade algo más extraño. La eficiencia del mercado es una propiedad del conjunto que depende de que las partes no la den por hecha. Si todos los inversionistas creyeran que el mercado es perfectamente eficiente y dejaran de investigar, el mercado dejaría de serlo. La propiedad solo existe mientras suficientes personas actúan como si no existiera.

## Referencias

- Bachelier, L. (1900). Théorie de la spéculation. *Annales scientifiques de l'École Normale Supérieure*, 17, 21–86.
- Fama, E. F. (1970). Efficient Capital Markets: A Review of Theory and Empirical Work. *Journal of Finance*, 25(2), 383–417.
- Grossman, S. J., & Stiglitz, J. E. (1980). On the Impossibility of Informationally Efficient Markets. *American Economic Review*, 70(3), 393–408.
- Roberts, H. V. (1959). Stock-Market "Patterns" and Financial Analysis: Methodological Suggestions. *Journal of Finance*, 14(1), 1–10.
- S&P Dow Jones Indices (2025). *SPIVA U.S. Scorecard, Year-End 2024*.
- Samuelson, P. A. (1965). Proof That Properly Anticipated Prices Fluctuate Randomly. *Industrial Management Review*, 6(2), 41–49.
- Shiller, R. J. (1981). Do Stock Prices Move Too Much to be Justified by Subsequent Changes in Dividends? *American Economic Review*, 71(3), 421–436.`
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
