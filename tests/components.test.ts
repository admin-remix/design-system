import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Button from '../components/Button.astro';
import CtaBand from '../components/CtaBand.astro';
import FaqAccordion from '../components/FaqAccordion.astro';

describe('components', async () => {
  const container = await AstroContainer.create();

  it('renders a link button with the variant classes and passes extra attributes through', async () => {
    const html = await container.renderToString(Button, {
      props: { href: '/signup', variant: 'secondary', 'data-cta': true },
      slots: { default: 'Start free' },
    });
    expect(html).toMatch(/<a[^>]+href="\/signup"/);
    expect(html).toContain('ar-btn--secondary');
    expect(html).toContain('data-cta');
    expect(html).toContain('Start free');
  });

  it('renders a CTA band with the product accent and both actions', async () => {
    const html = await container.renderToString(CtaBand, {
      props: {
        eyebrow: 'AssetRemix',
        title: 'See every Chromebook in one list.',
        accent: 'assetremix',
        primary: { label: 'Start free', href: 'https://example.com/signup', attrs: { 'data-cta': true } },
        secondary: { label: 'Learn more', href: 'https://example.com/' },
      },
    });
    expect(html).toContain('data-accent="assetremix"');
    expect(html).toContain('See every Chromebook in one list.');
    expect(html).toContain('href="https://example.com/signup"');
    expect(html).toContain('href="https://example.com/"');
  });

  it('renders FAQ items as native details elements', async () => {
    const html = await container.renderToString(FaqAccordion, {
      props: { items: [{ question: 'Is it free?', answer: 'Yes.' }] },
    });
    expect(html).toContain('<details');
    expect(html).toContain('Is it free?');
    expect(html).toContain('Yes.');
  });
});
