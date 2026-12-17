// @vitest-environment jsdom

import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { createAgent } from '../../react/agent.ts'
import { Button } from '../../react/button.ts'
import { Field, FieldLabel } from '../../react/field.ts'
import { Input } from '../../react/input.ts'
import { Switch, SwitchThumb } from '../../react/switch.ts'

function AgentLab() {
  return (
    <div>
      <Field name="project">
        <FieldLabel>Project name</FieldLabel>
        <Input defaultValue="" />
      </Field>
      <label>
        Weekly digest
        <Switch aria-label="Weekly digest">
          <SwitchThumb />
        </Switch>
      </label>
      <Button>Publish project</Button>
    </div>
  )
}

test('createAgent snapshot lists named components and act changes them', async () => {
  const agent = createAgent()
  render(<AgentLab />)

  const components = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== 'more')
  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy()
  }
  const labels = components.map((entry) => entry.label)
  for (const label of ['Project name', 'Weekly digest', 'Publish project']) {
    expect(labels, `${label} is missing from the snapshot`).toContain(label)
  }

  const result = await agent.act({
    steps: [
      { ref: 'Project name', action: 'setValue', args: ['Atlas'] },
      { ref: 'Weekly digest', action: 'setChecked', args: [true] },
      { ref: 'Publish project', action: 'press' },
    ],
  })
  expect(result.ok, result.error?.message).toBe(true)
  expect(screen.getByLabelText<HTMLInputElement>('Project name').value).toBe('Atlas')
  expect(
    screen.getByRole('switch', { name: 'Weekly digest' }).getAttribute('aria-checked'),
  ).toBe('true')
})
