/* ==========================================================================
   SITE SETTINGS: edit this one file for each new business.
   Everything on the site (header, footer, pages, titles, descriptions,
   schema, service pages and city pages) is built from the values below.
   NOTE: phone, email, URL and hours below are PLACEHOLDERS. Replace before launch.
   ========================================================================== */

export const BIZ = {
  NAME: 'NextWave Web Design',
  SHORT: 'NextWave',
  PHONE: '(916) 813-7550', // from the NextWave flyer
  TEL: '+19168137550', // used in tel: and sms: links
  EMAIL: 'juicebreath@proton.me',
  CITY: 'Sacramento',
  ST: 'CA',
  URL: 'https://www.nextwavedesign.test', // PLACEHOLDER until the real domain is connected
  SCHEMA_TYPE: 'ProfessionalService', // LocalBusiness, HouseCleaning, Plumber, HomeAndConstructionBusiness...
  SERVICE: 'Local Business Websites', // used in page titles
  TAGLINE: 'Modern websites. Powerful AI solutions. Business growth. Serving Sacramento and nearby cities.',
  EYEBROW: 'Websites and AI automation',
  HEADLINE: 'Grow your business with websites and AI automation.',
  SUB: 'Get more customers, improve your online visibility and automate your business with modern technology. Built for Sacramento-area service businesses.',
  STD_H: 'Your business deserves to be seen',
  STD_P: 'Every site starts from a proven structure: clear services, a page for each city you serve, a tap-to-call button and a simple way to request a quote. We fill it with your details, your photos and your words.',
  ABOUT:
    'NextWave Web Design is a locally owned Sacramento web design company. We build websites, Google listings, review systems and AI tools for roofers, plumbers, electricians, HVAC companies, painters, landscapers and other local businesses. You work directly with the people building it.',
  SERVICES_SUB: 'Websites, local search, reviews, AI automation and social media for local businesses.',
  HOURS: [['Every day', 'Open 24/7']],
  HOURS_SHORT: 'Open 24/7', // shown in the top bar
  SCHEMA_HOURS: 'Mo-Su 00:00-23:59', // for Google; leave '' if not 24/7
  GOOGLE_REVIEW_URL: '', // paste the Google review link here when you have it
} as const;

export const CITYST = `${BIZ.CITY}, ${BIZ.ST}`;

/* Photos live in /public/images. Replace the files (keep the names) or change the paths. */
export const PHOTOS = {
  a: { src: '/images/photo-office.jpg', alt: 'Abstract wave graphic in navy and teal (placeholder image)' } as { src: string; alt: string; w?: number; h?: number },
  b: { src: '/images/photo-house.jpg', alt: 'Abstract wave graphic in teal and navy (placeholder image)' },
  c: { src: '/images/photo-interior.jpg', alt: 'Abstract layered wave graphic (placeholder image)' },
  d: { src: '/images/sample-roofing-site.jpg', alt: 'Sample concept: a roofing company website shown on a laptop and phone', w: 1200, h: 800 },
  e: { src: '/images/sample-automation.jpg', alt: 'Sample concept: automated Google reviews, lead capture and appointment scheduling', w: 1200, h: 800 },
  f: { src: '/images/sample-chatbot.jpg', alt: 'Sample concept: an AI chatbot answering customer questions and booking estimates', w: 1200, h: 800 },
  g: { src: '/images/sample-flyer-top.jpg', alt: 'NextWave flyer: websites and AI automation with Google reviews, search and social icons', w: 695, h: 463 },
  h: { src: '/images/sample-flyer-services.jpg', alt: 'NextWave flyer: website design, Google Business, review automation, AI automation and social media management', w: 695, h: 463 },
  i: { src: '/images/sample-chatbot-tall.jpg', alt: 'Sample concept: an AI chatbot assistant answering a customer question', w: 640, h: 800 },
} as const;
export type PhotoKey = keyof typeof PHOTOS;

export interface Service {
  id: string; // becomes the page address: /services/<id>/
  n: string; // name
  s: string; // one-line summary
  cta: string; // button text
  v: string; // value shown in the quote form
  d: string; // paragraph on the service page
  l: string[]; // "what's included" bullets
  photo: PhotoKey;
}

