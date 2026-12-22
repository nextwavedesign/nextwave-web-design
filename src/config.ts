/* ==========================================================================
   SITE SETTINGS: edit this one file for each new business.
   Everything on the site (header, footer, pages, titles, descriptions,
   schema, service pages and city pages) is built from the values below.
   NOTE: phone, email, URL and hours below are PLACEHOLDERS. Replace before launch.
   ========================================================================== */

export const BIZ = {
  NAME: 'NextWave Web Design',
  SHORT: 'NextWave',
  PHONE: '(916) 822-6075', // NextWave Google Voice number
  TEL: '+19168226075',
  SMS_BODY: 'Hi NextWave, I would like a free estimate for a website.', // used in tel: and sms: links
  EMAIL: 'nextwavewebdesignsac@gmail.com',
  CITY: 'Sacramento',
  ST: 'CA',
  URL: 'https://nextwavedigitaldesign.com', // real domain
  SCHEMA_TYPE: 'ProfessionalService', // LocalBusiness, HouseCleaning, Plumber, HomeAndConstructionBusiness...
  SERVICE: 'Web Design and Local SEO', // used in page titles
  HOME_TITLE: 'Sacramento Web Design and SEO for Contractors | NextWave', // home page title (about 60 characters)
  HOME_DESC: 'Sacramento web design, local SEO and AI automation for roofers, plumbers, HVAC and electricians. Get more calls from Google. Call (916) 822-6075.',
  TAGLINE: 'Modern websites. Powerful AI solutions. Business growth. Serving Sacramento and nearby cities.',
  EYEBROW: 'Sacramento web design and local SEO',
  HEADLINE: 'Grow your business with websites and AI automation.',
  SUB: 'NextWave is a Sacramento web design company. We build websites, local SEO and AI automation for roofers, plumbers, HVAC companies, electricians and other local service businesses, so more customers find you and call.',
  STD_H: 'Your business deserves to be seen',
  STD_P: 'Every site starts from a proven structure: clear services, a page for each city you serve, a tap-to-call button and a simple way to request a quote. We fill it with your details, your photos and your words.',
  ABOUT:
    'NextWave Web Design is a locally owned Sacramento web design and local SEO company. We build contractor websites, set up Google Business Profiles, automate Google reviews and add AI chatbots for roofers, plumbers, electricians, HVAC companies, painters, landscapers and other local businesses in Sacramento, Roseville, Elk Grove, Folsom, Rancho Cordova, Citrus Heights, Rocklin, Davis and nearby cities. You work directly with the people building it.',
  SERVICES_SUB: 'Website design with local SEO, plus AI chatbots and automation, for Sacramento contractors and local businesses.',
  HOURS: [['Every day', 'Open 24/7']],
  HOURS_SHORT: 'Open 24/7', // shown in the top bar
  SCHEMA_HOURS: 'Mo-Su 00:00-23:59', // for Google; leave '' if not 24/7
  GOOGLE_REVIEW_URL: '', // paste the Google review link here when you have it
} as const;

/* Your public profiles (Google Business Profile, YouTube, etc). Paste full https:// links here; they are added to the site's hidden business info. */
export const SAME_AS: string[] = [];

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
  { id: 'website-design', n: 'Website Design and Local SEO', s: 'A custom, mobile-friendly website built to get found on Google and bring in calls.', cta: 'Get a website quote', v: 'Website design', d: 'Web design in Sacramento for contractors and local service businesses. You get a clean, fast, mobile-friendly website with clear services, your photos, call and text buttons and a simple way to request a quote. We set up your Google Business Profile and build a page for each service and city you cover, so local customers can find you. We also host the site and keep it updated.', l: ['Custom professional website', 'Mobile-friendly design', 'Call, text and quote-request buttons', 'Google Business Profile setup', 'Local SEO for your services and cities', 'Hosting and updates included'], photo: 'd' },
  { id: 'ai-business-automation', n: 'AI Chatbot and Google Review Replies', s: 'An AI chatbot that answers and books customers, plus automatic replies to your Google reviews.', cta: 'Automate my business', v: 'AI business automation', d: 'An AI chatbot on your website answers common questions, captures leads and books estimates around the clock, so you never lose a customer while you are on a job. We also set up automatic replies to your Google reviews, so every review gets a prompt, professional response that shows new customers you care. Built for contractors and home service companies.', l: ['AI chatbot answering questions 24/7', 'Automatic replies to your Google reviews', 'AI lead capture and qualification', 'Automated appointment booking', 'Customer follow-up automation', 'Ongoing local SEO and monthly reports'], photo: 'f' },
];

