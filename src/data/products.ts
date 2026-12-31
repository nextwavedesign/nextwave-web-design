/* Every software product shown on the site. This is the only file to edit when you add or change one.

   TO ADD A PRODUCT
   1. Put screenshots in /public/images/software/ as name-640.avif, name-1080.avif and name-1080.webp (plus name-1600.avif for a flagship).
   2. Copy a block below and fill it in. Only list features you have seen working.
   3. Score it honestly against the products already here. The page sorts by total score, so the strongest always comes first.
   4. Run the build. It stops with a clear message if a score is over its limit, a field is missing or two products share an id.

   The scores only set the order. They are never shown to visitors. */

export type Status = 'live' | 'working' | 'internal' | 'prototype' | 'demo';
export const STATUS: Record<Status, { label: string; means: string }> = {
  live: { label: 'Live product', means: 'Online and open to customers now.' },
  working: { label: 'Working software', means: 'Built and running. Shown by appointment, not on public download.' },
  internal: { label: 'Internal tool', means: 'Built for our own use.' },
  prototype: { label: 'Early build', means: 'Works, and is still in development.' },
  demo: { label: 'Demonstration', means: 'Made to show what is possible.' },
};

/* Most points each part of the score can get. Adds up to 100. */
export const LIMITS = { technical: 20, business: 20, working: 15, visual: 15, commercial: 10, ux: 10, speed: 5, original: 5 } as const;
export type Score = Record<keyof typeof LIMITS, number>;

export type Product = {
  id: string;
  name: string;
  tagline: string;
  status: Status;
  featured: boolean;           // featured products get their own full-width section
  published: boolean;          // false keeps it in this file but off the site
  pin?: number;                // optional: 1 forces it to the top. Leave out to sort by score
  score: Score;
  reviewed: string;            // date the score and features were last checked
  categories: string[];
  industry: string;            // who it is for
  problem: string;
  solution: string;
  features: string[];
  technical: string[];
  tags: string[];              // technology, checked in the source code
  shots: { src: string; alt: string }[];  // src without size or extension, or a full path to one image
  demo?: { href: string; label: string; note: string };  // leave out if visitors cannot try it
  page?: string;               // its own page, if it has one
  seo?: { title: string; desc: string };
};

