// Single source of truth for global copy. Edit here, not in components.
export const site = {
  name: 'Denys Runchev',
  title: 'Principal Experience Designer',
  headerTitle: 'Experience Designer', // line under the name in Header (no “Principal”)
  tagline: 'AI & Enterprise UX',
  description:
    'Denys Runchev — Principal Experience Designer. I design complex, AI-powered enterprise products people trust.',
  email: 'hello@runchev.design', // TODO: confirm domain mailbox
  linkedin: 'https://www.linkedin.com/in/', // TODO: add profile slug
  cv: '/cv.pdf', // TODO: drop cv.pdf into /public
  city: 'Kyiv',
  timeZone: 'Europe/Kyiv',
  statement:
    'I design complex, AI-powered enterprise products people trust — and help design teams work AI-native.',
  intro:
    'Ten years across enterprise, data-dense and AI products for clients like Deloitte, CBRE and Hallmark, via SoftServe. Open to roles in the EU.',
} as const;

export const nav = [
  { label: 'Work', href: '/work' },
  { label: 'Lab', href: '/lab' },
  { label: 'About', href: '/about' },
] as const;

// Text only until SoftServe approves logos. Never pair a client with a specific case.
export const clients = [
  'Deloitte',
  'CBRE',
  'Henry Schein',
  'Montblanc',
  'Abbott',
  'Hallmark',
  'Atlassian',
  'DP World',
  'Gopuff',
  'Cigna',
] as const;

export const clientGroups = [
  { names: 'Deloitte, CBRE', sector: 'Consulting, CRE' },
  { names: 'Henry Schein, Abbott, Cigna', sector: 'Healthcare' },
  { names: 'Montblanc, Hallmark', sector: 'Luxury, consumer' },
  { names: 'Atlassian, Gopuff', sector: 'Software' },
  { names: 'DP World', sector: 'Logistics' },
] as const;

export const experience = [
  {
    role: 'Principal Experience Designer, SoftServe',
    years: '2025—',
    short: 'SoftServe · Principal',
    from: '2025',
  },
  {
    role: 'Lead Experience Designer, SoftServe',
    years: '2021—2025',
    short: 'SoftServe · Lead XD',
    from: '2021',
  },
  {
    role: 'Senior UX Designer, SoftServe',
    years: '2019—2021',
    short: 'SoftServe · Senior UX',
    from: '2019',
  },
  {
    role: 'UX Designer, SoftServe',
    years: '2017—2019',
    short: 'SoftServe · UX Designer',
    from: '2017',
  },
  {
    role: 'UX Designer & Mentor, Microsoft IoT Lab',
    years: '2016—2017',
    short: 'Microsoft IoT Lab · UX Designer',
    from: '2016',
  },
  {
    role: 'Designer, Polarix Studio',
    years: '2015',
    short: 'Polarix Studio · Designer',
    from: '2015',
  },
  {
    role: 'Independent Product Designer, Upwork',
    years: '2015—2018',
    short: 'Independent · Upwork',
    from: '2015',
  },
] as const;

export const capabilities = [
  { name: 'Enterprise UX', items: ['Data-dense tools', 'Role-based workflows'] },
  { name: 'AI-native UX', items: ['Copilots & agents', 'Trust & control'] },
  { name: 'Design systems', items: ['Governance'] },
  { name: 'AI in design teams', items: ['Workflows & tooling'] },
] as const;

export const education = [
  { name: 'MSc, Computer Systems & Automation', year: '2012' },
  { name: 'UX Certification, NN/g', year: '[Year]' },
] as const;

// TODO: replace with Denys's own wording.
export const approach = [
  'Strategy before pixels',
  'Systems over screens',
  'AI as a teammate, not a feature',
];
