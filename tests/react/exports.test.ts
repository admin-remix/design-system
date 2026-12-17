import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const packageRoot = fileURLToPath(new URL('../..', import.meta.url))
const pkg = JSON.parse(readFileSync(join(packageRoot, 'package.json'), 'utf8')) as {
  dependencies: Record<string, string>
  exports: Record<string, unknown>
  peerDependencies: Record<string, string>
  files: string[]
}

const harborDist = [
  'button',
  'field',
  'input',
  'textarea',
  'tabs',
  'dialog',
  'popover',
  'select',
  'combobox',
  'toast',
  'checkbox',
  'switch',
  'data-table',
  'schema-form',
] as const

const thinOnly = ['accordion', 'navigation-menu', 'menu', 'collapsible'] as const

describe('Harbor React public exports', () => {
  it('pins @ui-sdk/react with the beta.5 family', () => {
    expect(pkg.dependencies['@ui-sdk/react']).toBe('0.1.0-beta.5')
    expect(pkg.dependencies['@ui-sdk/core']).toBe('0.1.0-beta.5')
  })

  it('exports react root, agent, table, Harbor dist entries, and thin-only parts', () => {
    expect(pkg.exports['./react']).toBe('./react/index.ts')
    expect(pkg.exports['./react/agent']).toBe('./react/agent.ts')
    expect(pkg.exports['./react/table']).toBe('./react/table.tsx')
    expect(pkg.exports['./react/*']).toBeUndefined()
    expect(pkg.files).toContain('react')
    expect(pkg.files).toContain('dist')
    for (const name of harborDist) {
      const entry = pkg.exports[`./react/${name}`] as { types: string; import: string }
      expect(entry.types).toBe(`./dist/react/${name}.d.ts`)
      expect(entry.import).toBe(`./dist/react/${name}.js`)
    }
    for (const name of thinOnly) {
      expect(pkg.exports[`./react/${name}`]).toBe(`./react/${name}.ts`)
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
