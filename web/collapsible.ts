import { collapsible } from '@ui-sdk/core/collapsible'
import { createParts } from '@ui-sdk/web'
import { buttonPart } from './register-helpers.ts'

createParts(collapsible, {
  root: {
    tag: 'ar-collapsible',
    display: 'block',
    api: ['isOpen', 'setOpen', 'open', 'close', 'toggle', 'focus'],
    state: {
      open: {
        get: (api) => api.isOpen(),
        set: (api, value: boolean) => {
          api.setOpen(value)
        },
      },
    },
  },
  trigger: buttonPart('ar-collapsible-trigger'),
  panel: { tag: 'ar-collapsible-panel', display: 'block' },
})
