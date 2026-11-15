export const ids = {
  buttons: 'button-row',
  fields: 'field-row',
  layers: 'layers',
  answers: 'answers',
  overlays: 'overlays',
  features: 'feature-cards',
  cards: 'widget-card',
  plans: 'plan-table',
  band: 'call-to-action',
  marks: 'marks',
  note: 'sample-note',
  toast: 'draft-toast',
} as const;

const href = (id: string) => `#${id}`;

export const skipLabel = 'Skip to content';

export const themeLink = {
  toDark: 'Switch to dark',
  toLight: 'Switch to light',
} as const;

export const brand = {
  name: 'Harbor',
  sub: 'Design system',
  mark: 'AR',
} as const;

export const lede =
  'Navy ink and signal orange for AdminRemix, AssetRemix, Chromebook Getter, and Meet Enhancement Suite.';

export const nav = {
  label: 'Page sections',
  links: [
    { href: href(ids.buttons), label: 'Button row' },
    { href: href(ids.fields), label: 'Field row' },
    { href: href(ids.plans), label: 'Plan table' },
    { href: href(ids.answers), label: 'Answer list' },
  ],
  more: {
    label: 'More sections',
    links: [
      { href: href(ids.features), label: 'Feature cards' },
      { href: href(ids.cards), label: 'Widget card' },
      { href: href(ids.marks), label: 'Status marks' },
    ],
  },
} as const;

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'lg';

export type ButtonDemo = {
  label: string;
  variant: ButtonVariant;
  size?: ButtonSize;
} & ({ kind: 'button'; disabled?: boolean } | { kind: 'link'; href: string });

export const heroActions = [
  { href: href(ids.buttons), label: 'Jump to variants', variant: 'primary', size: 'lg' },
  { href: href(ids.answers), label: 'Jump to answers', variant: 'secondary', size: 'lg' },
] as const;

export const proseLink = {
  href: href(ids.answers),
  label: 'Read the font answer',
} as const;

export const buttonRow: readonly ButtonDemo[] = [
  { kind: 'button', variant: 'primary', label: 'Paint a primary action' },
  { kind: 'link', variant: 'secondary', href: href(ids.plans), label: 'Review sample prices' },
  { kind: 'button', variant: 'ghost', label: 'Use a quiet action' },
  { kind: 'link', variant: 'secondary', size: 'sm', href: href(ids.marks), label: 'Use a small action' },
  { kind: 'button', variant: 'secondary', label: 'Keep a local draft', disabled: true },
];

export function buttonClass(variant: ButtonVariant, size?: ButtonSize): string {
  const classes = ['ar-btn', `ar-btn--${variant}`];
  if (size) classes.push(`ar-btn--${size}`);
  return classes.join(' ');
}

export const fields = {
  workspace: {
    label: 'Workspace name',
    hint: 'Shown on the district list.',
    placeholder: 'Lincoln Public Schools',
  },
  product: {
    label: 'Product accent',
    placeholder: 'Choose a product',
    options: [
      { value: 'adminremix', label: 'AdminRemix' },
      { value: 'assetremix', label: 'AssetRemix' },
      { value: 'chromebook-getter', label: 'Chromebook Getter' },
      { value: 'mes', label: 'Meet Enhancement Suite' },
    ],
  },
  district: {
    label: 'District search',
    trigger: 'Show district choices',
    empty: 'No row matches',
    placeholder: 'Search districts',
    options: [
      { value: 'lincoln', label: 'Lincoln Public Schools' },
      { value: 'oakland', label: 'Oakland Unified' },
      { value: 'austin', label: 'Austin ISD' },
    ],
  },
  notify: {
    label: 'Notify email',
    placeholder: 'you@district.org',
  },
  mail: {
    label: 'Send the product mail',
  },
} as const;

