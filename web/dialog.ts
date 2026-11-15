import { dialog } from '@ui-sdk/core/dialog'
import { createParts, wrappedButton } from '@ui-sdk/web'

createParts(dialog, {
  root: 'ar-dialog',
  trigger: { tag: 'ar-dialog-trigger', target: wrappedButton, display: 'contents' },
  backdrop: 'ar-dialog-backdrop',
  content: 'ar-dialog-content',
  title: 'ar-dialog-title',
  description: 'ar-dialog-description',
  close: { tag: 'ar-dialog-close', target: wrappedButton, display: 'contents' },
})
