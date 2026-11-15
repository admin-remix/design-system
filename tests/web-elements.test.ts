// @vitest-environment jsdom

import { afterEach, beforeAll, describe, expect, it } from 'vitest'

declare global {
  var __UI_SDK_STRICT__: boolean | undefined
}

globalThis.__UI_SDK_STRICT__ = true

globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
}

const internals = HTMLElement.prototype.attachInternals
HTMLElement.prototype.attachInternals = function attachInternals() {
  const form = internals.call(this)
  form.setFormValue ??= () => {}
  form.setValidity ??= () => {}
  form.checkValidity ??= () => true
  form.reportValidity ??= () => true
  const states = {
    add() {},
    delete() {},
    has: () => false,
    clear() {},
  }
  Object.defineProperty(form, 'states', { configurable: true, value: form.states ?? states })
  return form
}
HTMLElement.prototype.showPopover ??= function showPopover() {}
HTMLElement.prototype.hidePopover ??= function hidePopover() {}
Element.prototype.getAnimations ??= () => []
Element.prototype.scrollIntoView ??= function scrollIntoView() {}
Element.prototype.checkVisibility ??= () => true

const tags = [
  'ar-accordion',
  'ar-accordion-item',
  'ar-accordion-header',
  'ar-accordion-trigger',
  'ar-accordion-panel',
  'ar-navigation-menu',
  'ar-navigation-menu-list',
  'ar-navigation-menu-item',
  'ar-navigation-menu-trigger',
  'ar-navigation-menu-content',
  'ar-navigation-menu-link',
  'ar-navigation-menu-link-icon',
  'ar-navigation-menu-viewport',
  'ar-navigation-menu-indicator',
  'ar-menu',
  'ar-menu-trigger',
  'ar-menu-content',
  'ar-menu-item',
  'ar-menu-group',
  'ar-menu-group-label',
  'ar-menu-separator',
  'ar-menu-shortcut',
  'ar-menu-sub',
  'ar-menu-sub-trigger',
  'ar-menu-sub-content',
  'ar-tabs',
  'ar-tabs-list',
  'ar-tabs-tab',
  'ar-tabs-tab-icon',
  'ar-tabs-indicator',
  'ar-tabs-panel',
  'ar-dialog',
  'ar-dialog-trigger',
  'ar-dialog-backdrop',
  'ar-dialog-content',
  'ar-dialog-title',
  'ar-dialog-description',
  'ar-dialog-close',
  'ar-dialog-shortcut',
  'ar-popover',
  'ar-popover-trigger',
  'ar-popover-content',
  'ar-popover-title',
  'ar-popover-description',
  'ar-popover-close',
  'ar-popover-arrow',
  'ar-popover-shortcut',
  'ar-select',
  'ar-select-label',
  'ar-select-trigger',
  'ar-select-value',
  'ar-select-clear',
  'ar-select-content',
  'ar-select-list',
  'ar-select-input',
  'ar-select-empty',
  'ar-select-status',
  'ar-select-item-text',
  'ar-select-item',
  'ar-select-item-indicator',
  'ar-select-group',
  'ar-select-group-label',
  'ar-select-separator',
  'ar-select-arrow',
  'ar-combobox',
  'ar-combobox-label',
  'ar-combobox-input',
  'ar-combobox-trigger',
  'ar-combobox-clear',
  'ar-combobox-content',
  'ar-combobox-list',
  'ar-combobox-item',
  'ar-combobox-item-indicator',
  'ar-combobox-item-text',
  'ar-combobox-group',
  'ar-combobox-group-label',
  'ar-combobox-separator',
  'ar-combobox-empty',
  'ar-combobox-status',
  'ar-combobox-arrow',
  'ar-toast-region',
  'ar-toast',
  'ar-toast-title',
  'ar-toast-description',
  'ar-toast-action',
  'ar-toast-close',
  'ar-button',
  'ar-field',
  'ar-field-label',
  'ar-field-description',
  'ar-field-error',
  'ar-field-set',
  'ar-field-legend',
  'ar-field-group',
  'ar-input',
  'ar-input-group',
  'ar-input-clear',
  'ar-textarea',
  'ar-collapsible',
  'ar-collapsible-trigger',
  'ar-collapsible-panel',
  'ar-checkbox',
  'ar-checkbox-indicator',
  'ar-checkbox-group',
  'ar-switch',
  'ar-switch-thumb',
]