export const tabs = {
  label: 'Harbor layers',
  panels: [
    {
      value: 'tokens',
      label: 'Token layer',
      body: 'Ink, orange, space, type, radius, and motion are CSS variables on the page.',
    },
    {
      value: 'type',
      label: 'Type layer',
      body: 'Inter carries the text. Geist carries the display. Geist Mono carries code.',
    },
    {
      value: 'motion',
      label: 'Motion layer',
      body: 'Duration and easing live on the same stylesheet. Reduced motion shortens them.',
    },
  ],
} as const;

export const faq = {
  label: 'Harbor answers',
  items: [
    {
      value: 'import',
      question: 'Which package does a site import?',
      answer: 'A site imports @adminremix/design-system. It does not import @ui-sdk.',
    },
    {
      value: 'dark',
      question: 'How do you preview dark mode?',
      answer: 'Add ?theme=dark to the URL. resolveMode reads that query and sets data-theme. The preview URL is noindex.',
    },
    {
      value: 'fonts',
      question: 'Where are the fonts hosted?',
      answer: 'Inter, Geist, and Geist Mono ship with the package. The stylesheet does not call a font CDN.',
    },
  ],
} as const;

export const dialog = {
  trigger: 'Open the palette dialog',
  title: 'Harbor palette',
  description: 'Navy ink is the text. Signal orange is the action.',
  close: 'Close the palette dialog',
} as const;

export const popover = {
  trigger: 'Open the accent note',
  title: 'Nearest accent',
  description: 'Buttons, eyebrows, and the band use the accent on the nearest parent.',
  close: 'Close the accent note',
} as const;

export const icons = {
  arrow: '<path d="M3.5 8h9M8.5 4l4 4-4 4"/>',
  bell: '<path d="M4 6.5a4 4 0 1 1 8 0c0 3.5 1.5 4.5 1.5 4.5h-11S4 10 4 6.5Z"/><path d="M6.6 13.5a1.5 1.5 0 0 0 2.8 0"/>',
  shield:
    '<path d="M8 1.75 13 3.5v4c0 3.2-2.1 5.6-5 6.75C5.1 13.1 3 10.7 3 7.5v-4L8 1.75Z"/><path d="m6 8 1.4 1.4L10.2 6.6"/>',
  signal: '<path d="M2.5 13.5v-2M6 13.5v-5M9.5 13.5v-8M13 13.5v-11"/>',
  sparkle: '<path d="M8 2.5 9.3 6.7 13.5 8 9.3 9.3 8 13.5 6.7 9.3 2.5 8l4.2-1.3L8 2.5Z"/>',
} as const;

export const features = [
  {
    icon: 'signal',
    title: 'CSS variables',
    body: 'Ink, orange, space, type, radius, and motion are variables on the page.',
  },
  {
    icon: 'sparkle',
    title: 'Three faces',
    body: 'Inter carries the text. Geist carries the display. Geist Mono carries code.',
  },
  {
    icon: 'shield',
    title: 'Product color',
    body: 'AdminRemix, AssetRemix, Chromebook Getter, and Meet Enhancement Suite each keep an accent.',
  },
] as const;

export const cardLink = {
  href: href(ids.answers),
  label: 'Open the install card',
  title: 'Install boundary',
  body: 'The install answer names the only package a site should import.',
} as const;

export const plans = [
  {
    name: 'Free tools',
    price: '$0',
    detail: 'Public tools stay on the free site.',
    action: 'Browse that free row',
    href: href(ids.features),
    variant: 'secondary',
  },
  {
    name: 'District rollout',
    price: 'Quote',
    detail: 'One Harbor accent across a district.',
    action: 'Ask for a district quote',
    href: href(ids.band),
    variant: 'primary',
    accent: 'chromebook-getter',
    featured: true,
  },
  {
    name: 'Device list',
    price: 'Quote',
    detail: 'AssetRemix keeps every device in one list.',
    action: 'Ask for an asset quote',
    href: href(ids.cards),
    variant: 'secondary',
    accent: 'assetremix',
  },
] as const;

export const band = {
  eyebrow: 'AssetRemix',
  title: 'Put every device on one list.',
  body: 'This band wears the AssetRemix accent.',
  primary: { href: href(ids.fields), label: 'Start from an empty field' },
  secondary: { href: href(ids.plans), label: 'Scan the sample plans' },
} as const;

