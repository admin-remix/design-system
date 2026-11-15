import { tabs } from '@ui-sdk/core/tabs'
import { createParts, wrappedButton } from '@ui-sdk/web'

createParts(tabs, {
  root: { tag: 'ar-tabs', display: 'block' },
  list: { tag: 'ar-tabs-list', display: 'block' },
  tab: { tag: 'ar-tabs-tab', target: wrappedButton, display: 'contents' },
  panel: { tag: 'ar-tabs-panel', display: 'block' },
})
