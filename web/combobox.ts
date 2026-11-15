import { combobox } from '@ui-sdk/core/combobox'
import { createParts, wrappedButton, wrappedChild } from '@ui-sdk/web'

createParts(combobox, {
  root: 'ar-combobox',
  label: 'ar-combobox-label',
  input: { tag: 'ar-combobox-input', target: wrappedChild('input'), display: 'contents' },
  trigger: { tag: 'ar-combobox-trigger', target: wrappedButton, display: 'contents' },
  content: 'ar-combobox-content',
  list: 'ar-combobox-list',
  item: 'ar-combobox-item',
  empty: 'ar-combobox-empty',
  clear: { tag: 'ar-combobox-clear', target: wrappedButton, display: 'contents' },
})
