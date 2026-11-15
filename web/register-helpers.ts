import { canceledAction } from '@ui-sdk/core/renderer'
import { wrappedButton, wrappedChild } from '@ui-sdk/web'

const contents = 'contents' as const

export function buttonPart(tag: string) {
  return { tag, target: wrappedButton, display: contents }
}

export function controlPart(tag: string, selector: string) {
  return { tag, target: wrappedChild(selector), display: contents }
}

const heading = ':scope > :is(h1, h2, h3, h4, h5, h6)'

export function headingTarget(el: HTMLElement) {
  return el.querySelector<HTMLElement>(heading) ?? el
}

export function headingRole(el: HTMLElement) {
  if (el.querySelector(heading)) return
  el.setAttribute('role', 'heading')
  if (!el.hasAttribute('aria-level')) el.setAttribute('aria-level', '3')
}

export const controlProps = {
  attributes: ['disabled', 'readonly', 'required'],
  read: (el: HTMLElement) => {
    const field = el as HTMLInputElement
    return {
      disabled: field.disabled,
      readOnly: field.readOnly,
      required: field.required,
    }
  },
}

function waitList() {
  const waiting: Promise<unknown>[] = []
  let dispatching = true
  return {
    waitUntil(promise: Promise<unknown>) {
      if (!dispatching) {
        throw new DOMException(
          'waitUntil() can only be called while the event dispatches.',
          'InvalidStateError',
        )
      }
      waiting.push(promise)
    },
    done() {
      dispatching = false
      return waiting
    },
  }
}

export function actionOf(el: HTMLElement) {
  return (_event: Event | undefined, details: object) => {
    const { waitUntil, done } = waitList()
    const proceed = el.dispatchEvent(
      new CustomEvent('action', {
        cancelable: true,
        composed: true,
        detail: { ...details, waitUntil },
      }),
    )
    const waiting = done()
    if (!proceed) return canceledAction
    return waiting.length ? Promise.all(waiting) : undefined
  }
}

export function actionWhenPresent(el: HTMLElement) {
  return el.hasAttribute('action') ? { action: actionOf(el) } : {}
}

export function popupTitle(el: HTMLElement) {
  if (el.hasAttribute('as-child') || el.hasAttribute('role')) return
  if (el.querySelector('h1, h2, h3, h4, h5, h6, [role=heading]')) return
  el.setAttribute('role', 'heading')
  el.setAttribute('aria-level', '2')
}

export function popupDescription(el: HTMLElement) {
  if (!el.hasAttribute('as-child') && !el.hasAttribute('role')) {
    el.setAttribute('role', 'paragraph')
  }
}
