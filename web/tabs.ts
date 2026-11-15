import { tabs } from '@ui-sdk/core/tabs'
import { createParts } from '@ui-sdk/web'
import { buttonPart } from './register-helpers.ts'

createParts(tabs, {
  root: {
    tag: 'ar-tabs',
    display: 'block',
    api: ['getValue', 'setValue', 'select', 'focus'],
    defaults: { loop: true },
    state: {
      value: {
        get: (api) => api.getValue(),
        set: (api, value) => {
          api.setValue(value)
        },
      },
    },
  },
  list: { tag: 'ar-tabs-list', display: 'block' },
  tab: { ...buttonPart('ar-tabs-tab'), render: (el) => el.setAttribute('role', 'none') },
  'tab-icon': 'ar-tabs-tab-icon',
  indicator: { tag: 'ar-tabs-indicator', display: 'block' },
  panel: { tag: 'ar-tabs-panel', display: 'block' },
})
