import '@adminremix/design-system/web';
import { initHarborMotion } from '@adminremix/design-system/motion';
import { resolveMode, resolvePalette, resolveWarmAccent } from '@adminremix/design-system/theme';
import { toast } from '@adminremix/design-system/web/toast';
import { fields, themeLink, toasts } from '../content.ts';

const params = new URLSearchParams(location.search);
const mode = resolveMode(params);
const onWarmLab = location.pathname === '/warm' || location.pathname === '/warm/';
const palette = onWarmLab ? 'warm' : resolvePalette(params);
document.documentElement.dataset.theme = mode;
if (palette === 'warm') {
  document.documentElement.dataset.palette = 'warm';
  document.documentElement.dataset.accent = resolveWarmAccent(params);
} else {
  delete document.documentElement.dataset.palette;
}

function themeHrefFor(nextMode: 'light' | 'dark'): string {
  const next = new URLSearchParams(location.search);
  if (nextMode === 'dark') next.set('theme', 'dark');
  else next.delete('theme');
  if (document.documentElement.dataset.palette === 'warm') {
    next.set('palette', 'warm');
    next.set('accent', document.documentElement.dataset.accent || 'clay');
  }
  const query = next.toString();
  return query ? `${location.pathname}?${query}` : location.pathname;
}

const themeAnchor = document.querySelector('#theme-link');
if (themeAnchor instanceof HTMLAnchorElement) {
  const dark = mode === 'dark';
  themeAnchor.textContent = dark ? themeLink.toLight : themeLink.toDark;
  themeAnchor.href = themeHrefFor(dark ? 'light' : 'dark');
}

export function syncWarmThemeLink(): void {
  const anchor = document.querySelector('#theme-link');
  if (!(anchor instanceof HTMLAnchorElement)) return;
  const dark = document.documentElement.dataset.theme === 'dark';
  anchor.href = themeHrefFor(dark ? 'light' : 'dark');
}

initHarborMotion();

type Choice = { value: string; label: string };
type ListControl = HTMLElement & { items?: Choice[] };

function bindChoices(selector: string, options: readonly Choice[], onLabel?: (label: string) => void): void {
  const control = document.querySelector(selector);
  if (!(control instanceof HTMLElement)) return;
  const list = control as ListControl;
  list.items = options.map((option) => ({ value: option.value, label: option.label }));
  if (!onLabel) return;
  control.addEventListener('valuechange', (event) => {
    const value = (event as CustomEvent<{ value?: string }>).detail?.value;
    const match = options.find((option) => option.value === value);
    if (match) onLabel(match.label);
  });
}

bindChoices('ar-select', fields.product.options, (label) => {
  const value = document.querySelector('ar-select-value');
  if (value) value.textContent = label;
});
bindChoices('ar-combobox', fields.district.options);

document.querySelector('#show-saved-toast')?.addEventListener('action', () => {
  toast.success(toasts.saved.title, { description: toasts.saved.description });
});

const noteForm = document.querySelector<HTMLFormElement>('#harbor-note');

function showNoteToast(): void {
  if (!noteForm?.reportValidity()) return;
  toast(toasts.note.title, { description: toasts.note.description });
}

document.querySelector('#request-harbor-note')?.addEventListener('action', () => {
  showNoteToast();
});

noteForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  showNoteToast();
});
