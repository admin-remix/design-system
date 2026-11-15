import { field, fieldGroup, fieldSet } from '@ui-sdk/core/field'
import { createParts } from '@ui-sdk/web'

createParts(field, {
  root: {
    tag: 'ar-field',
    display: 'block',
    kinds: { invalid: (value) => value !== 'false' },
    render(el, instance) {
      const update = () => {
        for (const error of el.querySelectorAll<HTMLElement>('ar-field-error')) {
          if (error.closest('ar-field') !== el) continue
          if (!('message' in error.dataset) && error.childNodes.length) continue
          error.dataset.message = ''
          const message = (instance.api as { internal: { message: () => string } }).internal.message()
          if (error.textContent !== message) error.textContent = message
        }
      }
      queueMicrotask(update)
      return instance.subscribe(update)
    },
  },
  label: { tag: 'ar-field-label', display: 'block' },
  description: { tag: 'ar-field-description', owners: ['ar-field-set'], display: 'block' },
  error: { tag: 'ar-field-error', display: 'block' },
})

createParts(fieldSet, {
  root: {
    tag: 'ar-field-set',
    display: 'contents',
    children: {
      set: (el) => el.querySelector<HTMLElement>(':scope > fieldset'),
      legend: (el) => el.querySelector<HTMLElement>(':scope > fieldset > legend'),
    },
    optionalChildren: ['legend'],
  },
  legend: { tag: 'ar-field-legend', display: 'block' },
})

createParts(fieldGroup, {
  root: { tag: 'ar-field-group', self: 'group', display: 'block' },
})
