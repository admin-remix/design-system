import { switchPrimitive } from '@ui-sdk/core/switch'
import { createParts } from '@ui-sdk/web'

createParts(switchPrimitive, {
  root: {
    tag: 'ar-switch',
    formAssociated: true,
    api: ['toggle', 'getChecked', 'setChecked', 'focus'],
    state: {
      checked: {
        get: (api) => api.getChecked(),
        set: (api, value: boolean) => {
          api.setChecked(value)
        },
      },
    },
  },
  thumb: { tag: 'ar-switch-thumb', display: 'block' },
})
