import { JSDOM } from 'jsdom';
import { beforeAll, describe, expect, it } from 'vitest';

describe('web custom elements', () => {
  beforeAll(async () => {
    const dom = new JSDOM('<!doctype html><html><body></body></html>', {
      url: 'http://localhost/',
      pretendToBeVisual: true,
    });
    const { window } = dom;
    Object.assign(globalThis, {
      window,
      document: window.document,
      HTMLElement: window.HTMLElement,
      Element: window.Element,
      Node: window.Node,
      DocumentFragment: window.DocumentFragment,
      MutationObserver: window.MutationObserver,
      customElements: window.customElements,
      HTMLButtonElement: window.HTMLButtonElement,
      HTMLInputElement: window.HTMLInputElement,
      Event: window.Event,
      CustomEvent: window.CustomEvent,
      KeyboardEvent: window.KeyboardEvent,
      FocusEvent: window.FocusEvent,
      getComputedStyle: window.getComputedStyle.bind(window),
      requestAnimationFrame: (cb: FrameRequestCallback) => setTimeout(cb, 0),
      cancelAnimationFrame: (id: number) => clearTimeout(id),
    });
    await import('../web/index.ts');
  });

  it('registers Harbor-prefixed interactive tags', () => {
    for (const tag of [
      'ar-accordion',
      'ar-button',
      'ar-dialog',
      'ar-select',
      'ar-tabs',
      'ar-field',
      'ar-input',
      'ar-navigation-menu',
      'ar-toast-region',
    ]) {
      expect(customElements.get(tag), tag).toBeTypeOf('function');
    }
  });
});