export const SERVICES: Service[] = [
  { id: 'website-design', n: 'Professional Website Design', s: 'Custom, mobile-friendly websites with hosting, maintenance and contact forms.', cta: 'Get a website quote', v: 'Website design', d: 'A clean, fast website built for local service businesses: clear services, your photos, a tap-to-call button and a simple way to request a quote. We can also host it and keep it updated.', l: ['Custom professional website', 'Mobile-friendly design', 'Website hosting and maintenance', 'Local SEO optimization', 'Service pages and landing pages', 'Contact forms and lead capture'], photo: 'd' },
  { id: 'google-business-local-seo', n: 'Google Business and Local SEO', s: 'Be found when customers search for your services nearby.', cta: 'Get found locally', v: 'Google Business and Local SEO', d: 'We set up and manage your Google Business Profile and build search-friendly pages for your services and cities so you show up in local results.', l: ['Google Business Profile setup and management', 'Google posts and updates', 'Business photo updates', 'Local search optimization', 'Keyword ranking reports', 'Local SEO performance tracking'], photo: 'g' },
  { id: 'google-review-automation', n: 'Google Review Automation', s: 'Automatically ask happy customers for Google reviews.', cta: 'Get more reviews', v: 'Google review automation', d: 'More reviews build trust and help your rankings. We set up automated requests by text or email so every finished job has a chance to become a five-star review.', l: ['Automated review requests', 'Customer follow-up texts and emails', 'Easy Google review links', 'Reputation management', 'Build trust with more customer reviews'], photo: 'e' },
  { id: 'ai-business-automation', n: 'AI Business Automation', s: 'Chatbots, lead qualification and automatic scheduling.', cta: 'Automate my business', v: 'AI business automation', d: 'AI tools that answer common questions, capture leads and book estimates around the clock, so you spend less time on the phone and miss fewer opportunities.', l: ['AI website chatbots', '24/7 automated customer responses', 'AI lead qualification', 'Automated appointment scheduling', 'Customer follow-up automation', 'Automated lead capture systems'], photo: 'f' },
  { id: 'social-media-management', n: 'Social Media Management', s: 'Facebook and Instagram managed for you.', cta: 'Manage my social media', v: 'Social media management', d: 'Consistent, professional posts that keep your business visible on Facebook and Instagram without taking time away from the work.', l: ['Facebook and Instagram management', 'Professional business posts', 'Content creation', 'Automated social media updates', 'Cross-platform posting'], photo: 'h' },
];

/* Cities: each one gets its own page at /service-areas/<city>/ */
export const CITIES = ['Sacramento', 'North Highlands', 'Roseville', 'Rocklin', 'Citrus Heights', 'Antelope', 'Elk Grove', 'Folsom'];
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* Hero tabs on the home page: [label, sentence] */
export const TABS: [string, string][] = [
  ['Roofers', 'Show off your work, rank for roof repair and replacement, and make estimates one tap away.'],
  ['Plumbers', 'Pages for water heaters, drains and leaks in every city you serve.'],
  ['HVAC', 'Be the result when customers search for AC repair and furnace service nearby.'],
  ['Electricians', 'Clear service pages, a quote form and Google reviews that build trust.'],
  ['Other trades', 'Painters, flooring, concrete, landscapers, junk removal, cleaning companies and general contractors.'],
];

/* "The difference" list on the home page: [title, sentence] */
export const FEATURES: [string, string][] = [
  ['Built for local trades', 'Roofers, plumbers, electricians, HVAC, painters, flooring, concrete, landscapers, junk removal, cleaners and general contractors.'],
  ['A page for every service and city', 'More ways to be found for the exact searches your customers make.'],
  ['Fast on every phone', 'Lightweight pages that load quickly and are easy to read and tap.'],
  ['Clear, upfront quotes', 'You know what is included before we start.'],
  ['You talk to the builder', 'No call center. Questions and changes go straight to us.'],
  ['Websites plus automation', 'Reviews, lead capture and scheduling that work with your site.'],
];

/* FAQs: [question, answer]. They also feed FAQ schema for Google. */
export const FAQS: [string, string][] = [
  ['What kinds of businesses do you build for?', 'Local service businesses such as roofers, plumbers, electricians, HVAC companies, painters, flooring and concrete contractors, landscapers, junk removal, cleaning companies and general contractors.'],
  ['What is AI business automation?', 'Tools that answer common customer questions on your website, capture leads, follow up and schedule estimates automatically, so you miss fewer opportunities.'],
  ['How much does a website cost?', 'It depends on how many services and cities you want covered. Request a free quote and we will tell you exactly what is included before any work starts.'],
  ['What do you need from me?', 'Your business name, phone number, the services and cities you cover, and any photos or reviews you want to show. We can use placeholders until you have them.'],
  ['Who owns my domain?', 'You do. We recommend registering the domain in your own name and pointing it to the site we host.'],
  ['Can you guarantee a first-page Google ranking?', 'No one can honestly guarantee rankings. We build the pages, titles and structure that give you a good chance to be found for local searches.'],
  ['What areas do you serve?', `We work with businesses in ${CITIES.join(', ')} and nearby. If you are in the Sacramento region, reach out.`],
];

/* Reviews: [name, text]. Leave empty until you have real ones.
   Only add reviews from this business's own customers. */
export const REVIEWS: [string, string][] = [];

/* Gallery: which photos to show */
export const GALLERY: PhotoKey[] = ['d', 'e', 'f'];

/* Pricing page. Leave price '' to show "Custom quote". Example: '$99' shows "$99 / month". */
export interface Pkg { name: string; blurb: string; price: string; featured?: boolean; items: string[] }
export const PACKAGES: Pkg[] = [
  { name: 'Website Launch', blurb: 'Get online with a professional website built for local customers.', price: '', items: ['Custom professional website', 'Mobile-friendly design', 'Service pages and landing pages', 'Contact forms and lead capture', 'Website hosting and maintenance'] },
  { name: 'Business Growth', blurb: 'A website plus the local search and review tools that bring in more calls.', price: '', featured: true, items: ['Everything in Website Launch', 'Google Business Profile setup and management', 'Local SEO optimization', 'Automated Google review requests', 'Keyword ranking reports'] },
  { name: 'AI Business Automation', blurb: 'AI tools that answer, qualify and book customers around the clock.', price: '', items: ['AI website chatbot', '24/7 automated customer responses', 'AI lead qualification', 'Automated appointment scheduling', 'Customer follow-up automation'] },
];
