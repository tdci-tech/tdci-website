export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Us' },
  { href: '#approach', label: 'Our Approach' },
  { href: '#business', label: 'Business Lines' },
  { href: '#impact', label: 'Social Impact' },
]

export const serviceStrip = [
  { href: '#offer-people', icon: 'people', label: 'People &\nworkforce', color: 'text-navy' },
  { href: '#offer-maritime', icon: 'ship', label: 'Maritime\nenterprise', color: 'text-blue' },
  { href: '#offer-strategy', icon: 'target', label: 'Strategy &\nassurance', color: 'text-purple' },
  { href: '#offer-delivery', icon: 'nodes', label: 'Intelligent\ndelivery', color: 'text-[#826412]' },
  { href: '#offer-markets', icon: 'globe', label: 'Markets &\nsupply', color: 'text-navy' },
  { href: '#offer-impact', icon: 'leaf', label: 'Sustainability &\nimpact', color: 'text-purple' },
]

export const offers = [
  {
    id: 'offer-people',
    icon: 'people',
    meta: 'Workforce · Learning',
    title: 'People & workforce',
    summary:
      'Hire, administer and develop the people who carry the strategy, from first engagement through capability building.',
    points: [
      'Employer of record, executive search, RPO, HRO and payroll administration',
      'Global mobility and employee lifecycle support',
      'Corporate, leadership and maritime learning, with training ROI',
    ],
    serves:
      'Employers, investors, growing businesses, maritime professionals and training partners',
  },
  {
    id: 'offer-maritime',
    icon: 'ship',
    meta: 'Maritime operations',
    title: 'Maritime enterprise',
    summary:
      'Support shipowners, managers and crewing partners from market entry through crew readiness and shore-side coordination.',
    points: [
      'Local representation and maritime investor establishment',
      'Crew travel, medical readiness, payroll and shipowner reporting',
      'Shore-side shared services with authorized manpower and training partners',
    ],
    serves: 'Shipowners, ship managers, crewing agencies and maritime investors',
  },
  {
    id: 'offer-strategy',
    icon: 'target',
    meta: 'Consultancy · Governance',
    title: 'Strategy & assurance',
    summary:
      'Turn direction into structure, then hold performance, quality and compliance to that direction.',
    points: [
      'Strategic planning, organizational design and performance management',
      'Process improvement, job architecture and change management',
      'Quality, safety, privacy, business continuity and audit readiness',
    ],
    serves: 'Executives, regulated enterprises, manufacturers and scaling SMEs',
  },
  {
    id: 'offer-delivery',
    icon: 'nodes',
    meta: 'Shared services · Technology',
    title: 'Intelligent delivery',
    summary:
      'Run everyday operations through SLA-based shared services and connected enterprise systems.',
    points: [
      'HR, finance, administration and customer-service outsourcing',
      'Data processing, document management and project support',
      'Enterprise platforms, system integration and responsible AI',
    ],
    serves: 'SMEs, international enterprises, maritime operators and technology partners',
  },
  {
    id: 'offer-markets',
    icon: 'globe',
    meta: 'Growth · Supply chain',
    title: 'Markets & supply',
    summary:
      'Enter markets, develop commercial relationships and coordinate sourcing through to delivery.',
    points: [
      'Strategic marketing, branding, representation and market-entry research',
      'B2B matching, distributor development and commercial intelligence',
      'Sourcing, reverse bidding, logistics and supplier marketplace coordination',
    ],
    serves:
      'Local and international businesses, procurement teams, shipowners, suppliers and SMEs',
  },
  {
    id: 'offer-impact',
    icon: 'leaf',
    meta: 'Sustainability · Social impact',
    title: 'Sustainability & impact',
    summary:
      'Connect business performance with programs that create opportunity for people and communities.',
    points: [
      'Sustainability and CSR program design',
      'ESG and impact measurement',
      'Livelihood partnerships through Transcend and the TDC Foundation',
    ],
    serves: 'Corporate CSR teams, institutions and social enterprises',
  },
]

