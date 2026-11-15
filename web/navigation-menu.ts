import { navigationMenu } from '@ui-sdk/core/navigation-menu'
import { createParts } from '@ui-sdk/web'
import { buttonPart } from './register-helpers.ts'

const itemValues = new WeakMap<Element, string>()
let itemCount = 0

function itemOf(el: Element) {
  const item = el.closest('ar-navigation-menu-item')
  if (!item) return itemValues.get(el)
  const written = item.getAttribute('value')
  const value = written || itemValues.get(item) || `item-${++itemCount}`
  if (!written) itemValues.set(item, value)
  itemValues.set(el, value)
  return value
}

createParts(navigationMenu, {
  root: {
    tag: 'ar-navigation-menu',
    display: 'block',
    api: ['getValue', 'setValue', 'isOpen', 'close', 'focus'],
    defaults: { openOnHover: true, closeOnSelect: true },
    kinds: { container: 'string', parent: null },
    state: {
      value: {
        get: (api) => api.getValue(),
        set: (api, value) => {
          api.setValue(value || null)
        },
      },
    },
    render(el, instance) {
      const nested = (instance.get() as { nested?: boolean }).nested
      if (!el.hasAttribute('role') && !nested) el.setAttribute('role', 'navigation')
    },
  },
  // display stays `block` (PartDisplay); horizontal layout is forced in interactive.css.
  list: { tag: 'ar-navigation-menu-list', display: 'block', render: (el) => el.setAttribute('role', 'list') },
  item: {
    tag: 'ar-navigation-menu-item',
    display: 'block',
    render: (el) => el.setAttribute('role', 'listitem'),
  },
  trigger: { ...buttonPart('ar-navigation-menu-trigger'), context: (el) => ({ value: itemOf(el) }) },
  content: { tag: 'ar-navigation-menu-content', display: 'block', context: (el) => ({ value: itemOf(el) }) },
  link: buttonPart('ar-navigation-menu-link'),
  'link-icon': 'ar-navigation-menu-link-icon',
  viewport: 'ar-navigation-menu-viewport',
  indicator: { tag: 'ar-navigation-menu-indicator', display: 'block' },
})
