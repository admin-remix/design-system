import { field } from '@ui-sdk/core/field'
import { createParts } from '@ui-sdk/web'

createParts(field, {
  root: 'ar-field',
  label: 'ar-field-label',
  description: 'ar-field-description',
  error: 'ar-field-error',
  control: 'ar-field-control',
})
