import { input, inputGroup, textarea } from '@ui-sdk/core/input'
import { createParts } from '@ui-sdk/web'
import { controlPart, controlProps } from './register-helpers.ts'

const textApi = ['getValue', 'setValue', 'clear', 'focus'] as const

const textState = {
  value: {
    get: (api: { getValue: () => string }) => api.getValue(),
    set: (api: { setValue: (value: string) => boolean }, value: string) => {
      api.setValue(value)
    },
  },
}

createParts(input, {
  root: {
    tag: 'ar-input',
    display: 'contents',
    children: { root: (el) => el.querySelector<HTMLElement>(':scope > input') },
    childProps: controlProps,
    api: [...textApi],
    state: textState,
  },
})

createParts(textarea, {
  root: {
    tag: 'ar-textarea',
    display: 'contents',
    children: { root: (el) => el.querySelector<HTMLElement>(':scope > textarea') },
    childProps: controlProps,
    silent: ['onSubmit'],
    api: [...textApi],
    state: textState,
  },
})

createParts(inputGroup, {
  root: { tag: 'ar-input-group', self: 'group', display: 'block' },
  clear: controlPart('ar-input-clear', 'button'),
})
