import { browser } from '$app/environment';
import { writable } from 'svelte/store';

// Single source of truth for the available themes.
// Keep the id list in sync with the boot script in src/app.html.
const themeOptions = {
	'gruvbox-light': { label: 'Gruvbox Light', dark: false },
	'gruvbox-dark': { label: 'Gruvbox Dark', dark: true },
	'catppuccin-latte': { label: 'Catppuccin Latte', dark: false },
	'catppuccin-mocha': { label: 'Catppuccin Mocha', dark: true },
	'everforest-light': { label: 'Everforest Light', dark: false },
	'everforest-dark': { label: 'Everforest Dark', dark: true },
	kanagawa: { label: 'Kanagawa', dark: true }
} as const;

export type Theme = keyof typeof themeOptions;

export const themes = Object.keys(themeOptions) as Theme[];

const storageKey = 'theme';
const defaultLight: Theme = 'catppuccin-latte';
const defaultDark: Theme = 'catppuccin-mocha';

export function isTheme(value: unknown): value is Theme {
	return typeof value === 'string' && value in themeOptions;
}

export function themeLabel(value: Theme): string {
	return themeOptions[value].label;
}

export function isDarkTheme(value: Theme): boolean {
	return themeOptions[value].dark;
}

function getInitialTheme(): Theme {
	if (!browser) return defaultLight;
	const saved = (localStorage.getItem(storageKey) || '').trim();
	if (isTheme(saved)) return saved;
	const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
	return prefersDark ? defaultDark : defaultLight;
}

export const theme = writable<Theme>(getInitialTheme());

theme.subscribe((value) => {
	if (!browser) return;
	document.documentElement.setAttribute('data-theme', value);
	try {
		localStorage.setItem(storageKey, value);
	} catch (error) {
		console.warn('Failed to persist the selected theme.', error);
	}
});

function stepTheme(offset: number) {
	theme.update((current) => {
		const idx = themes.indexOf(current);
		return themes[(idx + offset + themes.length) % themes.length];
	});
}

export function nextTheme() {
	stepTheme(1);
}

export function previousTheme() {
	stepTheme(-1);
}

export function setTheme(value: Theme) {
	theme.set(value);
}
