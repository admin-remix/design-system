import { combobox } from '@ui-sdk/core/combobox'
import { createParts } from '@ui-sdk/web'
import { buttonPart, controlPart } from './register-helpers.ts'

createParts(combobox, {
  root: {
    tag: 'ar-combobox',
    formAssociated: true,
    display: 'contents',
    kinds: { container: 'string' },
    properties: ['filter'],
    api: ['isOpen', 'setOpen', 'open', 'close', 'toggle', 'getValue', 'setValue', 'clear', 'getQuery', 'setQuery', 'focus'],
    defaults: { loop: true, dismissible: true },
    state: {
      open: {
        get: (api) => api.isOpen(),
        set: (api, value: boolean) => {
          api.setOpen(value)
        },
      },
      value: {
        get: (api) => api.getValue(),
        set: (api, value) => {
          api.setValue(value)
        },
      },
      query: {
        get: (api) => api.getQuery(),
        set: (api, value: string) => {
          api.setQuery(value)
        },
      },
    },
  },
  label: 'ar-combobox-label',
  input: controlPart('ar-combobox-input', 'input'),
  trigger: buttonPart('ar-combobox-trigger'),
  clear: buttonPart('ar-combobox-clear'),
  content: 'ar-combobox-content',
  list: 'ar-combobox-list',
  item: 'ar-combobox-item',
  'item-indicator': 'ar-combobox-item-indicator',
  'item-text': 'ar-combobox-item-text',
  group: 'ar-combobox-group',
  'group-label': 'ar-combobox-group-label',
  separator: 'ar-combobox-separator',
  empty: 'ar-combobox-empty',
  status: 'ar-combobox-status',
  arrow: 'ar-combobox-arrow',
})
