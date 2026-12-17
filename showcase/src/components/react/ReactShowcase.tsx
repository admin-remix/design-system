'use client'

import { useMemo, useState } from 'react'
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@adminremix/design-system/react/accordion'
import { createAgent } from '@adminremix/design-system/react/agent'
import { Button } from '@adminremix/design-system/react/button'
import { Checkbox, CheckboxIndicator } from '@adminremix/design-system/react/checkbox'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@adminremix/design-system/react/collapsible'
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
} from '@adminremix/design-system/react/combobox'
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@adminremix/design-system/react/dialog'
import { Field, FieldDescription, FieldLabel } from '@adminremix/design-system/react/field'
import { Input } from '@adminremix/design-system/react/input'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@adminremix/design-system/react/menu'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@adminremix/design-system/react/navigation-menu'
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@adminremix/design-system/react/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@adminremix/design-system/react/select'
import { Switch, SwitchThumb } from '@adminremix/design-system/react/switch'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@adminremix/design-system/react/table'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@adminremix/design-system/react/tabs'
import { Textarea } from '@adminremix/design-system/react/textarea'
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  toast,
} from '@adminremix/design-system/react/toast'

export function ReactShowcase() {
  const agent = useMemo(() => createAgent(), [])
  const [snapshotText, setSnapshotText] = useState('Run snapshot to list agent-visible controls.')
  const [actText, setActText] = useState('Act has not run yet.')

  async function runSnapshot() {
    const components = agent
      .snapshot()
      .filter((entry) => !entry.offPage && entry.component !== 'more')
    setSnapshotText(
      components
        .map((entry) => `${entry.component}: ${entry.label ?? '(unnamed)'} [${(entry.actions ?? []).join(', ')}]`)
        .join('\n'),
    )
  }

  async function runAct() {
    const result = await agent.act({
      steps: [
        { ref: 'Workspace name', action: 'setValue', args: ['Harbor Lab'] },
        { ref: 'Publish project', action: 'press' },
      ],
    })
    setActText(
      result.ok
        ? 'Act ok: set Workspace name to Harbor Lab and pressed Publish project.'
        : `Act failed: ${result.error?.message ?? 'unknown error'}`,
    )
  }

  return (
    <div className="ar-stack">
      <ToastRegion side="bottom" align="end" data-agent-hidden>
        {() => (
          <Toast>
            <ToastTitle />
            <ToastDescription />
            <ToastClose>
              <button type="button">Dismiss</button>
            </ToastClose>
          </Toast>
        )}
      </ToastRegion>

      <section className="ar-section" id="react-agent">
        <div className="ar-container ar-stack">
          <div className="ar-section-head">
            <h2>Agent bridge</h2>
            <p>createAgent snapshot and act against named Harbor React parts.</p>
          </div>
          <div className="ar-btn-row">
            <Button onClick={runSnapshot}>Run agent snapshot</Button>
            <Button className="ar-button--secondary" onClick={runAct}>
              Run agent act
            </Button>
          </div>
          <pre aria-label="Agent snapshot output" className="ar-code-block">
            {snapshotText}
          </pre>
          <p aria-live="polite">{actText}</p>
        </div>
      </section>

      <section className="ar-section ar-section--subtle" id="react-forms">
        <div className="ar-container ar-stack">
          <div className="ar-section-head">
            <h2>Forms</h2>
            <p>Field, input, textarea, select, combobox, checkbox, and switch.</p>
          </div>
          <Field name="workspace">
            <FieldLabel>Workspace name</FieldLabel>
            <Input placeholder="District workspace" />
            <FieldDescription>Shown in agent.snapshot by this label.</FieldDescription>
          </Field>
          <Field name="notes">
            <FieldLabel>Release notes</FieldLabel>
            <Textarea placeholder="What changed" />
          </Field>
          <Select defaultValue={null}>
            <SelectLabel>Visibility</SelectLabel>
            <SelectTrigger>
              <SelectValue placeholder="Choose visibility" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="private">Private</SelectItem>
              <SelectItem value="internal">Internal</SelectItem>
              <SelectItem value="public">Public</SelectItem>
            </SelectContent>
          </Select>
          <Combobox>
            <ComboboxLabel>District search</ComboboxLabel>
            <ComboboxInput placeholder="Type a district" />
            <ComboboxContent>
              <ComboboxList>
                <ComboboxItem value="austin">Austin ISD</ComboboxItem>
                <ComboboxItem value="dallas">Dallas ISD</ComboboxItem>
                <ComboboxItem value="houston">Houston ISD</ComboboxItem>
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <label>
            <Checkbox>
              <CheckboxIndicator aria-hidden="true">✓</CheckboxIndicator>
            </Checkbox>{' '}
            Accept terms
          </label>
          <label>
            Weekly digest
            <Switch aria-label="Weekly digest">
              <SwitchThumb />
            </Switch>
          </label>
        </div>
      </section>

      <section className="ar-section" id="react-overlays">
        <div className="ar-container ar-stack">
          <div className="ar-section-head">
            <h2>Overlays and menus</h2>
            <p>Dialog, popover, menu, and toast.</p>
          </div>
          <div className="ar-btn-row">
            <Dialog>
              <DialogTrigger>Share project</DialogTrigger>
              <DialogBackdrop />
              <DialogContent>
                <DialogTitle>Share link</DialogTitle>
                <DialogDescription>Anyone with the link can view this project.</DialogDescription>
                <DialogClose>Done</DialogClose>
              </DialogContent>
            </Dialog>
            <Popover>
              <PopoverTrigger>Open tip</PopoverTrigger>
              <PopoverContent>
                <PopoverTitle>Harbor tip</PopoverTitle>
                <PopoverDescription>Import only from @adminremix/design-system.</PopoverDescription>
                <PopoverClose>Close tip</PopoverClose>
              </PopoverContent>
            </Popover>
            <Menu>
              <MenuTrigger aria-label="Row actions">Row actions</MenuTrigger>
              <MenuContent>
                <MenuItem>Edit row</MenuItem>
                <MenuItem>Delete row</MenuItem>
              </MenuContent>
            </Menu>
            <Button
              onClick={() =>
                toast('Project published', { description: 'Agents can press Publish project.' })
              }
            >
              Publish project
            </Button>
          </div>
        </div>
      </section>

      <section className="ar-section ar-section--subtle" id="react-structure">
        <div className="ar-container ar-stack">
          <div className="ar-section-head">
            <h2>Structure</h2>
            <p>Tabs, accordion, collapsible, navigation menu, and table.</p>
          </div>
          <Tabs defaultValue="overview">
            <TabsList aria-label="License sections">
              <TabsTab value="overview">Overview</TabsTab>
              <TabsTab value="history">History</TabsTab>
            </TabsList>
            <TabsPanel value="overview">Overview panel for license details.</TabsPanel>
            <TabsPanel value="history">History panel for checkout events.</TabsPanel>
          </Tabs>
          <Accordion defaultValue={['shipping']} aria-label="FAQ">
            <AccordionItem value="shipping">
              <AccordionHeader>
                <AccordionTrigger>Shipping options</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>Standard and express for Chromebooks.</AccordionPanel>
            </AccordionItem>
            <AccordionItem value="returns">
              <AccordionHeader>
                <AccordionTrigger>Returns</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>30-day return window on unused devices.</AccordionPanel>
            </AccordionItem>
          </Accordion>
          <Collapsible>
            <CollapsibleTrigger>Show filters</CollapsibleTrigger>
            <CollapsiblePanel>Manufacturer, tag, and purchase cost filters.</CollapsiblePanel>
          </Collapsible>
          <NavigationMenu aria-label="Product areas">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink href="#react-forms">Forms</NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="#react-overlays">Overlays</NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="#react-structure">Structure</NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <Table>
            <TableCaption>License inventory</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Seats</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Microsoft 365</TableCell>
                <TableCell>120</TableCell>
                <TableCell>Active</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Adobe Creative Cloud</TableCell>
                <TableCell>40</TableCell>
                <TableCell>Renewing</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </section>
    </div>
  )
}
