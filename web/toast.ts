import { createToaster, toast, toastRegion, type Toast, type ToastActionDetails } from '@ui-sdk/core/toast'
import { createParts, wrappedButton } from '@ui-sdk/web'
import { actionOf, buttonPart } from './register-helpers.ts'

type ShownToast = Toast<unknown>

type RegionInstance = {
  get: () => { items?: readonly { toast: ShownToast }[] }
  subscribe: (listener: () => void) => () => void
  api: { internal: { label: (id: string) => void } }
}

const rendered = new WeakMap<HTMLElement, { list: HTMLOListElement; toasts: Map<string, HTMLElement> }>()
const filled = new WeakMap<Element, unknown>()
const dataCloses = new WeakSet<Element>()
const latest = new WeakMap<Element, ShownToast>()
const authorLabels = new WeakMap<HTMLElement, string | undefined>()

function part(tag: string) {
  return document.createElement(tag)
}

function toastButton(tag: string) {
  const wrapper = part(tag)
  const button = part('button')
  button.setAttribute('type', 'button')
  wrapper.append(button)
  return wrapper
}

function fromData() {
  const root = part('ar-toast')
  const content = part('div')
  content.append(part('ar-toast-title'), part('ar-toast-description'))
  root.append(content)
  const close = toastButton('ar-toast-close')
  dataCloses.add(close)
  root.append(toastButton('ar-toast-action'), close)
  return root
}

function fromTemplate(template: HTMLTemplateElement) {
  const root = (template.content.cloneNode(true) as DocumentFragment).querySelector('ar-toast')
  if (!(root instanceof HTMLElement)) return null
  for (const close of root.querySelectorAll<HTMLElement>('ar-toast-close')) {
    const target = wrappedButton(close) ?? close
    if (!target.childNodes.length) dataCloses.add(close)
  }
  return root
}

function cancelOf(el: HTMLElement) {
  return (event: Event | undefined, details: ToastActionDetails) => {
    const root = el.closest('ar-toast')
    return root ? latest.get(root)?.cancel?.onCancel?.(event, details) : undefined
  }
}

function fill(root: HTMLElement, item: ShownToast) {
  latest.set(root, item)
  const contents: [string, unknown][] = [
    ['ar-toast-title', item.title],
    ['ar-toast-description', item.description],
    ['ar-toast-action', item.action?.label],
    ['ar-toast-close', item.cancel?.label],
  ]
    for (const [tag, content] of contents) {
    for (const node of root.querySelectorAll<HTMLElement>(tag)) {
      if (tag === 'ar-toast-close' && !dataCloses.has(node)) continue
      const target = tag === 'ar-toast-action' || tag === 'ar-toast-close' ? wrappedButton(node) ?? node : node
      if (filled.has(target) ? filled.get(target) === content : target.childNodes.length) continue
      node.hidden = content == null
      const child = typeof content === 'string' || typeof content === 'number' ? String(content) : content instanceof Node ? content : null
      target.replaceChildren(...(child == null ? [] : [child]))
      filled.set(target, content)
    }
  }
}

function sync(region: HTMLElement, instance: RegionInstance, refresh = false) {
  const state = rendered.get(region)
  if (!state) return
  const template = region.querySelector(':scope > template')
  const items = instance.get().items ?? []
  const ids = new Set(items.map((item) => item.toast.id))
  for (const [id, el] of state.toasts) {
    if (!ids.has(id)) {
      state.toasts.delete(id)
      el.remove()
    }
  }
  let previous: HTMLElement | null = null
  for (const { toast: item } of items) {
    let el: HTMLElement | undefined = state.toasts.get(item.id)
    if (!el) {
      const created = template instanceof HTMLTemplateElement ? fromTemplate(template) : fromData()
      if (!created) continue
      created.setAttribute('toast', item.id)
      state.toasts.set(item.id, created)
      el = created
    }
    if (refresh || latest.get(el) !== item) {
      fill(el, item)
      const renderToast = (region as HTMLElement & { renderToast?: (toast: ShownToast, el: HTMLElement) => void }).renderToast
      renderToast?.(item, el)
    }
    instance.api.internal.label(item.id)
    const next: ChildNode | null = previous ? previous.nextElementSibling : state.list.firstElementChild
    if (next !== el) state.list.insertBefore(el, next)
    previous = el
  }
}

function render(region: HTMLElement, instance: RegionInstance) {
  if (!rendered.has(region)) {
    const list = document.createElement('ol')
    list.setAttribute('data-slot', 'toast-list')
    region.append(list)
    rendered.set(region, { list, toasts: new Map() })
  }
  sync(region, instance, true)
  return instance.subscribe(() => sync(region, instance))
}

createParts(toastRegion, {
  root: {
    tag: 'ar-toast-region',
    self: 'region',
    display: 'block',
    kinds: { placed: null, label: null },
    properties: ['renderToast'],
    options: (el) => {
      if (!authorLabels.has(el)) authorLabels.set(el, el.getAttribute('aria-label') ?? undefined)
      return { placed: true, label: authorLabels.get(el) }
    },
    api: ['focus', 'pause', 'resume'],
    render: (el, instance) => render(el, instance as RegionInstance),
  },
  toast: {
    tag: 'ar-toast',
    slot: 'root',
    display: 'block',
    context: (el: HTMLElement) => ({ id: el.getAttribute('toast') ?? undefined }),
    render: (el: HTMLElement) => el.setAttribute('role', 'listitem'),
  },
  title: { tag: 'ar-toast-title', display: 'block' },
  description: { tag: 'ar-toast-description', display: 'block' },
  action: {
    ...buttonPart('ar-toast-action'),
    defaults: { dismiss: true },
    context: (el) => ({
      onAction: el.hasAttribute('action') ? actionOf(el) : undefined,
    }),
  },
  close: {
    ...buttonPart('ar-toast-close'),
    context: (el) => ({
      action: dataCloses.has(el) ? cancelOf(el) : el.hasAttribute('action') ? actionOf(el) : undefined,
    }),
  },
})

export { createToaster, toast }
export type { Toast }
