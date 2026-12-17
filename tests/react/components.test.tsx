// @vitest-environment jsdom

import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { checkPattern } from '@ui-sdk/core/testing'
import { describe, expect, it } from 'vitest'
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '../../react/accordion.ts'
import { Button } from '../../react/button.ts'
import { Checkbox, CheckboxIndicator } from '../../react/checkbox.ts'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '../../react/collapsible.ts'
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '../../react/dialog.ts'
import { Field, FieldLabel } from '../../react/field.ts'
import { Input } from '../../react/input.ts'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '../../react/menu.ts'
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '../../react/popover.ts'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '../../react/select.ts'
import { Switch, SwitchThumb } from '../../react/switch.ts'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../react/table.tsx'
import { Tabs, TabsList, TabsPanel, TabsTab } from '../../react/tabs.ts'
import { Textarea } from '../../react/textarea.ts'

describe('Harbor React components', () => {
  it('names a button and keeps it keyboard reachable', async () => {
    const user = userEvent.setup()
    let pressed = 0
    render(<Button onClick={() => (pressed += 1)}>Save draft</Button>)
    const button = screen.getByRole('button', { name: 'Save draft' })
    expect(button).toBeTruthy()
    button.focus()
    expect(document.activeElement).toBe(button)
    await user.keyboard('{Enter}')
    expect(pressed).toBe(1)
  })

  it('wires field + input with an accessible name', async () => {
    const user = userEvent.setup()
    render(
      <Field name="workspace">
        <FieldLabel>Workspace name</FieldLabel>
        <Input defaultValue="" />
      </Field>,
    )
    const input = screen.getByLabelText<HTMLInputElement>('Workspace name')
    await user.type(input, 'Harbor')
    expect(input.value).toBe('Harbor')
  })

  it('names a textarea inside a field', async () => {
    const user = userEvent.setup()
    render(
      <Field name="notes">
        <FieldLabel>Notes</FieldLabel>
        <Textarea defaultValue="" />
      </Field>,
    )
    const area = screen.getByLabelText<HTMLTextAreaElement>('Notes')
    await user.type(area, 'Ship it')
    expect(area.value).toBe('Ship it')
  })

  it('checks a checkbox with Space', async () => {
    const user = userEvent.setup()
    render(
      <label>
        <Checkbox aria-label="Accept terms">
          <CheckboxIndicator aria-hidden="true">✓</CheckboxIndicator>
        </Checkbox>
        Accept terms
      </label>,
    )
    const box = screen.getByRole('checkbox', { name: 'Accept terms' })
    expect(box.getAttribute('aria-checked')).toBe('false')
    box.focus()
    await user.keyboard(' ')
    expect(box.getAttribute('aria-checked')).toBe('true')
  })

  it('toggles a switch with Space', async () => {
    const user = userEvent.setup()
    render(
      <label>
        Weekly digest
        <Switch aria-label="Weekly digest">
          <SwitchThumb />
        </Switch>
      </label>,
    )
    const control = screen.getByRole('switch', { name: 'Weekly digest' })
    expect(control.getAttribute('aria-checked')).toBe('false')
    control.focus()
    await user.keyboard(' ')
    expect(control.getAttribute('aria-checked')).toBe('true')
  })

  it('opens a dialog, names it, and returns focus on Escape', async () => {
    const user = userEvent.setup()
    render(
      <Dialog>
        <DialogTrigger>Share project</DialogTrigger>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>Share link</DialogTitle>
          <DialogDescription>Anyone with the link can view.</DialogDescription>
          <DialogClose>Done</DialogClose>
        </DialogContent>
      </Dialog>,
    )
    const trigger = screen.getByRole('button', { name: 'Share project' })
    await user.click(trigger)
    const dialog = screen.getByRole('dialog', { name: 'Share link' })
    expect(dialog).toBeTruthy()
    await checkPattern(dialog, 'dialog')
    await user.keyboard('{Escape}')
    expect(document.activeElement).toBe(trigger)
  })

  it('opens a popover from its trigger', async () => {
    const user = userEvent.setup()
    render(
      <Popover>
        <PopoverTrigger>Open tip</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Tip</PopoverTitle>
          <PopoverDescription>Use Harbor parts in apps.</PopoverDescription>
          <PopoverClose>Close tip</PopoverClose>
        </PopoverContent>
      </Popover>,
    )
    await user.click(screen.getByRole('button', { name: 'Open tip' }))
    expect(screen.getByText('Use Harbor parts in apps.')).toBeTruthy()
  })

  it('opens a menu and activates an item', async () => {
    const user = userEvent.setup()
    let chosen = ''
    render(
      <Menu>
        <MenuTrigger aria-label="Row actions">Actions</MenuTrigger>
        <MenuContent>
          <MenuItem onSelect={() => (chosen = 'edit')}>Edit row</MenuItem>
          <MenuItem onSelect={() => (chosen = 'delete')}>Delete row</MenuItem>
        </MenuContent>
      </Menu>,
    )
    await user.click(screen.getByRole('button', { name: 'Row actions' }))
    await user.click(screen.getByRole('menuitem', { name: 'Edit row' }))
    expect(chosen).toBe('edit')
  })

  it('moves tabs with the keyboard', async () => {
    const user = userEvent.setup()
    render(
      <Tabs defaultValue="overview">
        <TabsList aria-label="License sections">
          <TabsTab value="overview">Overview</TabsTab>
          <TabsTab value="history">History</TabsTab>
        </TabsList>
        <TabsPanel value="overview">Overview panel</TabsPanel>
        <TabsPanel value="history">History panel</TabsPanel>
      </Tabs>,
    )
    const list = screen.getByRole('tablist', { name: 'License sections' })
    await checkPattern(list.parentElement!, 'tabs')
    const overview = within(list).getByRole('tab', { name: 'Overview' })
    overview.focus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'History' }).getAttribute('aria-selected')).toBe(
      'true',
    )
    expect(screen.getByText('History panel')).toBeTruthy()
  })

  it('expands a collapsible with its trigger', async () => {
    const user = userEvent.setup()
    render(
      <Collapsible>
        <CollapsibleTrigger>Show filters</CollapsibleTrigger>
        <CollapsiblePanel>Filter body</CollapsiblePanel>
      </Collapsible>,
    )
    const trigger = screen.getByRole('button', { name: 'Show filters' })
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    await user.click(trigger)
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByText('Filter body')).toBeTruthy()
  })

  it('expands an accordion section', async () => {
    const user = userEvent.setup()
    render(
      <Accordion defaultValue={[]} aria-label="FAQ">
        <AccordionItem value="shipping">
          <AccordionHeader>
            <AccordionTrigger>Shipping options</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>Standard and express.</AccordionPanel>
        </AccordionItem>
      </Accordion>,
    )
    const trigger = screen.getByRole('button', { name: 'Shipping options' })
    await user.click(trigger)
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByText('Standard and express.')).toBeTruthy()
  })

  it('opens a select and chooses an item', async () => {
    const user = userEvent.setup()
    render(
      <Select defaultValue={null}>
        <SelectLabel>Visibility</SelectLabel>
        <SelectTrigger>
          <SelectValue placeholder="Pick one" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="private">Private</SelectItem>
          <SelectItem value="internal">Internal</SelectItem>
        </SelectContent>
      </Select>,
    )
    await user.click(screen.getByRole('combobox', { name: 'Visibility' }))
    await user.click(screen.getByRole('option', { name: 'Internal' }))
    expect(screen.getByRole('combobox', { name: 'Visibility' }).textContent).toContain(
      'Internal',
    )
  })

  it('renders table styling primitives with a caption name', () => {
    render(
      <Table>
        <TableCaption>License inventory</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Seats</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Office</TableCell>
            <TableCell>25</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    )
    expect(screen.getByRole('table', { name: 'License inventory' })).toBeTruthy()
    expect(screen.getByRole('columnheader', { name: 'Name' })).toBeTruthy()
    expect(screen.getByRole('cell', { name: 'Office' })).toBeTruthy()
  })
})
