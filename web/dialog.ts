import { dialog } from '@ui-sdk/core/dialog'
import { createParts } from '@ui-sdk/web'
import { actionWhenPresent, buttonPart, popupDescription, popupTitle } from './register-helpers.ts'

createParts(dialog, {
  root: {
    tag: 'ar-dialog',
    api: ['isOpen', 'setOpen', 'open', 'close', 'toggle', 'getPayload', 'focus'],
    defaults: { dismissible: true, modal: true },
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
  trigger: buttonPart('ar-dialog-trigger'),
  backdrop: 'ar-dialog-backdrop',
  content: 'ar-dialog-content',
  title: { tag: 'ar-dialog-title', display: 'block', render: popupTitle },
  description: { tag: 'ar-dialog-description', display: 'block', render: popupDescription },
  close: { ...buttonPart('ar-dialog-close'), context: actionWhenPresent },
  shortcut: {
    tag: 'ar-dialog-shortcut',
    context: (el) => ({
      shortcut: el.closest('ar-dialog-trigger')?.getAttribute('shortcut') ?? undefined,
    }),
  },
})
