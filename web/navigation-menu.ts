import { navigationMenu } from '@ui-sdk/core/navigation-menu'
import { createParts, wrappedButton, wrappedChild } from '@ui-sdk/web'

createParts(navigationMenu, {
  root: 'ar-navigation-menu',
  list: 'ar-navigation-menu-list',
  item: 'ar-navigation-menu-item',
  trigger: { tag: 'ar-navigation-menu-trigger', target: wrappedButton, display: 'contents' },
  content: 'ar-navigation-menu-content',
  link: { tag: 'ar-navigation-menu-link', target: wrappedChild('a'), display: 'contents' },
  viewport: 'ar-navigation-menu-viewport',
})
