import { accordion } from '@ui-sdk/core/accordion'
import { createParts, wrappedButton } from '@ui-sdk/web'

createParts(accordion, {
  root: 'ar-accordion',
  item: 'ar-accordion-item',
  header: {
    tag: 'ar-accordion-header',
    target: (el) => el.querySelector('h3') ?? el,
    display: 'contents',
  },
  trigger: { tag: 'ar-accordion-trigger', target: wrappedButton, display: 'contents' },
  panel: 'ar-accordion-panel',
})
