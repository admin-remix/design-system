// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  initAssembleConsole,
  initCounters,
  initCursorGlow,
  initHarborMotion,
  initLiveChart,
  initParallax,
  initProductTour,
  initProductVideos,
  initReveal,
  initScrollStory,
  initTilt,
  initTyping,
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

  it('exposes craft motion helpers', () => {
    for (const fn of [
      initAssembleConsole,
      initCursorGlow,
      initParallax,
      initScrollStory,
      initLiveChart,
      initTyping,
    ]) {
      expect(typeof fn).toBe('function');
      expect(() => fn()).not.toThrow();
    }
  });

  it('assembles console rows immediately under reduced motion', () => {
    stubMatchMedia(true);
    document.body.innerHTML = `
      <div data-assemble-console>
        <span data-assemble-count>0</span>
        <ul>
          <li data-assemble-row data-status="pending">
            <strong>Cart A</strong>
            <span data-assemble-tag>Grade 6</span>
            <span data-assemble-status-label>Waiting</span>
          </li>
        </ul>
      </div>`;
    initAssembleConsole();
    const row = document.querySelector('[data-assemble-row]');
    expect(row?.classList.contains('is-in')).toBe(true);
    expect(row?.getAttribute('data-status')).toBe('ready');
    expect(document.querySelector('[data-assemble-count]')?.textContent).toBe('1');
  });
});
