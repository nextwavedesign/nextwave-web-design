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
  TEL: '+19168137550',
  SMS_BODY: 'Hi NextWave, I would like a free estimate for a website.', // used in tel: and sms: links
  EMAIL: 'juicebreath@proton.me',
  CITY: 'Sacramento',
  ST: 'CA',
  URL: 'https://nextwavedigitaldesign.com', // real domain
  SCHEMA_TYPE: 'ProfessionalService', // LocalBusiness, HouseCleaning, Plumber, HomeAndConstructionBusiness...
  SERVICE: 'Web Design and Local SEO', // used in page titles
  HOME_TITLE: 'Sacramento Web Design and SEO for Contractors | NextWave', // home page title (about 60 characters)
  HOME_DESC: 'Sacramento web design, local SEO and AI automation for roofers, plumbers, HVAC and electricians. Get more calls from Google. Call (916) 813-7550.',
  TAGLINE: 'Modern websites. Powerful AI solutions. Business growth. Serving Sacramento and nearby cities.',
  EYEBROW: 'Sacramento web design and local SEO',
  HEADLINE: 'Grow your business with websites and AI automation.',
  SUB: 'NextWave is a Sacramento web design company. We build websites, local SEO and AI automation for roofers, plumbers, HVAC companies, electricians and other local service businesses, so more customers find you and call.',
  STD_H: 'Your business deserves to be seen',
  STD_P: 'Every site starts from a proven structure: clear services, a page for each city you serve, a tap-to-call button and a simple way to request a quote. We fill it with your details, your photos and your words.',
  ABOUT:
    'NextWave Web Design is a locally owned Sacramento web design and local SEO company. We build contractor websites, set up Google Business Profiles, automate Google reviews and add AI chatbots for roofers, plumbers, electricians, HVAC companies, painters, landscapers and other local businesses in Sacramento, Roseville, Elk Grove, Folsom and nearby cities. You work directly with the people building it.',
  SERVICES_SUB: 'Website design, local SEO, Google reviews, AI chatbots and social media management for Sacramento contractors and local businesses.',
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
  { id: 'website-design', n: 'Website Design for Local Businesses', s: 'Custom, mobile-friendly contractor websites with hosting, maintenance and contact forms.', cta: 'Get a website quote', v: 'Website design', d: 'Web design in Sacramento for contractors and local service businesses. You get a clean, fast, mobile-friendly website with clear services, your photos, a tap-to-call button and a simple way to request a quote. We can also host it and keep it updated.', l: ['Custom professional website', 'Mobile-friendly design', 'Website hosting and maintenance', 'Local SEO optimization', 'Service pages and landing pages', 'Contact forms and lead capture'], photo: 'd' },
  { id: 'google-business-local-seo', n: 'Local SEO and Google Business Profile', s: 'Show up when Sacramento customers search for your services nearby.', cta: 'Get found locally', v: 'Google Business and Local SEO', d: 'Local SEO for Sacramento contractors. We set up and manage your Google Business Profile and build a search-friendly page for each service and each city you cover, so you show up in the map pack and in local search results.', l: ['Google Business Profile setup and management', 'Google posts and updates', 'Business photo updates', 'Local search optimization', 'Keyword ranking reports', 'Local SEO performance tracking'], photo: 'g' },
  { id: 'google-review-automation', n: 'Google Review Automation', s: 'Automatically ask happy customers for Google reviews.', cta: 'Get more reviews', v: 'Google review automation', d: 'More Google reviews build trust and help your local rankings. We set up automated review requests by text or email so every finished job has a chance to become a five-star Google review.', l: ['Automated review requests', 'Customer follow-up texts and emails', 'Easy Google review links', 'Reputation management', 'Build trust with more customer reviews'], photo: 'e' },
  { id: 'ai-business-automation', n: 'AI Chatbots and Business Automation', s: 'AI chatbots, lead qualification and automatic scheduling for contractors.', cta: 'Automate my business', v: 'AI business automation', d: 'An AI chatbot for your website that answers common questions, captures leads and books estimates around the clock, so you spend less time on the phone and miss fewer opportunities. Built for contractors and home service companies.', l: ['AI website chatbots', '24/7 automated customer responses', 'AI lead qualification', 'Automated appointment scheduling', 'Customer follow-up automation', 'Automated lead capture systems'], photo: 'f' },
  { id: 'social-media-management', n: 'Social Media Management', s: 'Facebook and Instagram managed for you.', cta: 'Manage my social media', v: 'Social media management', d: 'Consistent, professional posts that keep your business visible on Facebook and Instagram without taking time away from the work.', l: ['Facebook and Instagram management', 'Professional business posts', 'Content creation', 'Automated social media updates', 'Cross-platform posting'], photo: 'h' },
];

