import { accordion } from '@ui-sdk/core/accordion'
import { createParts } from '@ui-sdk/web'
import { buttonPart, headingRole, headingTarget } from './register-helpers.ts'

createParts(accordion, {
  root: {
    tag: 'ar-accordion',
    display: 'block',
    api: ['getValue', 'setValue', 'isOpen', 'open', 'close', 'toggle', 'openAll', 'closeAll', 'focus'],
    defaults: { collapsible: true },
    state: {
      value: {
        get: (api) => api.getValue(),
        set: (api, value) => {
          api.setValue(value ?? [])
        },
      },
    },
  },
  item: { tag: 'ar-accordion-item', display: 'block' },
  header: { tag: 'ar-accordion-header', display: 'block', target: headingTarget, render: headingRole },
  trigger: buttonPart('ar-accordion-trigger'),
  panel: { tag: 'ar-accordion-panel', display: 'block' },
})