export const pillars = [
  {
    letter: 'T',
    num: '01',
    title: 'Translate',
    body: 'Turn strategic vision into shared understanding, meaningful direction and actionable objectives.',
    mini: 'Purpose → direction',
    accent: '#0b2d5b',
  },
  {
    letter: 'D',
    num: '02',
    title: 'Decode',
    body: 'Transform fragmented information and ambiguity into meaningful intelligence and informed decisions.',
    mini: 'Complexity → clarity',
    accent: '#1e90ff',
    accentText: '#096ac2',
  },
  {
    letter: 'C',
    num: '03',
    title: 'Connect',
    body: 'Bridge leaders, departments and individuals through aligned priorities and shared accountability.',
    mini: 'Individual effort → impact',
    accent: '#7b3fe4',
  },
  {
    letter: 'I',
    num: '04',
    title: 'Integrate',
    body: 'Unify people, processes, technology, information and performance to advance sustainable growth.',
    mini: 'Silos → unified performance',
    accent: '#d4af37',
    accentText: '#826412',
  },
]

export const divisions = [
  {
    key: 'b1',
    num: 1,
    icon: 'people',
    title: 'Human Capital & Workforce Solutions',
    desc: 'Proposed services for Employers, investors and growing businesses.',
    cat: 'Business division',
    extra: ['Potential clients: Employers, investors and growing businesses.'],
    items: [
      'Employer of Record (EOR)',
      'manpower and executive search',
      'RPO and HRO',
      'payroll administration',
      'global mobility',
      'employee lifecycle support',
    ],
  },
  {
    key: 'b2',
    num: 2,
    icon: 'ship',
    title: 'Maritime Business Solutions',
    desc: 'Proposed services for Shipowners, ship managers, crewing agencies and maritime investors.',
    cat: 'Business division',
    extra: [
      'Potential clients: Shipowners, ship managers, crewing agencies and maritime investors.',
    ],
    items: [
      'Market entry and local representation',
      'maritime investor establishment support',
      'authorized manpower and training partners',
      'crew travel, medical readiness, payroll and shipowner reporting',
      'shore-side shared services',
    ],
  },
  {
    key: 'b3',
    num: 3,
    icon: 'nodes',
    title: 'BPO & Shared Services',
    desc: 'Proposed services for SMEs, international enterprises and maritime operators.',
    cat: 'Business division',
    extra: ['Potential clients: SMEs, international enterprises and maritime operators.'],
    items: [
      'HR, finance and administration outsourcing',
      'customer service',
      'data processing and document management',
      'project support',
      'SLA-based shared services',
    ],
  },
  {
    key: 'b4',
    num: 4,
    icon: 'target',
    title: 'Management Consultancy & Business Transformation',
    desc: 'Proposed services for Executives, enterprises and scaling SMEs.',
    cat: 'Business division',
    extra: ['Potential clients: Executives, enterprises and scaling SMEs.'],
    items: [
      'Strategic planning and organizational development',
      'process improvement and SOPs',
      'job architecture and competency frameworks',
      'performance management',
      'digital transformation and change management',
    ],
  },
  {
    key: 'b5',
    num: 5,
    icon: 'nodes',
    title: 'Technology, AI & Enterprise Intelligence',
    desc: 'Proposed services for Enterprises and technology partners.',
    cat: 'Business division',
    extra: ['Potential clients: Enterprises and technology partners.'],
    items: [
      'enterprise platform licensing and modular deployment',
      'enterprise software engineering',
      'IT infrastructure design and implementation coordination',
      'system integration',
      'responsible AI automation and analytics',
    ],
  },
  {
    key: 'b6',
    num: 6,
    icon: 'globe',
    title: 'Marketing, Business Development & Market Expansion',
    desc: 'Proposed services for Local and international businesses, including Japanese market partners.',
    cat: 'Business division',
    extra: [
      'Potential clients: Local and international businesses, including Japanese market partners.',
    ],
    items: [
      'Strategic marketing and branding',
      'market entry research',
      'business representation',
      'B2B matching and distributor development',
      'commercial intelligence and social commerce',
    ],
  },
  {
    key: 'b7',
    num: 7,
    icon: 'target',
    title: 'Procurement, Supply Chain & Commercial Marketplace',
    desc: 'Proposed services for Procurement teams, shipowners, suppliers and SMEs.',
    cat: 'Business division',
    extra: ['Potential clients: Procurement teams, shipowners, suppliers and SMEs.'],
    items: [
      'Strategic sourcing and vendor development',
      'competitive and reverse bidding support',
      'inventory, warehousing and logistics coordination',
      'commercial marketplace and supplier intelligence',
    ],
  },
  {
    key: 'b8',
    num: 8,
    icon: 'book',
    title: 'Corporate Learning & Professional Development Academy',
    desc: 'Proposed services for Employers, maritime professionals and training partners.',
    cat: 'Business division',
    extra: ['Potential clients: Employers, maritime professionals and training partners.'],
    items: [
      'Corporate learning and leadership development',
      'technical and maritime training coordination',
      'learning needs analysis',
      'customized curriculum',
      'AI-assisted learning and training ROI',
    ],
  },
  {
    key: 'b9',
    num: 9,
    icon: 'target',
    title: 'Risk, Governance, Safety & Compliance',
    desc: 'Proposed services for Regulated enterprises, manufacturers and maritime operators.',
    cat: 'Business division',
    extra: ['Potential clients: Regulated enterprises, manufacturers and maritime operators.'],
    items: [
      'Quality and occupational safety advisory',
      'compliance process design and audit readiness',
      'document governance',
      'business continuity, privacy and AI governance',
      'environmental compliance support',
    ],
  },
  {
    key: 'b10',
    num: 10,
    icon: 'leaf',
    title: 'Corporate Sustainability & Social Impact',
    desc: 'Proposed services for Corporate CSR teams, institutions and social enterprises.',
    cat: 'Business division',
    extra: ['Potential clients: Corporate CSR teams, institutions and social enterprises.'],
    items: [
      'Sustainability and CSR program design',
      'ESG and impact measurement',
      'social enterprise and livelihood partnerships',
      'TDC Foundation and Transcend collaborations',
    ],
  },
]