export const badges = [
  { tone: 'neutral', label: 'Beta' },
  { tone: 'success', label: 'AA pair' },
  { tone: 'warning', label: 'Review copy' },
  { tone: 'danger', label: 'Broken token' },
  { tone: 'accent', label: 'Accent' },
] as const;

export const quote = {
  text: 'The orange stays the same orange after the page turns dark.',
  by: 'Sample, from a district technology lead',
} as const;

export const logos = [
  { name: 'AdminRemix', accent: 'adminremix' },
  { name: 'AssetRemix', accent: 'assetremix' },
  { name: 'Chromebook Getter', accent: 'chromebook-getter' },
  { name: 'Meet Enhancement Suite', accent: 'mes' },
] as const;

export const toasts = {
  saved: {
    button: 'Show a saved draft toast',
    title: 'Draft kept locally',
    description: 'It fades on its own.',
  },
  note: {
    button: 'Request the Harbor note',
    title: 'Note stayed on this page',
    description: 'Nothing was sent.',
  },
  dismiss: 'Dismiss this toast',
} as const;

export const footer = {
  about:
    'Harbor is the visual layer for AdminRemix properties. Sites import this package and nothing under @ui-sdk.',
  columns: [
    {
      heading: 'Package',
      links: [
        { href: href(ids.answers), label: 'Import boundary' },
        { href: '/?theme=dark', label: 'Dark preview link' },
        { href: href(ids.layers), label: 'Font faces' },
      ],
    },
    {
      heading: 'On this page',
      links: [
        { href: href(ids.overlays), label: 'Dialog section' },
        { href: href(ids.toast), label: 'Draft toast section' },
        { href: href(ids.note), label: 'Sample note' },
      ],
    },
  ],
} as const;

function words(label: string): string[] {
  return label.toLowerCase().match(/[a-z0-9]+/g) ?? [];
}

function holds(host: readonly string[], query: readonly string[]): boolean {
  return query.every((word) => host.includes(word));
}

export function controlLabels(): string[] {
  return [
    skipLabel,
    themeLink.toDark,
    themeLink.toLight,
    `${brand.name} ${brand.sub}`,
    nav.label,
    ...nav.links.map((link) => link.label),
    nav.more.label,
    ...nav.more.links.map((link) => link.label),
    ...heroActions.map((link) => link.label),
    proseLink.label,
    ...buttonRow.map((item) => item.label),
    fields.workspace.label,
    fields.product.label,
    ...fields.product.options.map((option) => option.label),
    fields.district.label,
    fields.district.trigger,
    fields.district.empty,
    ...fields.district.options.map((option) => option.label),
    fields.notify.label,
    fields.mail.label,
    tabs.label,
    ...tabs.panels.map((panel) => panel.label),
    faq.label,
    ...faq.items.map((item) => item.question),
    dialog.trigger,
    dialog.title,
    dialog.close,
    popover.trigger,
    popover.title,
    popover.close,
    cardLink.label,
    ...plans.map((plan) => plan.action),
    band.primary.label,
    band.secondary.label,
    toasts.saved.button,
    toasts.saved.title,
    toasts.note.button,
    toasts.note.title,
    toasts.dismiss,
    ...footer.columns.flatMap((column) => column.links.map((link) => link.label)),
  ];
}

function assertDistinctLabels(labels: readonly string[]): void {
  const cleaned = labels.map((label) => label.trim());
  for (const label of cleaned) {
    if (words(label).length === 0) throw new Error('A control is missing its name');
  }
  for (let i = 0; i < cleaned.length; i++) {
    for (let j = i + 1; j < cleaned.length; j++) {
      const a = words(cleaned[i]);
      const b = words(cleaned[j]);
      if (holds(a, b) || holds(b, a)) {
        throw new Error(`Control names collide: "${cleaned[i]}" and "${cleaned[j]}"`);
      }
    }
  }
}

assertDistinctLabels(controlLabels());
