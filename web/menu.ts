import { menu } from '@ui-sdk/core/menu'
import { createParts } from '@ui-sdk/web'
import { buttonPart } from './register-helpers.ts'

const menuApi = ['isOpen', 'setOpen', 'open', 'close', 'toggle', 'getPayload', 'focus'] as const

createParts(menu, {
  root: {
    tag: 'ar-menu',
    api: [...menuApi],
    host: { role: 'none' },
    kinds: { container: 'string' },
    defaults: { itemShortcuts: true, loop: true, dismissible: true },
    state: {
      open: {
        get: (api) => api.isOpen(),
        set: (api, value: boolean) => {
          api.setOpen(value)
        },
      },
    },
  },
  trigger: { ...buttonPart('ar-menu-trigger'), render: (el) => el.setAttribute('role', 'none') },
  content: 'ar-menu-content',
  item: { tag: 'ar-menu-item', display: 'block', defaults: { closeOnSelect: true } },
  group: { tag: 'ar-menu-group', display: 'block' },
  'group-label': { tag: 'ar-menu-group-label', display: 'block' },
  separator: { tag: 'ar-menu-separator', display: 'block' },
  shortcut: 'ar-menu-shortcut',
})

createParts(menu, {
  root: {
    tag: 'ar-menu-sub',
    api: [...menuApi],
    display: 'contents',
    host: { role: 'none' },
    defaults: { loop: true },
    kinds: {
      itemShortcuts: null,
      modal: null,
      dismissible: null,
      container: null,
    },
    state: {
      open: {
        get: (api) => api.isOpen(),
        set: (api, value: boolean) => {
          api.setOpen(value)
        },
      },
    },
  },
  trigger: { tag: 'ar-menu-sub-trigger', display: 'block' },
  content: 'ar-menu-sub-content',
})
