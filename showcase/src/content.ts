export const ids = {
  logos: 'logos',
  story: 'scroll-story',
  chart: 'live-chart',
  stats: 'stats',
  tour: 'product-tour',
  spotlight: 'screenshot-spotlight',
  bento: 'bento',
  features: 'features',
  pricing: 'pricing',
  quotes: 'quotes',
  faq: 'faq',
  band: 'call-to-action',
  kitchen: 'kitchen-sink',
} as const;

const href = (id: string) => `#${id}`;

export const skipLabel = 'Skip to content';

export const themeLink = {
  toDark: 'Switch to dark',
  toLight: 'Switch to light',
} as const;

export const brand = {
  name: 'AdminRemix',
  sub: 'Harbor design system',
  mark: 'Shuffle',
} as const;

export const lede =
  'Shuffle brand — Night Vinyl, Coral Ink, and Ultraviolet–Apricot mesh for AdminRemix school IT products.';

export const nav = {
  label: 'Page sections',
  links: [
    { href: href(ids.story), label: 'Scroll story' },
    { href: href(ids.tour), label: 'Product tour band' },
    { href: href(ids.pricing), label: 'Plan table' },
    { href: '/components', label: 'Interactive kit' },
    { href: '/react', label: 'React kit' },
  ],
  more: {
    label: 'More sections',
    links: [
      { href: href(ids.chart), label: 'Live chart card' },
      { href: href(ids.spotlight), label: 'Spotlight frame' },
      { href: href(ids.stats), label: 'Live stats' },
      { href: href(ids.faq), label: 'FAQ list' },
    ],
  },
} as const;

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'lg';

export function buttonClass(variant: ButtonVariant, size?: ButtonSize): string {
  const classes = ['ar-btn', `ar-btn--${variant}`];
  if (size) classes.push(`ar-btn--${size}`);
  return classes.join(' ');
}

export const hero = {
  eyebrow: 'Harbor design system',
  title: 'School IT products that feel alive',
  highlight: 'feel alive',
  lede: 'A living Chromebook wave, cursor-reactive glow, and scroll stories — marketing surfaces with depth, not gray boxes.',
  primary: { href: href(ids.story), label: 'Watch the story' },
  secondary: { href: href(ids.pricing), label: 'See sample plans' },
} as const;

export const scrollStory = {
  eyebrow: 'Scroll-driven craft',
  title: 'UI fragments fly in and lock to the runtime',
  steps: [
    {
      id: 'scan',
      title: 'Scan arrives as a living card',
      body: 'A cart fragment drifts in from the edge and docks to the Harbor hub — not a static mock.',
      fragmentLabel: 'Cart scan',
    },
    {
      id: 'policy',
      title: 'Policy packs connect mid-scroll',
      body: 'Connector lines light up as the policy fragment snaps into place beside assign.',
      fragmentLabel: 'Policy pack',
    },
    {
      id: 'ready',
      title: 'Ready state seals the wave',
      body: 'The final fragment lands with a live pulse — the story completes without a carousel.',
      fragmentLabel: 'Ready wave',
    },
  ],
} as const;

export const productVideo = {
  title: 'Harbor district dashboard teaser',
  src: '/media/teaser.mp4',
  srcWebm: '/media/teaser.webm',
  poster: '/media/poster-dashboard.png',
  captions: '/media/teaser-captions.vtt',
  url: 'harbor.adminremix.com',
  playLabel: 'Play Harbor hero teaser',
  expandLabel: 'Expand Harbor hero teaser',
  expandCloseLabel: 'Close Harbor hero video',
  expandTitle: 'Harbor hero product video',
} as const;

export const productTour = {
  eyebrow: 'Scroll the story',
  title: 'A product tour that follows the reader',
  lede: 'Sticky preview media swaps as each step enters the viewport — no carousel tabs required.',
  steps: [
    {
      id: 'inventory',
      title: 'Scan devices in one pass',
      body: 'Chromebook Getter rows keep serial numbers, assignments, and repair flags in a single Harbor table.',
      mediaSrc: '/media/tour-1.svg',
      mediaAlt: 'Placeholder sample app UI for device inventory',
    },
    {
      id: 'assign',
      title: 'Hand off with an accent lane',
      body: 'Getter highlights the next classroom pickup without breaking the shared AdminRemix palette.',
      mediaSrc: '/media/tour-2.svg',
      mediaAlt: 'Placeholder sample app UI for assignment queue',
    },
    {
      id: 'audit',
      title: 'Close the loop in AssetRemix',
      body: 'Asset tiles reuse device frames so finance and IT see the same screenshot language.',
      mediaSrc: '/media/tour-3.svg',
      mediaAlt: 'Placeholder sample app UI for asset audit',
    },
  ],
} as const;

