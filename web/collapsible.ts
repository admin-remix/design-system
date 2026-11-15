import { collapsible } from '@ui-sdk/core/collapsible'
import { createParts, wrappedButton } from '@ui-sdk/web'

createParts(collapsible, {
  root: 'ar-collapsible',
  trigger: { tag: 'ar-collapsible-trigger', target: wrappedButton, display: 'contents' },
  panel: 'ar-collapsible-panel',
})
