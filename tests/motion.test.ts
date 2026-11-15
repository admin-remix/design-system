// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  initCounters,
  initHarborMotion,
  initProductTour,
  initProductVideos,
  initReveal,
  initTilt,
} from '../src/motion';

function stubMatchMedia(reduced: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string) =>
      ({
        matches: reduced && query.includes('prefers-reduced-motion'),
        media: query,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        addListener: () => undefined,
        removeListener: () => undefined,
        dispatchEvent: () => false,
        onchange: null,
      }) as MediaQueryList,
  });
}

describe('motion helpers', () => {
  beforeEach(() => {
    stubMatchMedia(false);
  });

  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('marks reveal nodes visible immediately when reduced motion is preferred', () => {
    stubMatchMedia(true);
    document.body.innerHTML = '<div class="ar-reveal">Hello</div>';
    const stop = initReveal();
    const el = document.querySelector('.ar-reveal');
    expect(el?.classList.contains('is-visible')).toBe(true);
    expect(el?.getAttribute('data-visible')).toBe('true');
    stop();
  });

  it('writes the final counter value under reduced motion', () => {
    stubMatchMedia(true);
    document.body.innerHTML = '<span data-count="1200" data-suffix="+">0</span>';
    initCounters();
    expect(document.querySelector('[data-count]')?.textContent).toBe('1,200+');
  });

  it('boots the combined helper without throwing on an empty document', () => {
    expect(() => initHarborMotion()).not.toThrow();
  });

  it('exposes product media helpers', () => {
    expect(typeof initProductVideos).toBe('function');
    expect(typeof initProductTour).toBe('function');
    expect(typeof initTilt).toBe('function');
    expect(() => initProductVideos()).not.toThrow();
    expect(() => initProductTour()).not.toThrow();
    expect(() => initTilt()).not.toThrow();
  });
});