/* Cities: each one gets its own page at /service-areas/<city>/ */
export const CITIES = ['Sacramento', 'North Highlands', 'Roseville', 'Rocklin', 'Citrus Heights', 'Antelope', 'Elk Grove', 'Folsom'];
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* Hero tabs on the home page: [label, sentence] */
export const TABS: [string, string][] = [
  ['Roofers', 'Roofing website design that ranks for roof repair and roof replacement searches and makes estimates one tap away.'],
  ['Plumbers', 'Plumber website design with pages for water heaters, drain cleaning and leak repair in every city you serve.'],
  ['HVAC', 'HVAC website design and local SEO so you are the result when customers search for AC repair and furnace service.'],
  ['Electricians', 'Electrician website design with clear service pages, a quote form and Google reviews that build trust.'],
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
  ['What kinds of businesses do you build websites for?', 'Local service businesses and contractors such as roofers, plumbers, electricians, HVAC companies, painters, flooring and concrete contractors, landscapers, junk removal, cleaning companies and general contractors.'],
  ['How much does a website cost for a contractor in Sacramento?', 'It depends on how many services and cities you want covered and whether you add local SEO or AI tools. Request a free quote and we will tell you exactly what is included before any work starts.'],
  ['What is local SEO and do I need it?', 'Local SEO helps you show up when nearby customers search for your services, for example "roof repair Sacramento." It covers your Google Business Profile, a page for each service and city, and consistent business details. If you rely on local customers, yes.'],
  ['Do you do SEO for roofers, plumbers and HVAC companies?', 'Yes. We build service and city pages, set up your Google Business Profile and add structured data so Google understands what you do and where you work.'],
  ['What is an AI chatbot for a contractor website?', 'A chat assistant on your site that answers common questions, captures the visitor\'s details and can book an estimate, even when you are on a job or after hours.'],
  ['Can you guarantee a first-page Google ranking?', 'No one can honestly guarantee rankings. We build the pages, titles and structure that give you a good chance to be found for local searches.'],
  ['What do you need from me to start?', 'Your business name, phone number, the services and cities you cover, and any photos or reviews you want to show. We can use placeholders until you have them.'],
  ['Who owns my domain?', 'You do. We recommend registering the domain in your own name and pointing it to the site we host.'],
  ['What areas do you serve?', `We build websites for businesses in ${CITIES.join(', ')} and nearby Sacramento-area cities.`],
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

/* One landing page per trade at /web-design/<id>/ . Each needs its own real services so the pages are not duplicates. */
export interface Trade { id: string; n: string; kw: string; services: string[]; note: string }
export const TRADES: Trade[] = [
  { id: 'roofers', n: 'Roofers', kw: 'Roofing', services: ['Roof repair', 'Roof replacement', 'Roof leak repair', 'Storm damage repair', 'Gutter installation'], note: 'Homeowners with a leak or storm damage search fast and call the first company that looks trustworthy.' },
  { id: 'plumbers', n: 'Plumbers', kw: 'Plumber', services: ['Water heater repair and installation', 'Drain cleaning', 'Leak detection and repair', 'Repiping', 'Emergency plumbing'], note: 'Plumbing is an urgent search. Customers want a number to tap and proof you serve their city.' },
  { id: 'hvac', n: 'HVAC Companies', kw: 'HVAC', services: ['AC repair', 'Furnace repair', 'AC installation', 'Heating and cooling maintenance', 'Duct cleaning'], note: 'Searches spike in Sacramento summers and winters, so ranking for AC repair and furnace repair matters.' },
  { id: 'electricians', n: 'Electricians', kw: 'Electrician', services: ['Panel upgrades', 'Lighting installation', 'EV charger installation', 'Rewiring', 'Emergency electrical repair'], note: 'Customers look for licensed, local electricians and want clear services and reviews before they call.' },
  { id: 'painters', n: 'Painters', kw: 'Painting Contractor', services: ['Interior painting', 'Exterior painting', 'Cabinet painting', 'Commercial painting'], note: 'Painting is a visual trade. A site that shows your best work and makes estimates easy wins the call.' },
  { id: 'flooring', n: 'Flooring Contractors', kw: 'Flooring', services: ['Hardwood flooring', 'Tile installation', 'Laminate and vinyl flooring', 'Floor refinishing'], note: 'People compare flooring companies online first, so photos, services and reviews do the selling.' },
  { id: 'concrete', n: 'Concrete Contractors', kw: 'Concrete', services: ['Driveways', 'Patios', 'Foundations', 'Stamped concrete'], note: 'Big projects mean careful buyers. A clear site with project photos builds trust before the estimate.' },
  { id: 'landscapers', n: 'Landscapers', kw: 'Landscaping', services: ['Lawn care', 'Landscape design', 'Irrigation', 'Tree trimming'], note: 'Landscaping is local and seasonal. Pages for each service and city help you show up when people search.' },
  { id: 'junk-removal', n: 'Junk Removal Companies', kw: 'Junk Removal', services: ['Junk hauling', 'Furniture removal', 'Estate cleanouts', 'Construction debris removal'], note: 'Customers want a quick quote and a same-week pickup, so a fast site with a tap-to-call button matters.' },
  { id: 'cleaning-companies', n: 'Cleaning Companies', kw: 'Cleaning Company', services: ['House cleaning', 'Office cleaning', 'Move-out cleaning', 'Deep cleaning'], note: 'Recurring cleaning clients start with a search and a quote request, so make both easy.' },
  { id: 'general-contractors', n: 'General Contractors', kw: 'General Contractor', services: ['Home remodeling', 'Additions', 'ADU construction', 'Kitchen and bath remodels'], note: 'Higher-value projects need a site that looks established and shows what you build.' },
];