/* Cities: each one gets its own page at /service-areas/<city>/ */
export const CITIES = ['Sacramento', 'West Sacramento', 'North Highlands', 'Rio Linda', 'Antelope', 'Citrus Heights', 'Carmichael', 'Fair Oaks', 'Orangevale', 'Rancho Cordova', 'Elk Grove', 'Galt', 'Folsom', 'El Dorado Hills', 'Roseville', 'Rocklin', 'Lincoln', 'Granite Bay', 'Loomis', 'Auburn', 'Placerville', 'Davis', 'Woodland'];

/* County and close neighbors for each city page (keeps every city page different and helps local search) */
export const CITY_INFO: Record<string, { county: string; near: string[] }> = {
  'Sacramento': { county: 'Sacramento County', near: ['West Sacramento', 'North Highlands', 'Elk Grove'] },
  'West Sacramento': { county: 'Yolo County', near: ['Sacramento', 'Davis', 'Woodland'] },
  'North Highlands': { county: 'Sacramento County', near: ['Antelope', 'Rio Linda', 'Citrus Heights'] },
  'Rio Linda': { county: 'Sacramento County', near: ['North Highlands', 'Antelope', 'Sacramento'] },
  'Antelope': { county: 'Sacramento County', near: ['North Highlands', 'Citrus Heights', 'Roseville'] },
  'Citrus Heights': { county: 'Sacramento County', near: ['Fair Oaks', 'Orangevale', 'Antelope'] },
  'Carmichael': { county: 'Sacramento County', near: ['Fair Oaks', 'Citrus Heights', 'Sacramento'] },
  'Fair Oaks': { county: 'Sacramento County', near: ['Carmichael', 'Orangevale', 'Citrus Heights'] },
  'Orangevale': { county: 'Sacramento County', near: ['Fair Oaks', 'Folsom', 'Citrus Heights'] },
  'Rancho Cordova': { county: 'Sacramento County', near: ['Folsom', 'Sacramento', 'Elk Grove'] },
  'Elk Grove': { county: 'Sacramento County', near: ['Sacramento', 'Galt', 'Rancho Cordova'] },
  'Galt': { county: 'Sacramento County', near: ['Elk Grove', 'Sacramento', 'Rancho Cordova'] },
  'Folsom': { county: 'Sacramento County', near: ['El Dorado Hills', 'Orangevale', 'Rancho Cordova'] },
  'El Dorado Hills': { county: 'El Dorado County', near: ['Folsom', 'Rancho Cordova', 'Placerville'] },
  'Roseville': { county: 'Placer County', near: ['Rocklin', 'Lincoln', 'Granite Bay'] },
  'Rocklin': { county: 'Placer County', near: ['Roseville', 'Loomis', 'Lincoln'] },
  'Lincoln': { county: 'Placer County', near: ['Rocklin', 'Roseville', 'Auburn'] },
  'Granite Bay': { county: 'Placer County', near: ['Roseville', 'Loomis', 'Folsom'] },
  'Loomis': { county: 'Placer County', near: ['Rocklin', 'Granite Bay', 'Auburn'] },
  'Auburn': { county: 'Placer County', near: ['Loomis', 'Lincoln', 'Rocklin'] },
  'Placerville': { county: 'El Dorado County', near: ['El Dorado Hills', 'Folsom', 'Auburn'] },
  'Davis': { county: 'Yolo County', near: ['West Sacramento', 'Woodland', 'Sacramento'] },
  'Woodland': { county: 'Yolo County', near: ['Davis', 'West Sacramento', 'Sacramento'] },
};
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
export const REVIEWS: [string, string][] = [
  ['Gianna M', "As a local Sacramento business, we highly recommend NextWave Web Design to anyone looking for professional website design and AI-powered business solutions! They understand what it takes to build a modern, professional website that makes a great first impression and helps businesses attract more customers.\n\nTheir knowledge of website development, mobile-friendly design, SEO, and AI automation really stands out. They go beyond just building a website and understand how technology can help businesses save time, generate leads, and grow.\n\nIf you're a small business in Sacramento or the surrounding areas looking for affordable website design, local SEO, AI chatbots, business automation, or a complete website redesign, NextWave Web Design is worth checking out.\n\nProfessional, knowledgeable, and committed to helping local businesses succeed. Highly recommended!"],
  ['xxjennevaxx', "As a local Sacramento business, we highly recommend this company to anyone looking for professional web design and digital marketing services! They understand the importance of building a strong online presence and creating a website that not only looks great but is designed to attract customers and generate leads.\n\nTheir knowledge of local SEO, Google Business Profile optimization, and digital marketing strategies really sets them apart. They understand how to help Sacramento businesses improve their online visibility, rank higher in local search results, and stand out from the competition.\n\nIf you're a small business in Sacramento or the surrounding areas looking for affordable, professional web design, website development, local SEO, or digital marketing services, this is the company to work with. Professional, knowledgeable, and genuinely invested in helping local businesses grow and succeed. Highly recommend!"],
  ['Carlo Munifo', "We had a great experience with NextWave Web Design! Finding someone who understands both modern website design and the technology behind growing a business can be difficult, but they really deliver.\n\nThe website design is clean, professional, fast, and easy to navigate on both desktop and mobile. They also understand the importance of SEO and making sure your business can be found online by potential customers.\n\nWhat really impressed us was their understanding of AI technology and how it can be used to help businesses automate everyday tasks, respond to customers, and generate more leads.\n\nIf you're a business owner in the Sacramento area looking to improve your online presence, build a new website, or take advantage of AI solutions, definitely give NextWave Web Design a look!\n\nExcellent service and highly recommended!"],
];

