import { select } from '@ui-sdk/core/select'
import { createParts } from '@ui-sdk/web'
import { buttonPart, controlPart } from './register-helpers.ts'

createParts(select, {
  root: {
    tag: 'ar-select',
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
  label: 'ar-select-label',
  trigger: buttonPart('ar-select-trigger'),
  value: 'ar-select-value',
  clear: buttonPart('ar-select-clear'),
  content: 'ar-select-content',
  list: 'ar-select-list',
  input: controlPart('ar-select-input', 'input'),
  empty: 'ar-select-empty',
  status: 'ar-select-status',
  'item-text': 'ar-select-item-text',
  item: 'ar-select-item',
  'item-indicator': 'ar-select-item-indicator',
  group: 'ar-select-group',
  'group-label': 'ar-select-group-label',
  separator: 'ar-select-separator',
  arrow: 'ar-select-arrow',
})
