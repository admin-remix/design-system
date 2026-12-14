import { createRequire } from 'node:module'
import { gzipSync } from 'node:zlib'
import * as esbuild from 'esbuild'

const require = createRequire(import.meta.url)

const entries = [
  'accordion',
  'button',
  'checkbox',
  'collapsible',
  'combobox',
  'dialog',
  'field',
  'input',
  'menu',
  'navigation-menu',
  'popover',
  'select',
  'switch',
  'tabs',
  'textarea',
  'toast',
  'agent',
  'table',
]

function gzipBytes(code) {
  return gzipSync(Buffer.from(code, 'utf8')).byteLength
}

const rows = []

for (const name of entries) {
  const entry = name === 'table' ? `./react/table.tsx` : `./react/${name}.ts`
  const result = await esbuild.build({
    entryPoints: [entry],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'browser',
    target: ['es2022'],
    jsx: 'automatic',
    minify: true,
    external: ['react', 'react-dom', 'react/jsx-runtime'],
    absWorkingDir: new URL('..', import.meta.url).pathname,
  })
  const code = result.outputFiles[0].text
  rows.push({
    entry: `@adminremix/design-system/react/${name}`,
    raw: Buffer.byteLength(code, 'utf8'),
    gzip: gzipBytes(code),
  })
}

rows.sort((a, b) => b.gzip - a.gzip)
const totalGzip = rows.reduce((sum, row) => sum + row.gzip, 0)

console.log('Harbor React per-entry minify+gzip (react/react-dom external)\n')
console.log('| Import | raw B | gzip B |')
console.log('| --- | ---: | ---: |')
for (const row of rows) {
  console.log(`| \`${row.entry}\` | ${row.raw} | ${row.gzip} |`)
}
console.log(`\nSum of per-entry gzip (not a shared-chunk app bundle): ${totalGzip} B`)

const kitSource = `
import { Button } from './react/button.ts'
import { Field, FieldLabel } from './react/field.ts'
import { Input } from './react/input.ts'
import { Textarea } from './react/textarea.ts'
import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue } from './react/select.ts'
import { Checkbox, CheckboxIndicator } from './react/checkbox.ts'
import { Switch, SwitchThumb } from './react/switch.ts'
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle, DialogTrigger } from './react/dialog.ts'
import { Tabs, TabsList, TabsPanel, TabsTab } from './react/tabs.ts'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './react/table.tsx'
import { createAgent } from './react/agent.ts'
export { Button, Field, FieldLabel, Input, Textarea, Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue, Checkbox, CheckboxIndicator, Switch, SwitchThumb, Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle, DialogTrigger, Tabs, TabsList, TabsPanel, TabsTab, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, createAgent }
`

const kit = await esbuild.build({
  stdin: {
    contents: kitSource,
    resolveDir: new URL('..', import.meta.url).pathname,
    sourcefile: 'react-kit-entry.ts',
    loader: 'ts',
  },
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'browser',
  target: ['es2022'],
  jsx: 'automatic',
  minify: true,
  external: ['react', 'react-dom', 'react/jsx-runtime'],
})
const kitCode = kit.outputFiles[0].text
console.log(
  `\nShared licenses-style kit (button/field/input/textarea/select/checkbox/switch/dialog/tabs/table/agent): raw ${Buffer.byteLength(kitCode, 'utf8')} B, gzip ${gzipBytes(kitCode)} B`,
)
console.log(`esbuild ${require('esbuild/package.json').version}`)
