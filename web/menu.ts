import { menu } from '@ui-sdk/core/menu'
import { createParts, wrappedButton } from '@ui-sdk/web'

createParts(menu, {
  root: 'ar-menu',
  trigger: { tag: 'ar-menu-trigger', target: wrappedButton, display: 'contents' },
  content: 'ar-menu-content',
  item: 'ar-menu-item',
  group: 'ar-menu-group',
  'group-label': 'ar-menu-group-label',
  separator: 'ar-menu-separator',
})