const ALL: Product[] = [
  {
    // NextWave Legal Intelligence update v1
    id: 'legal-intelligence', name: 'NextWave Legal Intelligence', tagline: 'Legal operations, reimagined',
    status: 'demo', featured: true, published: true, reviewed: '2026-12-30',
    score: { technical: 8, business: 15, working: 4, visual: 12, commercial: 5, ux: 7, speed: 4, original: 4 },
    categories: ['Industry-specific software', 'Data analytics', 'Business automation'],
    industry: 'Elder abuse, personal injury, wrongful death and other document-intensive law firms',
    problem: 'Law offices can lose time chasing records, tracking deadlines and searching through scattered documents.',
    solution: 'NextWave Legal Intelligence is designed to connect those administrative workflows in a dedicated PC workspace, with source references and human review.',
    features: ['Executive dashboard showing illustrative active matters and exception queues', 'Medical records request tracking with overdue and missing-record indicators', 'Source-linked evidence timelines with explicit verification status', 'Case workflow tracking and staff ownership', 'Intake follow-up and approval concepts', 'Operational reporting and baseline-versus-pilot measurement'],
    technical: ['Interactive browser simulation with fictional records, sample status changes and a narrated two-minute video', 'No real client data, file uploads, live AI processing, application downloads or logins in the public demo', 'The separate Windows desktop software is in development; capabilities require testing before production use'],
    tags: ['HTML', 'JavaScript', 'MP4 product preview'],
    shots: [
      { src: '/images/software/legal-overview.png', alt: 'Fictional executive overview with matter progression, records and workflow exceptions' },
      { src: '/images/software/legal-records.png', alt: 'Fictional medical records request tracker with outstanding requests and human-approved follow-up concepts' },
      { src: '/images/software/legal-evidence.png', alt: 'Fictional evidence timeline beside a source document and verification status' },
      { src: '/images/software/legal-reporting.png', alt: 'Illustrative reporting screen showing example baseline and pilot targets' },
    ],
    demo: { href: '/demos/legal-intelligence/', label: 'Explore Legal Intelligence demo', note: 'Interactive sample workspace, with fictional data only. No real app access, document upload or data persistence.' },
    page: '/software-development/legal-intelligence/',
  },

  {
    id: 'ai-headquarters', name: 'NextWave AI Headquarters', tagline: 'Your intelligent digital workforce',
    status: 'working', featured: true, published: true, reviewed: '2026-12-28',
    score: { technical: 18, business: 16, working: 13, visual: 14, commercial: 8, ux: 8, speed: 4, original: 5 },
    categories: ['AI applications', 'Business automation', 'Project management'],
    industry: 'Owners and teams who want AI agents they can direct and check',
    problem: 'AI tools live in separate chat windows. Nobody can see who is working on what, what has been approved, or how to stop it.',
    solution: 'A Windows desktop app that gives AI agents job titles, departments and a shared task board. Drafts wait for a person to approve them, and one button stops every agent.',
    features: ['Ten AI employees in seven departments, and you can add more', 'A 3D office that shows what each agent is doing', 'Tasks sent to the right agent, with steps that unlock in order', 'Approve, send back with notes, pause or stop', 'Lead list with scoring, website checks and CSV import and export', 'Reports by department and agent'],
    technical: ['Runs AI jobs one at a time through the Claude or Codex command-line tools, or a local model with Ollama', 'Records kept in a database on your own computer, with daily backups', 'Agents can edit files only in folders you approve', 'Paid AI requests are blocked unless you turn them on'],
    tags: ['Electron', 'JavaScript', 'Three.js', 'SQLite', 'Claude CLI', 'OpenAI Codex CLI', 'Ollama'],
    shots: [{ src: '/images/software/hq-office', alt: 'NextWave AI Headquarters 3D office, with named AI agents at their desks and a status bar showing how many are working, blocked or waiting for review' }],
    page: '/software-development/ai-headquarters/',
    seo: { title: 'AI Workforce Management Software', desc: 'NextWave AI Headquarters is AI workforce management software: ten AI agents, one task board, human approval and one stop button. Request a demo.' },
  },
  {
    id: 'biobridge-ai', name: 'BioBridge AI', tagline: 'From messy laboratory data to a traceable report',
    status: 'prototype', featured: true, published: true, reviewed: '2026-12-28',
    score: { technical: 17, business: 16, working: 12, visual: 12, commercial: 8, ux: 8, speed: 5, original: 4 },
    categories: ['Data analytics', 'Industry-specific software'],
    industry: 'Biotechnology, pharmaceutical and research laboratories',
    problem: 'Results arrive from many instruments and people, and the files rarely match. Cleaning them by hand loses the record of what was changed.',
    solution: 'One workspace that reads the files, explains each problem in plain words, waits for a researcher to decide, then compares, reports and keeps the original values.',
    features: ['Reads CSV, Excel and JSON', '23 validation checks with settings per laboratory', 'Every change approved by a person and reversible', 'Predictions compared with measurements', 'Reports with methods, exclusions and checksums', 'Lineage from source file to report'],
    technical: ['Files are processed inside the browser and never uploaded', 'MAE, RMSE, bias and two correlations, reported together', 'Validation uses configurable rules, not an AI model', 'Workflows saved and replayed on the next file'],
    tags: ['JavaScript', 'In-browser file processing', 'SHA-256 checksums'],
    shots: [
      { src: '/images/software/bb-review', alt: 'BioBridge AI listing twelve data quality decisions, each with buttons for the researcher to approve or exclude' },
      { src: '/images/software/bb-model', alt: 'BioBridge AI comparing predicted with measured cell viability, showing error, bias and correlation' },
    ],
    demo: { href: '/demos/biobridge/', label: 'Run BioBridge AI', note: 'Synthetic data. Your own files stay in your browser.' },
    page: '/software-development/biobridge-ai/',
  },
  {
    id: 'nextwave-leads', name: 'NextWave Leads', tagline: 'Newly licensed local businesses, with a call desk',
    status: 'live', featured: false, published: true, reviewed: '2026-12-28',
    score: { technical: 12, business: 16, working: 13, visual: 10, commercial: 7, ux: 8, speed: 4, original: 3 },
    categories: ['Lead generation software'],
    industry: 'Sales teams that sell to local businesses',
    problem: 'By the time a new business shows up on the usual lists, other salespeople have already called.',
    solution: 'Lists built from city business license records, with phone numbers and a desk for calling straight from the page.',
    features: ['Newly licensed businesses by city', 'Click-to-call desk with call results', 'Accounts with emailed sign-in links', 'CSV download'],
    technical: ['Sign-in without passwords', 'Paid access controlled per account'],
    tags: ['Cloudflare Workers', 'JavaScript', 'Key-value storage'],
    shots: [{ src: '/images/software/leads', alt: 'NextWave Leads home page: call new businesses the week they get licensed' }],
    demo: { href: 'https://nextwavenewleads.com', label: 'Visit NextWave Leads', note: 'Opens the live site.' },
  },
  {
    id: 'ai-chatbot', name: 'NextWave AI Chatbot', tagline: 'A website assistant that knows when to hand over',
    status: 'live', featured: false, published: true, reviewed: '2026-12-28',
    score: { technical: 11, business: 15, working: 13, visual: 11, commercial: 8, ux: 8, speed: 4, original: 2 },
    categories: ['Customer service applications', 'AI applications'],
    industry: 'Service businesses, clinics, restaurants and shops',
    problem: 'Customers ask the same questions at night and on weekends, and leave when nobody answers.',
    solution: 'An assistant that answers only from the facts you give it, and takes a name and number when a person is needed.',
    features: ['Answers from your own approved information', 'Hands over to a person and emails you the details', 'Saved answers if the AI is busy', 'Replies in the visitor\u2019s language'],
    technical: ['Two AI models, tried in order', 'Limits on question length and frequency', 'No copy of the chat is kept'],
    tags: ['Cloudflare Workers AI', 'JavaScript', 'Email routing'],
    shots: [{ src: '/images/software/chatbot', alt: 'NextWave AI chatbot ready to answer a question, next to its robot character' }],
    demo: { href: '/ai-chatbot/', label: 'Talk to the chatbot', note: 'A live AI. It can make mistakes.' },
    page: '/ai-chatbot/',
  },
  {
    id: 'inside-your-brain', name: 'Inside Your Brain', tagline: 'An interactive 3D explainer',
    status: 'demo', featured: false, published: true, reviewed: '2026-12-28',
    score: { technical: 12, business: 7, working: 13, visual: 14, commercial: 4, ux: 8, speed: 4, original: 4 },
    categories: ['Data visualization'],
    industry: 'Education, health and product teams with something complex to explain',
    problem: 'Some subjects are hard to follow as text and flat pictures.',
    solution: 'A guided 3D model people can turn, scroll through and explore by region.',
    features: ['Guided story or free exploration', 'A model you can turn and click', 'Works on phones'],
    technical: ['Drawn live in the browser'],
    tags: ['3D graphics', 'JavaScript'],
    shots: [{ src: '/images/portfolio/brain.webp', alt: 'Inside Your Brain, an interactive 3D brain made of colored points, on a laptop and a phone' }],
    demo: { href: '/samples/brain/', label: 'Explore the brain', note: 'Runs in your browser.' },
  },
  {
    /* Private: it opens with your own password, so there is nothing for visitors to try. */
    id: 'lead-finder', name: 'NextWave Lead Finder', tagline: 'Private prospecting tool',
    status: 'internal', featured: false, published: false, reviewed: '2026-12-28',
    score: { technical: 11, business: 14, working: 10, visual: 8, commercial: 6, ux: 7, speed: 4, original: 2 },
    categories: ['Lead generation software'], industry: 'Our own sales work',
    problem: 'Finding local businesses with weak websites by hand is slow.', solution: 'Searches Google Places, speed-tests each site and tracks the pipeline.',
    features: ['Business search by city', 'Website speed scores', 'Pipeline board'], technical: ['Password session with signed cookies'],
    tags: ['Cloudflare Workers', 'Google Places API', 'PageSpeed Insights API'], shots: [],
  },
];

export const total = (p: Product) => Object.values(p.score).reduce((a, b) => a + b, 0);

/* Stops the build if something in this file is wrong. */
const ids = new Set<string>();
for (const p of ALL) {
  const stop = (m: string) => { throw new Error(`products.ts: ${p.name || p.id}: ${m}`); };
  if (ids.has(p.id)) stop('this id is used twice');
  ids.add(p.id);
  for (const [k, max] of Object.entries(LIMITS)) {
    const v = p.score[k as keyof Score];
    if (!(v >= 0 && v <= max)) stop(`score "${k}" must be 0 to ${max}`);
  }
  if (p.published && !(p.shots.length && p.features.length && p.problem && p.solution)) stop('needs a screenshot, features, problem and solution before it can be published');
}

/* Strongest first. A pin number beats the score. */
export const RANKED = [...ALL].sort((a, b) => (a.pin ?? 99) - (b.pin ?? 99) || total(b) - total(a));
export const PRODUCTS = RANKED.filter((p) => p.published);
export const FLAGSHIPS = PRODUCTS.filter((p) => p.featured);
export const OTHERS = PRODUCTS.filter((p) => !p.featured);
export const byId = (id: string) => ALL.find((p) => p.id === id)!;
