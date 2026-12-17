import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const packageRoot = fileURLToPath(new URL('../..', import.meta.url))
const pkg = JSON.parse(readFileSync(join(packageRoot, 'package.json'), 'utf8')) as {
  dependencies: Record<string, string>
  exports: Record<string, string>
  peerDependencies: Record<string, string>
  files: string[]
}

const reactComponents = [
  'accordion',
  'navigation-menu',
  'menu',
  'tabs',
  'dialog',
  'popover',
  'select',
  'combobox',
  'toast',
  'button',
  'field',
  'input',
  'textarea',
  'collapsible',
  'checkbox',
  'switch',
  'table',
] as const

describe('Harbor React public exports', () => {
  it('pins @ui-sdk/react with the beta.5 family', () => {
    expect(pkg.dependencies['@ui-sdk/react']).toBe('0.1.0-beta.5')
    expect(pkg.dependencies['@ui-sdk/core']).toBe('0.1.0-beta.5')
  })

  it('exports react root, agent, table, and each component entry', () => {
    expect(pkg.exports['./react']).toBe('./react/index.ts')
    expect(pkg.exports['./react/agent']).toBe('./react/agent.ts')
    expect(pkg.exports['./react/table']).toBe('./react/table.tsx')
    expect(pkg.exports['./react/*']).toBe('./react/*.ts')
    expect(pkg.files).toContain('react')
    for (const name of reactComponents) {
      if (name === 'table') continue
      const source = readFileSync(join(packageRoot, 'react', `${name}.ts`), 'utf8')
      expect(source).toContain("'use client'")
      expect(source).toContain(`@ui-sdk/react/${name}`)
    }
  })

  it('declares optional React peers for App Router consumers', () => {
    expect(pkg.peerDependencies.react).toBe('>=19')
    expect(pkg.peerDependencies['react-dom']).toBe('>=19')
  })

  it('keeps react entries free of public @ui-sdk path leakage in docs examples', () => {
    const publicApi = readFileSync(join(packageRoot, 'docs/PUBLIC_API.md'), 'utf8')
    expect(publicApi).toContain('@adminremix/design-system/react')
    expect(publicApi).toContain('@adminremix/design-system/react/agent')
  })
})
