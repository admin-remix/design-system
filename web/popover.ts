import { popover } from '@ui-sdk/core/popover'
import { createParts } from '@ui-sdk/web'
import { buttonPart, popupDescription, popupTitle } from './register-helpers.ts'

createParts(popover, {
  root: {
    tag: 'ar-popover',
    api: ['isOpen', 'setOpen', 'open', 'close', 'toggle', 'getPayload', 'focus'],
    defaults: { dismissible: true },
    kinds: { container: 'string' },
    state: {
      open: {
        get: (api) => api.isOpen(),
        set: (api, value: boolean) => {
          api.setOpen(value)
        },
      },
    },
  },
  trigger: buttonPart('ar-popover-trigger'),
  content: 'ar-popover-content',
  title: { tag: 'ar-popover-title', display: 'block', render: popupTitle },
  description: { tag: 'ar-popover-description', display: 'block', render: popupDescription },
  close: buttonPart('ar-popover-close'),
  arrow: { tag: 'ar-popover-arrow', display: 'block' },
  shortcut: {
    tag: 'ar-popover-shortcut',
    context: (el) => ({
      shortcut: el.closest('ar-popover-trigger')?.getAttribute('shortcut') ?? undefined,
    }),
  },
})
