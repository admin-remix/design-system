import { toastRegion } from '@ui-sdk/core/toast'
import { createParts, wrappedButton } from '@ui-sdk/web'

createParts(toastRegion, {
  region: 'ar-toast-region',
  list: 'ar-toast-list',
  root: 'ar-toast',
  title: 'ar-toast-title',
  description: 'ar-toast-description',
  action: { tag: 'ar-toast-action', target: wrappedButton, display: 'contents' },
  close: { tag: 'ar-toast-close', target: wrappedButton, display: 'contents' },
})

export { createToaster } from '@ui-sdk/core/toast'
