import { input, inputGroup, textarea } from '@ui-sdk/core/input'
import { createParts, wrappedButton, wrappedChild } from '@ui-sdk/web'

createParts(input, {
  root: { tag: 'ar-input', target: wrappedChild('input'), display: 'contents' },
})

createParts(inputGroup, {
  root: 'ar-input-group',
  clear: { tag: 'ar-input-clear', target: wrappedButton, display: 'contents' },
})

createParts(textarea, {
  root: { tag: 'ar-textarea', target: wrappedChild('textarea'), display: 'contents' },
})
