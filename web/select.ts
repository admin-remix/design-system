import { select } from '@ui-sdk/core/select'
import { createParts, wrappedButton } from '@ui-sdk/web'

createParts(select, {
  root: 'ar-select',
  label: 'ar-select-label',
  trigger: { tag: 'ar-select-trigger', target: wrappedButton, display: 'contents' },
  value: 'ar-select-value',
  content: 'ar-select-content',
  list: 'ar-select-list',
  item: 'ar-select-item',
  'item-indicator': 'ar-select-item-indicator',
  empty: 'ar-select-empty',
  clear: { tag: 'ar-select-clear', target: wrappedButton, display: 'contents' },
})