export const spotlight = {
  eyebrow: 'Screenshot spotlight',
  title: 'Pin the details buyers ask about',
  lede: 'Hotspots call out live metrics on a static SVG dashboard. A lens magnifies the accent lane without extra JavaScript libraries.',
  src: '/media/dashboard.svg',
  alt: 'Harbor district dashboard sample screenshot',
  lens: { x: 68, y: 38, zoom: 2.2 },
  hotspots: [
    { x: 22, y: 28, label: 'Devices synced lane', detail: 'Rolling twenty-four hour total' },
    { x: 54, y: 62, label: 'SLA pulse marker', detail: 'District-wide ticket response' },
    { x: 78, y: 44, label: 'Accent plan chip', detail: 'Highlighted district tier row' },
  ],
} as const;

export const floatCards = [
  { label: 'Devices synced', value: '12,480', meta: 'Last 24 hours', position: 'tl' as const },
  { label: 'Ticket SLA', value: '98.4%', meta: 'District average', position: 'tr' as const },
  { label: 'Active suites', value: '4', meta: 'One palette', position: 'bl' as const },
] as const;

export const logos = [
  { name: 'AdminRemix', accent: 'adminremix' },
  { name: 'AssetRemix', accent: 'assetremix' },
  { name: 'Chromebook Getter', accent: 'chromebook-getter' },
  { name: 'Meet Enhancement Suite', accent: 'mes' },
] as const;

export const stats = [
  { label: 'Districts', count: 240, suffix: '+', meta: 'On Harbor accents' },
  { label: 'Devices tracked', count: 180000, suffix: '+', meta: 'Through AssetRemix' },
  { label: 'Contrast pairs', count: 100, suffix: '%', meta: 'WCAG AA checked' },
] as const;

export const bento = [
  {
    title: 'Mesh aurora',
    body: 'Animated Ultraviolet–Apricot–Coral mesh blobs with a static CSS fallback.',
    wide: true,
    accent: true,
    mediaSrc: '/media/poster-dashboard.png',
  },
  {
    title: 'Glass fragments',
    body: 'Floating UI cards layer over the hero with blur and soft shadows.',
  },
  {
    title: 'Device frames',
    body: 'Browser chrome for product screenshots that feel tangible.',
    mediaSrc: '/media/dashboard.svg',
  },
  {
    title: 'Motion that yields',
    body: 'Reveal, counters, and magnetic hover — transform/opacity only.',
    wide: true,
  },
] as const;

export const featureRows = [
  {
    eyebrow: 'Chromebook Getter',
    title: 'Ship inventory workflows that look as sharp as they run.',
    body: 'Feature rows alternate media and copy so product shots stay the visual anchor — not a tiled icon grid.',
    reverse: false,
    mediaSrc: '/media/getter.svg',
    mediaAlt: 'Chromebook Getter inventory screenshot placeholder',
    url: 'getter.adminremix.com',
  },
  {
    eyebrow: 'AssetRemix',
    title: 'One list for every device, painted with Harbor tokens.',
    body: 'Night Vinyl sections, Coral Ink CTAs, and accent-aware buttons keep each product distinct without fracturing the system.',
    reverse: true,
    mediaSrc: '/media/assets.svg',
    mediaAlt: 'AssetRemix device list screenshot placeholder',
    url: 'assets.adminremix.com',
  },
  {
    eyebrow: 'AdminRemix dashboard',
    title: 'District overview panels that stay on-brand in light and dark.',
    body: 'BrowserFrame wraps SVG placeholders today and real captures tomorrow — same chrome, same aspect ratio.',
    reverse: false,
    mediaSrc: '/media/dashboard.svg',
    mediaAlt: 'AdminRemix dashboard screenshot placeholder',
    url: 'harbor.adminremix.com',
  },
] as const;

export const plans = [
  {
    name: 'Free tools',
    price: '$0',
    detail: 'forever',
    features: ['Public widgets', 'Harbor tokens', 'Light + dark'],
    action: 'Browse free tools',
    href: href(ids.bento),
    variant: 'secondary' as const,
  },
  {
    name: 'District',
    price: 'Quote',
    detail: 'per year',
    features: ['Chromebook Getter', 'Shared accents', 'Priority support'],
    action: 'Talk to sales',
    href: href(ids.band),
    variant: 'primary' as const,
    accent: 'chromebook-getter' as const,
    featured: true,
  },
  {
    name: 'Assets',
    price: 'Quote',
    detail: 'per year',
    features: ['AssetRemix suite', 'Device frames', 'Agent-ready UI'],
    action: 'Ask for an asset quote',
    href: href(ids.features),
    variant: 'secondary' as const,
    accent: 'assetremix' as const,
  },
] as const;

export const quotes = [
  {
    quote: 'The gradient hero finally feels like a product page, not a template dump.',
    by: 'Jordan Lee · District technology lead',
  },
  {
    quote: 'Dark mode keeps the same personality. Our techs stopped asking for a “real” theme.',
    by: 'Sam Ortiz · Systems admin',
  },
  {
    quote: 'Counters and reveals make the stats section feel alive without being noisy.',
    by: 'Priya Nair · IT coordinator',
  },
] as const;

