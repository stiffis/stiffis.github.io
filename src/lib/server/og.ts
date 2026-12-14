import { Resvg } from '@resvg/resvg-js';
import { resolve } from 'node:path';

// Share-preview images (1200×630) drawn as SVG and rasterized at build time.
// Colors follow the Everforest Dark theme; the font is bundled (OFL, see fonts/OFL.txt).
const fontDir = resolve('src/lib/server/fonts');
const FONT_FILES = [
	resolve(fontDir, 'JetBrainsMono-Regular.ttf'),
	resolve(fontDir, 'JetBrainsMono-Bold.ttf')
];

const C = {
	base: '#2d353b',
	surface: '#343f44',
	border: '#475258',
	text: '#d3c6aa',
	muted: '#859289',
	accent: '#7fbbb3',
	green: '#a7c080',
	aqua: '#83c092'
};

const W = 1200;
const H = 630;
const CHAR = 0.6; // JetBrains Mono advance width, in em

function escapeXml(text: string) {
	return text
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

function wrap(text: string, maxChars: number) {
	const lines: string[] = [];
	let line = '';
	for (const word of text.split(/\s+/)) {
		const next = line ? `${line} ${word}` : word;
		if (next.length > maxChars && line) {
			lines.push(line);
			line = word;
		} else {
			line = next;
		}
	}
	if (line) lines.push(line);
	return lines;
}

// Largest font size at which the title fits in at most `maxLines` lines.
function fitTitle(title: string, width: number) {
	for (const [size, maxLines] of [
		[68, 3],
		[60, 3],
		[52, 4],
		[44, 4]
	]) {
		const lines = wrap(title, Math.floor(width / (size * CHAR)));
		if (lines.length <= maxLines) return { size, lines };
	}
	const size = 40;
	return { size, lines: wrap(title, Math.floor(width / (size * CHAR))).slice(0, 5) };
}

export function renderOgImage({ title, tags }: { title: string; tags: string[] }): Uint8Array {
	const titleX = 128;
	const { size, lines } = fitTitle(title, W - 90 - titleX);
	const lineHeight = Math.round(size * 1.22);
	const blockHeight = lineHeight * lines.length;
	const areaTop = 170;
	const areaBottom = 490;
	const top = Math.round(areaTop + (areaBottom - areaTop - blockHeight) / 2);

	const titleText = lines
		.map(
			(line, i) =>
				`<text x="${titleX}" y="${top + i * lineHeight + Math.round(size * 0.82)}" font-size="${size}" font-weight="700" fill="${C.text}">${escapeXml(line)}</text>`
		)
		.join('');
	// As many tags as fit to the left of the site name.
	const maxTagChars = Math.floor(
		(W - 90 - 90 - 'stiffis.github.io'.length * 28 * CHAR - 40) / (26 * CHAR)
	);
	let tagText = '';
	for (const tag of tags) {
		const next = tagText ? `${tagText}  ${tag}` : tag;
		if (next.length > maxTagChars) break;
		tagText = next;
	}

	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="JetBrains Mono">
<rect width="${W}" height="${H}" fill="${C.base}"/>
<rect x="40" y="40" width="${W - 80}" height="${H - 80}" rx="20" fill="${C.surface}" stroke="${C.border}" stroke-width="2"/>
<text x="90" y="122" font-size="36" font-weight="700" fill="${C.accent}">❯ Caffeine Overflow</text>
<rect x="90" y="${top}" width="10" height="${blockHeight}" rx="5" fill="${C.green}"/>
${titleText}
<line x1="90" y1="510" x2="${W - 90}" y2="510" stroke="${C.border}" stroke-width="2"/>
<text x="90" y="556" font-size="26" fill="${C.muted}">${escapeXml(tagText)}</text>
<text x="${W - 90}" y="556" font-size="28" font-weight="700" fill="${C.aqua}" text-anchor="end">stiffis.github.io</text>
</svg>`;

	const resvg = new Resvg(svg, {
		font: { fontFiles: FONT_FILES, loadSystemFonts: false, defaultFontFamily: 'JetBrains Mono' }
	});
	return new Uint8Array(resvg.render().asPng());
}
