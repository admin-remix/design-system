import { button } from '@ui-sdk/core/button'
import { createParts, wrappedButton } from '@ui-sdk/web'
import { actionOf, buttonPart } from './register-helpers.ts'

const authoredTypes = new WeakMap<Element, string | null>()
const buttonTypes = new Set(['button', 'submit', 'reset'])

function authoredType(el: HTMLElement): 'button' | 'submit' | 'reset' | undefined {
  const inner = wrappedButton(el)
  if (!inner) return undefined
  const current = inner.getAttribute('type')
  const authored = authoredTypes.get(inner)
  const written = authored && buttonTypes.has(authored) ? authored : 'button'
  if (!authoredTypes.has(inner) || current !== written) authoredTypes.set(inner, current)
  const type = authoredTypes.get(inner)
  if (type === 'button' || type === 'submit' || type === 'reset') return type
  return undefined
}

createParts(button, {
  root: {
    ...buttonPart('ar-button'),
    kinds: { type: null },
    options: (el) => ({ type: authoredType(el), action: actionOf(el) }),
  },
})
