import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = readFileSync(
  resolve(import.meta.dirname, '../styles/interactive.css'),
  'utf8',
)

describe('interactive.css React field selectors', () => {
  it('styles self-slot controls (UI SDK React), not only wrapper>input', () => {
    expect(css).toMatch(/input\[data-slot=['"]input['"]\]/)
    expect(css).toMatch(/textarea\[data-slot=['"]textarea['"]\]/)
    expect(css).toMatch(/input\[data-slot=['"]combobox-input['"]\]/)
    expect(css).toMatch(/button\[data-slot=['"]select-trigger['"]\]/)
  })

  it('keeps legacy wrapper selectors for compound markup', () => {
    expect(css).toMatch(/\[data-slot=['"]input['"]\]\s+input/)
    expect(css).toMatch(/\[data-slot=['"]combobox-input['"]\]\s+input/)
  })

  it('sets desktop min-height 2.5rem and mobile 2.75rem + 1rem type', () => {
    expect(css).toMatch(/min-height:\s*2\.5rem/)
    expect(css).toMatch(/@media\s*\(max-width:\s*767px\)/)
    expect(css).toMatch(/min-height:\s*2\.75rem/)
    expect(css).toMatch(/font-size:\s*1rem/)
  })

  it('forces height:auto so UI SDK fixed height does not win', () => {
    expect(css).toMatch(/height:\s*auto/)
  })
})
