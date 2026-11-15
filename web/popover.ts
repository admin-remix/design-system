import { popover } from '@ui-sdk/core/popover'
import { createParts, wrappedButton } from '@ui-sdk/web'

createParts(popover, {
  root: 'ar-popover',
  trigger: { tag: 'ar-popover-trigger', target: wrappedButton, display: 'contents' },
  content: 'ar-popover-content',
  title: 'ar-popover-title',
  description: 'ar-popover-description',
  close: { tag: 'ar-popover-close', target: wrappedButton, display: 'contents' },
  arrow: 'ar-popover-arrow',
})
