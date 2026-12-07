import { writable } from 'svelte/store';

export type VimMode = 'NORMAL' | 'HINT';

/** Current mode, shown in the status bar. */
export const vimMode = writable<VimMode>('NORMAL');

/** Keys typed so far in an unfinished sequence (e.g. "g" before "gg"). */
export const vimPending = writable('');

/** Whether the keyboard shortcuts help is open. */
export const vimHelpOpen = writable(false);