/* Gallery: which photos to show */
export const GALLERY: PhotoKey[] = ['d', 'e', 'f'];

/* Pricing page. Leave price '' to show "Custom quote". Example: '$99' shows "$99 / month". */
export interface Pkg { name: string; blurb: string; setup?: string; price: string; featured?: boolean; items: string[] }
export const PACKAGES: Pkg[] = [
  { name: 'Starter', blurb: 'A clean small website, 1 to 4 pages, to get you online and getting calls.', setup: '$500', price: '$89', items: ['Custom professional website, 1 to 4 pages', 'Mobile-friendly design', 'Call, text and quote-request buttons', 'Hosting and domain setup included', 'Email support', 'Up to 2 small edits per month'] },
  { name: 'Trade Package', blurb: 'A 5 to 7 page site built for your trade, with forms, photos and reviews.', setup: '$799', price: '$99', featured: true, items: ['5 to 7 pages built for your trade', 'Quote and booking forms', 'Photo gallery and review widgets', 'Google Business Profile setup', 'Local SEO basics for your city', 'Hosting and up to 3 small edits per month'] },
  { name: 'Standard Build', blurb: 'A full custom site, 8 to 12 pages, with SEO and analytics.', setup: '$1,500', price: '$100', items: ['8 to 12 custom pages', 'Blog setup', 'SEO setup with service and city pages', 'Analytics and tracking', 'Contact and booking forms', 'Hosting and support included'] },
  { name: 'Premium', blurb: 'Large builds with 15 or more pages and custom features.', setup: '$3,000', price: '$100', items: ['15 or more pages', 'Online store or membership features', 'Custom functionality', 'Site migrations and multi-location sites', 'Work beyond the agreed scope billed at $85 per hour', 'Priority support'] },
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