async function mount(html: string) {
  const host = document.createElement('div')
  document.body.append(host)
  host.innerHTML = html
  await new Promise((resolve) => setTimeout(resolve, 0))
  return host
}

describe('harbor elements', () => {
  beforeAll(async () => {
    await import('../web/index.ts')
  })

  afterEach(() => {
    document.body.replaceChildren()
  })

  it('registers harbor tags and leaves the ui-sdk tags unregistered', () => {
    for (const tag of tags) {
      expect(customElements.get(tag), tag).toBeTypeOf('function')
    }
    expect(customElements.get('ui-accordion')).toBeUndefined()
    expect(customElements.get('ar-menu-checkbox-item')).toBeUndefined()
  })

  it('opens an accordion item from its heading button', async () => {
    const host = await mount(`
      <ar-accordion>
        <ar-accordion-item value='a'>
          <ar-accordion-header>
            <h2>
              <ar-accordion-trigger><button type='button'>Question</button></ar-accordion-trigger>
            </h2>
          </ar-accordion-header>
          <ar-accordion-panel>Answer</ar-accordion-panel>
        </ar-accordion-item>
      </ar-accordion>
    `)
    const root = host.querySelector('ar-accordion') as HTMLElement & {
      value: string[]
      collapsible: boolean
      api: { isOpen: (value: string) => boolean }
    }
    const heading = host.querySelector('h2') as HTMLElement
    const button = host.querySelector('button') as HTMLButtonElement
    expect(root.collapsible).toBe(true)
    expect(heading.getAttribute('data-slot')).toBe('accordion-header')
    expect(button.getAttribute('data-slot')).toBe('accordion-trigger')
    button.click()
    expect(root.value).toEqual(['a'])
    expect(button.getAttribute('aria-expanded')).toBe('true')
    expect(root.api.isOpen('a')).toBe(true)
  })

  it('fires action from a button', async () => {
    const host = await mount(`<ar-button><button type='button'>Save</button></ar-button>`)
    const root = host.querySelector('ar-button') as HTMLElement
    const button = host.querySelector('button') as HTMLButtonElement
    let fired = 0
    root.addEventListener('action', () => {
      fired += 1
    })
    button.click()
    expect(fired).toBe(1)
    expect(button.getAttribute('data-slot')).toBe('button')
  })

  it('reads and writes an input value', async () => {
    const host = await mount(`<ar-input><input aria-label='Name' /></ar-input>`)
    const root = host.querySelector('ar-input') as HTMLElement & {
      value: string
      api: { setValue: (value: string) => boolean }
    }
    const input = host.querySelector('input') as HTMLInputElement
    expect(input.getAttribute('data-slot')).toBe('input')
    root.api.setValue('Ada')
    expect(input.value).toBe('Ada')
    expect(root.value).toBe('Ada')
  })

  it('writes a textarea value', async () => {
    const host = await mount(`<ar-textarea><textarea aria-label='Notes'></textarea></ar-textarea>`)
    const root = host.querySelector('ar-textarea') as HTMLElement & { value: string }
    root.value = 'Notes'
    expect((host.querySelector('textarea') as HTMLTextAreaElement).value).toBe('Notes')
  })

  it('toggles a checkbox', async () => {
    const host = await mount(`
      <label>
        Accept terms
        <ar-checkbox>
          <ar-checkbox-indicator aria-hidden='true'></ar-checkbox-indicator>
        </ar-checkbox>
      </label>
    `)
    const box = host.querySelector('ar-checkbox') as HTMLElement & { checked: boolean }
    expect(box.getAttribute('role')).toBe('checkbox')
    box.click()
    expect(box.checked).toBe(true)
    expect(box.getAttribute('aria-checked')).toBe('true')
  })

  it('connects a field label to its input', async () => {
    const host = await mount(`
      <ar-field>
        <ar-field-label>Username</ar-field-label>
        <ar-input><input /></ar-input>
      </ar-field>
    `)
    const label = host.querySelector('ar-field-label') as HTMLElement
    const input = host.querySelector('input') as HTMLInputElement
    expect(label.getAttribute('for')).toBe(input.id)
    expect(input.getAttribute('aria-labelledby')).toContain(label.id)
  })

  it('selects a tab', async () => {
    const host = await mount(`
      <ar-tabs>
        <ar-tabs-list>
          <ar-tabs-tab value='a'><button type='button'>One</button></ar-tabs-tab>
          <ar-tabs-tab value='b'><button type='button'>Two</button></ar-tabs-tab>
        </ar-tabs-list>
        <ar-tabs-panel value='a'>First</ar-tabs-panel>
        <ar-tabs-panel value='b'>Second</ar-tabs-panel>
      </ar-tabs>
    `)
    const root = host.querySelector('ar-tabs') as HTMLElement & { value: string }
    const second = host.querySelectorAll('button')[1] as HTMLButtonElement
    second.click()
    expect(root.value).toBe('b')
    expect(second.getAttribute('aria-selected')).toBe('true')
  })

  it('opens a collapsible', async () => {
    const host = await mount(`
      <ar-collapsible>
        <ar-collapsible-trigger><button type='button'>More</button></ar-collapsible-trigger>
        <ar-collapsible-panel>Body</ar-collapsible-panel>
      </ar-collapsible>
    `)
    const root = host.querySelector('ar-collapsible') as HTMLElement & { open: boolean }
    const button = host.querySelector('button') as HTMLButtonElement
    button.click()
    expect(root.open).toBe(true)
    expect(button.getAttribute('aria-expanded')).toBe('true')
  })

  it('opens a dialog from its trigger', async () => {
    const host = await mount(`
      <ar-dialog>
        <ar-dialog-trigger><button type='button'>Open</button></ar-dialog-trigger>
        <ar-dialog-content>
          <ar-dialog-title>Details</ar-dialog-title>
          <ar-dialog-close><button type='button'>Close</button></ar-dialog-close>
        </ar-dialog-content>
      </ar-dialog>
    `)
    const root = host.querySelector('ar-dialog') as HTMLElement & { open: boolean }
    ;(host.querySelector('ar-dialog-trigger button') as HTMLButtonElement).click()
    expect(root.open).toBe(true)
  })

  it('shows a toast title from the queue', async () => {
    const { toast } = await import('../web/toast.ts')
    const host = await mount(`
      <ar-toast-region>
        <template>
          <ar-toast>
            <ar-toast-title></ar-toast-title>
            <ar-toast-description></ar-toast-description>
            <ar-toast-close><button type='button'>Close</button></ar-toast-close>
          </ar-toast>
        </template>
      </ar-toast-region>
    `)
    toast('Saved', { description: 'The draft is stored.', duration: Infinity })
    await new Promise((resolve) => setTimeout(resolve, 0))
    const region = host.querySelector('ar-toast-region')
    const live = region?.querySelector('ol > ar-toast')
    const title = live?.querySelector('ar-toast-title')
    const description = live?.querySelector('ar-toast-description')
    expect(live).not.toBeNull()
    expect(title?.textContent).toBe('Saved')
    expect(description?.textContent).toBe('The draft is stored.')
  })

  it('lists a named control for an agent', async () => {
    const { createAgent } = await import('../web/agent.ts')
    const agent = createAgent()
    const host = await mount(`<ar-button><button type='button'>Publish</button></ar-button>`)
    const found = agent.snapshot().find((item) => item.label === 'Publish')
    expect(found?.component).toBe('button')
    expect(host.querySelector('button')?.textContent).toBe('Publish')
  })
})
