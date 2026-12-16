// Single source of all copy, links and metadata.
// Anything not yet provided stays a visible "[[TBD: …]]" string (see docs/V2_SPEC.md §8).

const TBD = (what) => `[[TBD: ${what}]]`;

export const site = {
  name: 'Santiago Ornelas',
  email: 'santiago.ornsan@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/santiago-ornelas/',
  resume: '/resume.pdf',
  resumeFileName: 'Santiago-Ornelas-Resume.pdf',
  meta: { title: 'Santiago Ornelas', description: TBD('site meta description') },
};

// Order here = nav order = order on the page. `id` is the section anchor (#about).
export const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'beyond', label: 'Beyond' },
  { id: 'marathon', label: 'Sydney Marathon Mission', highlight: true },
];

export const nav = {
  cta: { label: 'Contact', href: '#contact' },
  label: 'Primary',
  skipLink: 'Skip to content',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  menuLabel: 'Site menu',
};

export const hero = {
  eyebrow: site.name,
  headline: TBD('Santi'),
  // PRD §6.2 draft, edited by Santi — confirm before launch.
  oneLiner:
    'Started my career in Consulting where I was labelled as top performing. In ~12 months, went from unpaid backend intern at a health-tech startup to launching products at ARQ (backed by YC, Sequoia and Founders Fund).',
  operatorValue: TBD('operator value, 1 line'),
  ambition: TBD('ambition, 1 line'),
  primaryCta: { label: TBD('primary CTA'), href: '#about' },
  resumeCta: 'Resume',
};

// Numbers taken from v1 copy; which proof points to show is TBD (PRD §6.2).
export const proof = [
  { value: '300%', label: 'App growth at Pausa' },
  { value: '2,000+', label: 'Active users at Pausa' },
  { value: 'Top 10%', label: 'CFA Level I, globally' },
];

export const about = {
  heading: 'About',
  lead: TBD('¶1 Who I am'),
  paragraphs: [TBD("¶2 What I've done"), TBD("¶3 Where I'm heading")],
  photo: { src: '/profile.webp', alt: 'Portrait of Santiago Ornelas' },
};

export const experience = {
  heading: 'Experience',
  roles: [
    { title: 'Product Owner', org: 'ARQ', dates: TBD('dates'), impact: TBD('impact line, ≤ 20 words') },
    { title: 'Founding Engineer', org: 'Pausa', dates: 'Sept 2025 – Feb 2026', impact: TBD('impact line, ≤ 20 words') },
    { title: 'Software Engineer Intern', org: 'Pausa', dates: 'Jun – Aug 2025', impact: TBD('impact line, or merge with the entry above') },
    { title: 'Strategy Consultant', org: 'Oliver Wyman', dates: 'Mar – Dec 2024', impact: TBD('impact line, ≤ 20 words') },
    { title: 'Strategy Consultant Intern', org: 'Oliver Wyman', dates: 'Aug 2022 – Jan 2023', impact: TBD('impact line, or merge with the entry above') },
  ],
  educationHeading: 'Education',
  education: [
    { title: 'B.Sc. Finance', org: 'Tec de Monterrey', dates: '2018 – 2022' },
    { title: 'International Excellence Program', org: 'UC Berkeley', dates: '2021' },
    { title: 'CFA Level I, top 10%', org: 'CFA Institute', dates: '2023' },
  ],
};

export const work = {
  heading: 'Selected Work',
  labels: { problem: 'Problem', actions: 'What I did', outcome: 'Outcome' },
  cases: [
    {
      title: 'Pausa',
      role: 'Founding Product & Growth Engineer',
      status: 'Live',
      problem: TBD('problem, 1–2 sentences'),
      // Systems below are from v1 copy; which ones to feature is still TBD (PRD §6.5).
      actions: [
        'AI Mood Tracker: a conversational AI layer that lets users log their emotional state through natural language.',
        'User Analytics Dashboard: an in-app tab that gives users visibility into their own behavior.',
        "Internal Analytics Dashboard: a real-time dashboard that replaced manual spreadsheet tracking and became the team's primary decision-making tool.",
      ],
      outcome: 'Contributed to 300% app growth and over 2,000 active users.',
    },
    {
      title: TBD('case from the Product Owner role, if shareable'),
      role: 'Product Owner · ARQ',
      problem: TBD('problem, 1–2 sentences'),
      actions: [TBD('what I did, ≤ 3 bullets')],
      outcome: TBD('outcome metric'),
    },
    {
      title: 'Synthesis Intelligence',
      role: 'Founder',
      status: TBD('active or archived?'),
      problem: 'Financial analysts spend too much time on information retrieval and too little on insight generation.',
      actions: [
        'Building an AI-powered research tool that parses filings, synthesizes earnings calls and surfaces relevant signals.',
      ],
      outcome: TBD('outcome or current status'),
    },
  ],
};

// Tile picks and wording are condensed from v1 copy; final picks are TBD (PRD §6.6).
export const beyond = {
  heading: 'Beyond Work',
  tiles: [
    { title: 'Training', line: "365 lb squat. 245 lb bench. Thousands of hours of showing up when I didn't feel like it." },
    { title: 'Reading', line: 'I read obsessively: finance, neuroscience, philosophy, history, politics.' },
    { title: 'Football', line: "Die-hard FC Barcelona fan. Pedri's my current favorite." },
    { title: 'Travel', line: '30+ countries, to understand how people think and live in different contexts.' },
  ],
};

export const marathon = {
  heading: 'Sydney Marathon Mission',
  missionHeading: 'The mission',
  mission: [TBD('why you are running the Sydney Marathon, 1–2 short paragraphs')],
  foundationHeading: 'The foundation',
  foundation: {
    name: TBD('foundation name'),
    description: TBD('what the foundation does and why it matters to you, 1–2 sentences'),
    link: { label: TBD('foundation website label'), href: null }, // TBD: foundation website URL
  },
  facts: [
    { label: 'Race', value: TBD('race date') },
    { label: 'Distance', value: '42.2 km' },
    { label: 'Goal', value: TBD('fundraising goal') },
  ],
  donate: { label: TBD('donate button label, e.g. Support the mission'), href: null }, // TBD: fundraising page URL
};

export const contact = {
  heading: "Let's connect", // v1 heading
  // v1 wording — confirm (PRD §6.7).
  location: 'Based in Mexico City (CST). Open to remote opportunities worldwide.',
  channels: [
    { label: 'Email me', href: `mailto:${site.email}` },
    { label: 'LinkedIn', href: site.linkedIn },
    { label: TBD('Book a Call link'), href: null },
  ],
  form: {
    heading: 'Send a message',
    fields: [
      { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', required: true },
      { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
      { name: 'subject', label: 'Subject', type: 'text', required: false },
      { name: 'message', label: 'Message', multiline: true, required: true },
    ],
    submit: 'Send message',
    sending: 'Sending…',
    success: 'Message sent successfully!',
    error: 'Something went wrong. Please email me directly.',
  },
};

export const footer = {
  sectionsHeading: 'Sections',
  linksHeading: 'Elsewhere',
  links: [
    { label: 'LinkedIn', href: site.linkedIn },
    { label: 'Email', href: `mailto:${site.email}` },
    { label: 'Resume', href: site.resume },
  ],
  copyright: `© ${new Date().getFullYear()} ${site.name}`,
};

export const notFound = {
  meta: { title: `Page not found · ${site.name}`, description: 'This page does not exist.' },
  heading: 'Page not found',
  cta: 'Back to home',
};