export const faq = {
  label: 'Harbor answers',
  items: [
    {
      value: 'import',
      question: 'Which package does a site import?',
      answer: 'Import only @adminremix/design-system. Never import @ui-sdk/* from an app.',
    },
    {
      value: 'motion',
      question: 'How do motion helpers boot?',
      answer: 'Import initHarborMotion from @adminremix/design-system/motion and call it after paint. It no-ops when prefers-reduced-motion is set.',
    },
    {
      value: 'dark',
      question: 'How do you preview dark mode?',
      answer: 'Add ?theme=dark. resolveMode sets data-theme. Mark those URLs noindex.',
    },
  ],
} as const;

export const band = {
  eyebrow: 'Ready when you are',
  title: 'Paint the next AdminRemix surface with Harbor.',
  body: 'Gradients, glass, and agent-ready controls — one sealed package.',
  primary: { href: '/components', label: 'Visit the kit page' },
  secondary: { href: href(ids.pricing), label: 'Scan sample prices' },
} as const;

export const footer = {
  about: 'Harbor is the visual layer for AdminRemix properties. Sites import this package and nothing under @ui-sdk.',
  columns: [
    {
      heading: 'Explore',
      links: [
        { href: href(ids.features), label: 'Feature band' },
        { href: href(ids.pricing), label: 'Pricing table' },
        { href: '/components', label: 'Kit page link' },
      ],
    },
    {
      heading: 'System',
      links: [
        { href: '/?theme=dark', label: 'Dark preview link' },
        { href: href(ids.faq), label: 'FAQ section' },
        { href: href(ids.band), label: 'CTA band' },
      ],
    },
  ],
} as const;

/* —— Component lab (kitchen sink) —— */

export const labIds = {
  buttons: 'button-row',
  fields: 'field-row',
  layers: 'layers',
  answers: 'answers',
  overlays: 'overlays',
  cards: 'widget-card',
  marks: 'marks',
  toast: 'draft-toast',
} as const;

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
      body: 'Mesh stops, glass, space, type, radius, and motion are CSS variables on the page.',
    },
    {
      value: 'type',
      label: 'Type layer',
      body: 'Inter carries UI and body. Bricolage Grotesque carries headings and the wordmark.',
    },
    {
      value: 'motion',
      label: 'Motion layer',
      body: 'Reveal, counters, and drift live in motion.css. Reduced motion shortens them.',
    },
  ],
} as const;

export const dialog = {
  trigger: 'Open the palette dialog',
  title: 'Harbor palette',
  description: 'Night Vinyl is the ink. Coral Ink is the action color. Ultraviolet and Apricot light the mesh.',
  close: 'Close the palette dialog',
} as const;

export const popover = {
  trigger: 'Open the accent note',
  title: 'Nearest accent',
  description: 'Buttons, eyebrows, and the band use the accent on the nearest parent.',
  close: 'Close the accent note',
} as const;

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

export const badges = [
  { tone: 'neutral', label: 'Beta' },
  { tone: 'success', label: 'AA pair' },
  { tone: 'warning', label: 'Review copy' },
  { tone: 'danger', label: 'Broken token' },
  { tone: 'accent', label: 'Accent' },
] as const;

export const buttonRow = [
  { kind: 'button' as const, variant: 'primary' as const, label: 'Paint a primary action' },
  { kind: 'link' as const, variant: 'secondary' as const, href: href(ids.pricing), label: 'Review sample prices' },
  { kind: 'button' as const, variant: 'ghost' as const, label: 'Use a quiet action' },
  { kind: 'link' as const, variant: 'secondary' as const, size: 'sm' as const, href: href(ids.quotes), label: 'Use a small action' },
  { kind: 'button' as const, variant: 'secondary' as const, label: 'Keep a local draft', disabled: true },
];

export const icons = {
  arrow: '<path d="M3.5 8h9M8.5 4l4 4-4 4"/>',
  bell: '<path d="M4 6.5a4 4 0 1 1 8 0c0 3.5 1.5 4.5 1.5 4.5h-11S4 10 4 6.5Z"/><path d="M6.6 13.5a1.5 1.5 0 0 0 2.8 0"/>',
  shield:
    '<path d="M8 1.75 13 3.5v4c0 3.2-2.1 5.6-5 6.75C5.1 13.1 3 10.7 3 7.5v-4L8 1.75Z"/><path d="m6 8 1.4 1.4L10.2 6.6"/>',
  signal: '<path d="M2.5 13.5v-2M6 13.5v-5M9.5 13.5v-8M13 13.5v-11"/>',
  sparkle: '<path d="M8 2.5 9.3 6.7 13.5 8 9.3 9.3 8 13.5 6.7 9.3 2.5 8l4.2-1.3L8 2.5Z"/>',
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
    'Shuffle home lockup',
    nav.label,
    ...nav.links.map((link) => link.label),
    nav.more.label,
    ...nav.more.links.map((link) => link.label),
    hero.primary.label,
    hero.secondary.label,
    'Replay assemble animation',
    'Live demo',
    productVideo.playLabel,
    productVideo.expandLabel,
    productVideo.expandCloseLabel,
    ...productTour.steps.map((step) => step.mediaAlt),
    ...spotlight.hotspots.map((spot) =>
      spot.detail ? `${spot.label}. ${spot.detail}` : spot.label,
    ),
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
