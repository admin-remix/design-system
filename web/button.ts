import { button } from '@ui-sdk/core/button'
import { createParts, wrappedButton } from '@ui-sdk/web'

createParts(button, {
  root: { tag: 'ar-button', target: wrappedButton, display: 'contents' },
})