export const interests = [
  'General partnership',
  'Human Capital & Workforce Solutions',
  'Maritime Business Solutions',
  'BPO & Shared Services',
  'Management Consultancy & Business Transformation',
  'Technology, AI & Enterprise Intelligence',
  'Marketing, Business Development & Market Expansion',
  'Procurement, Supply Chain & Commercial Marketplace',
  'Corporate Learning & Professional Development Academy',
  'Risk, Governance, Safety & Compliance',
  'Corporate Sustainability & Social Impact',
  'Business & HR advisory',
  'Workforce & EOR solutions',
  'Learning & development',
  'Maritime business solutions',
  'Marketing & partnerships',
  'TDC Foundation / Transcend',
]

export const impactCards = [
  { icon: 'book', title: 'Education', body: 'Pathways to learning and growth.' },
  { icon: 'target', title: 'Livelihood', body: 'Opportunities for self-reliance.' },
  { icon: 'people', title: 'Youth empowerment', body: 'Developing future contributors.' },
  { icon: 'heart', title: 'Community impact', body: 'Purpose expressed through action.' },
]

export const impactPoints = [
  'Education, livelihood and youth empowerment',
  'Purpose-led community initiatives',
  'Potential collaboration with institutions and corporate partners',
]

export const brandColors = [
  ['Deep Navy', '#0B2D5B'],
  ['Bright Blue', '#1E90FF'],
  ['Vibrant Purple', '#7B3FE4'],
  ['Gold', '#D4AF37'],
  ['Neutral Grey', '#6B7280'],
]

export const brandRows = [
  ['Typeface', 'Inter / Segoe UI / Arial, with local font fallbacks.'],
  ['Headings', 'Bold, tightly spaced, navy on light backgrounds.'],
  ['Buttons', 'Gold on navy; navy with white text on light surfaces.'],
  ['Visual motif', 'Connected nodes, continuous pathways, and human-centered alignment.'],
  [
    'Photography',
    'Future approved imagery: Filipino-led, internationally diverse teams in credible professional settings.',
  ],
  ['Spacing', 'Generous section spacing, restrained rounded corners and subtle borders.'],
  [
    'Accessibility',
    'High-contrast text, keyboard focus, semantic labels and responsive layouts; verify in production.',
  ],
]

export function divisionMatches(division, query) {
  if (!query) return true
  const haystack = [
    division.title,
    division.desc,
    division.cat,
    ...division.extra,
    ...division.items,
  ]
    .join(' ')
    .toLowerCase()
  return haystack.includes(query)
}
