// Single source of all copy, links and page metadata.
// Anything not yet provided stays a visible "[[TBD: …]]" string (see docs/V2_SPEC.md §8).

const TBD = (what) => `[[TBD: ${what}]]`;

export const site = {
  name: 'Santiago Ornelas',
  email: 'santiago.ornsan@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/santiago-ornelas/',
  resume: '/resume.pdf',
  resumeFileName: 'Santiago-Ornelas-Resume.pdf',
};

// Order here = menu order = "Next →" order.
export const pages = [
  { key: 'home', path: '/', label: 'Home', meta: { title: site.name, description: TBD('Home meta description') } },
  { key: 'about', path: '/about', label: 'About', meta: { title: `About · ${site.name}`, description: TBD('About meta description') } },
  { key: 'experience', path: '/experience', label: 'Experience', meta: { title: `Experience · ${site.name}`, description: TBD('Experience meta description') } },
  { key: 'work', path: '/work', label: 'Selected Work', meta: { title: `Selected Work · ${site.name}`, description: TBD('Work meta description') } },
  { key: 'beyond', path: '/beyond', label: 'Beyond Work', meta: { title: `Beyond Work · ${site.name}`, description: TBD('Beyond meta description') } },
  { key: 'contact', path: '/contact', label: 'Contact', meta: { title: `Contact · ${site.name}`, description: TBD('Contact meta description') } },
];

export const ui = {
  skipLink: 'Skip to content',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  menuLabel: 'Site menu',
  next: 'Next',
};

export const home = {
  eyebrow: site.name,
  headline: TBD('headline, e.g. name + role'),
  // PRD §6.2 draft — confirm before launch.
  oneLiner:
    'Left management consulting as a top performer to build in tech. In ~18 months, went from backend intern at a health-tech startup to launching crypto products at ARQ (backed by YC, Sequoia and Founders Fund).',
  operatorValue: TBD('operator value, 1 line'),
  ambition: TBD('ambition, 1 line'),
  primaryCta: { label: TBD('primary CTA'), to: '/about' },
  resumeCta: 'Resume',
};

export const about = {
  paragraphs: [
    TBD('¶1 Who I am'),
    TBD("¶2 What I've done"),
    TBD("¶3 Where I'm heading"),
  ],
  photo: { src: '/profile.webp', alt: 'Portrait of Santiago Ornelas' },
};

export const experience = {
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
  tiles: [
    { title: 'Training', line: "365 lb squat. 245 lb bench. Thousands of hours of showing up when I didn't feel like it." },
    { title: 'Reading', line: 'I read obsessively: finance, neuroscience, philosophy, history, politics.' },
    { title: 'Football', line: "Die-hard FC Barcelona fan. Pedri's my current favorite." },
    { title: 'Travel', line: '30+ countries, to understand how people think and live in different contexts.' },
  ],
};

export const contact = {
  channels: [
    { label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { label: 'LinkedIn', value: '/in/santiago-ornelas', href: site.linkedIn },
    { label: 'Book a Call', value: TBD('Book a Call link'), href: null },
  ],
  // v1 wording — confirm (PRD §6.7).
  location: 'Based in Mexico City (CST). Open to remote opportunities worldwide.',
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
  text: `© ${new Date().getFullYear()} ${site.name}`,
  links: [
    { label: 'LinkedIn', href: site.linkedIn },
    { label: 'Email', href: `mailto:${site.email}` },
  ],
};

export const notFound = {
  meta: { title: `Page not found · ${site.name}`, description: 'This page does not exist.' },
  heading: 'Page not found',
  cta: 'Back to home',
};
