import { checkbox, checkboxGroup } from '@ui-sdk/core/checkbox'
import { createParts } from '@ui-sdk/web'

createParts(checkbox, {
  root: {
    tag: 'ar-checkbox',
    formAssociated: true,
    kinds: { group: null },
    api: ['toggle', 'getChecked', 'setChecked', 'focus'],
    state: {
      checked: {
        get: (api) => api.getChecked(),
        set: (api, value) => {
          api.setChecked(value)
        },
      },
    },
  },
  indicator: 'ar-checkbox-indicator',
})

createParts(checkboxGroup, {
  root: {
    tag: 'ar-checkbox-group',
    self: 'group',
    formAssociated: true,
    api: ['getValue', 'setValue', 'focus'],
    state: {
      value: {
        get: (api) => api.getValue(),
        set: (api, value) => {
          api.setValue(value)
        },
      },
    },
  },
})
