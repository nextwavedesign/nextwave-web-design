/* ==========================================================================
   SITE SETTINGS: edit this one file for each new business.
   Everything on the site (header, footer, pages, titles, descriptions,
   schema, service pages and city pages) is built from the values below.
   NOTE: phone, email, URL and hours below are PLACEHOLDERS. Replace before launch.
   ========================================================================== */

import { TRADE_EXTRA } from './data/trades';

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
  HOME_TITLE: 'Sacramento Web Design and SEO for Small Business | NextWave', // home page title (about 60 characters)
  HOME_DESC: 'Sacramento web design company building websites, local SEO, custom software and AI tools for local businesses and clients nationwide. (916) 822-6075.',
  TAGLINE: 'Modern websites. Powerful AI solutions. Business growth. Based in Sacramento, building websites nationwide.',
  EYEBROW: 'Websites, local SEO and AI tools',
  HEADLINE: 'Sacramento web design, software and AI that move businesses forward',
  SUB: 'NextWave is a Sacramento web design company. We build websites, custom software and AI automation for contractors, dental and health care offices, restaurants, online stores and larger organizations, so more customers find you and more work gets done.',
  STD_H: 'Your business deserves to be seen',
  STD_P: 'Every site starts from a proven structure: clear services, a page for each city you serve, a tap-to-call button and a simple way to request a quote. We fill it with your details, your photos and your words.',
  ABOUT:
    'NextWave Web Design is a locally owned Sacramento web design and local SEO company. We build websites, set up Google Business Profiles, reply to Google reviews and add AI chatbots for contractors, dentists, chiropractors, restaurants, coffee shops, hotels and other local businesses in Sacramento, Roseville, Elk Grove, Folsom, Rancho Cordova, Citrus Heights, Rocklin, Davis and nearby cities, and we work with businesses in all 50 states by phone, text and email. You work directly with the people building it.',
  SERVICES_SUB: 'Website design with local SEO, plus AI chatbots and automation, for Sacramento contractors, offices, restaurants, shops and other local businesses.',
  HOURS: [['Every day', 'Open 24/7']],
  HOURS_SHORT: 'Open 24/7', // shown in the top bar
  SCHEMA_HOURS: 'Mo-Su 00:00-23:59', // for Google; leave '' if not 24/7
  GOOGLE_REVIEW_URL: 'https://search.google.com/local/writereview?placeid=ChIJsdwLkftA7IARv-vnWHF-CKo', // opens the review box on Google
  GOOGLE_MAPS_URL: 'https://maps.google.com/maps?cid=12252181811549432767', // public profile on Google Maps
  GOOGLE_REVIEW_COUNT: 6, // total on Google (checked Dec 28, 2026). Some have stars only, so this can be higher than the list below
  OWNER: 'Mike', // the person customers talk to; also used in the site's hidden business info
  PRICE_RANGE: '$500 to $5,000+ setup', // keep in step with PACKAGES below
  GA4_ID: 'G-LRQ3N5GNN6', // Set your real NextWave GA4 ID here OR set PUBLIC_GA4_ID in the production build environment.
} as const;

/* Your public profiles (Google Business Profile, YouTube, etc). Paste full https:// links here; they are added to the site's hidden business info. */
export const SAME_AS: string[] = ['https://maps.google.com/maps?cid=12252181811549432767', 'https://www.youtube.com/@NextWaveWebDesign'];

/* When a page's words last really changed. Used for the sitemap and the "Updated" line.
   Only change a date when you change the page. Pages not listed simply have no date. */
export const UPDATED: Record<string, string> = {
  '/': '2026-12-29',
  '/reviews/': '2026-12-28',
  '/privacy/': '2026-12-29',
  '/about-us/': '2026-12-28',
  '/contact-us/': '2026-12-26',
  '/faqs/': '2026-12-26',
  '/pricing/': '2026-12-26',
  '/portfolio/': '2026-12-29',
  '/portfolio/rogue-junk-removal/': '2026-12-29',
  '/services/ai-business-automation/': '2026-12-29',
  '/portfolio/diamond-hands-cleaning/': '2026-12-29',
  '/software-development/biobridge-ai/': '2026-12-29',
  '/ai-chatbot/': '2026-12-29',
  '/software-development/': '2026-12-30',
  '/software-development/legal-intelligence/': '2026-12-30',
  '/software-development/ai-headquarters/': '2026-12-28',
  '/biotechnology-software-development/': '2026-12-27',
  '/scientific-software-development/': '2026-12-27',
  '/laboratory-software-development/': '2026-12-27',
  '/pharmaceutical-software-development/': '2026-12-27',
  '/ai-software-development/': '2026-12-28',
  '/website-cost-sacramento/': '2026-12-26',
  '/service-areas/': '2026-12-28',
  '/service-areas/sacramento/': '2026-12-28',
  '/service-areas/north-highlands/': '2026-12-28',
  '/service-areas/roseville/': '2026-12-28',
  '/service-areas/rocklin/': '2026-12-28',
  '/service-areas/elk-grove/': '2026-12-28',
  '/service-areas/citrus-heights/': '2026-12-28',
  '/service-areas/folsom/': '2026-12-28',
  '/service-areas/rancho-cordova/': '2026-12-28',
  '/service-areas/carmichael/': '2026-12-28',
  '/service-areas/west-sacramento/': '2026-12-28',
  '/service-areas/auburn/': '2026-12-28',
  '/service-areas/antelope/': '2026-12-29',
  '/service-areas/fair-oaks/': '2026-12-29',
  '/service-areas/orangevale/': '2026-12-29',
  '/service-areas/davis/': '2026-12-29',
  '/service-areas/lincoln/': '2026-12-29',
  '/service-areas/el-dorado-hills/': '2026-12-29',
  '/service-areas/granite-bay/': '2026-12-29',
  '/service-areas/rio-linda/': '2026-12-29',
  '/service-areas/loomis/': '2026-12-29',
  '/service-areas/placerville/': '2026-12-29',
  '/service-areas/galt/': '2026-12-29',
  '/service-areas/woodland/': '2026-12-29',
  '/web-design/roofers/': '2026-12-29',
  '/web-design/plumbers/': '2026-12-29',
  '/web-design/hvac/': '2026-12-29',
  '/web-design/electricians/': '2026-12-29',
  '/web-design/painters/': '2026-12-29',
  '/web-design/flooring/': '2026-12-29',
  '/web-design/concrete/': '2026-12-29',
  '/web-design/landscapers/': '2026-12-29',
  '/web-design/junk-removal/': '2026-12-29',
  '/web-design/cleaning-companies/': '2026-12-29',
  '/web-design/general-contractors/': '2026-12-29',
  '/web-design/dentists/': '2026-12-29',
  '/web-design/chiropractors/': '2026-12-29',
  '/web-design/med-spas/': '2026-12-29',
  '/web-design/veterinarians/': '2026-12-29',
  '/web-design/healthcare/': '2026-12-29',
  '/web-design/physical-therapists/': '2026-12-29',
  '/web-design/optometrists/': '2026-12-29',
  '/web-design/senior-living/': '2026-12-29',
  '/web-design/home-care/': '2026-12-29',
  '/web-design/restaurants/': '2026-12-29',
  '/web-design/bars/': '2026-12-29',
  '/web-design/coffee-shops/': '2026-12-29',
  '/web-design/ice-cream-shops/': '2026-12-29',
  '/web-design/bakeries/': '2026-12-29',
  '/web-design/food-trucks/': '2026-12-29',
  '/web-design/hotels/': '2026-12-29',
  '/web-design/hair-salons/': '2026-12-29',
  '/web-design/gyms/': '2026-12-29',
  '/web-design/auto-repair/': '2026-12-29',
  '/web-design/moving-companies/': '2026-12-29',
  '/web-design/photographers/': '2026-12-29',
  '/web-design/videographers/': '2026-12-29',
  '/web-design/law-firms/': '2026-12-29',
  '/web-design/real-estate-agents/': '2026-12-29',
  '/web-design/ecommerce/': '2026-12-29',
};

export const CITYST = `${BIZ.CITY}, ${BIZ.ST}`;

/* Photos live in /public/images. Replace the files (keep the names) or change the paths. */
export const PHOTOS = {
  a: { src: '/images/photo-office.webp', alt: '' } as { src: string; alt: string; w?: number; h?: number },
  b: { src: '/images/photo-house.webp', alt: '' },
  c: { src: '/images/photo-interior.webp', alt: '' },
  d: { src: '/images/sample-roofing-site.webp', alt: 'Sample concept: a roofing company website shown on a laptop and phone', w: 1200, h: 800 },
  e: { src: '/images/sample-automation.webp', alt: 'Sample concept: automated Google reviews, lead capture and appointment scheduling', w: 1200, h: 800 },
  m: { src: '/images/mike-nextwave.webp', alt: 'Mike from NextWave Web Design in Sacramento with the NextWave robot assistant', w: 628, h: 785 },
  f: { src: '/images/sample-chatbot.webp', alt: 'Sample concept: an AI chatbot answering customer questions and booking estimates', w: 1200, h: 800 },
  g: { src: '/images/sample-flyer-top.webp', alt: 'NextWave flyer: websites and AI automation with Google reviews, search and social icons', w: 695, h: 463 },
  h: { src: '/images/sample-flyer-services.webp', alt: 'NextWave flyer: website design, Google Business, review automation, AI automation and social media management', w: 695, h: 463 },
  i: { src: '/images/sample-chatbot-tall.webp', alt: 'Sample concept: an AI chatbot assistant answering a customer question', w: 640, h: 800 },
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
  core?: boolean; // shown as a card on the home and city pages
  title?: string; // Google title (the business name is added automatically)
  desc?: string; // Google description
  h1?: string;
  has?: [string, string][]; // what you get, in more detail: [title, sentence]
  steps?: [string, string][]; // how it works
  cost?: string; // plain-language cost note
  qa?: [string, string][]; // questions and answers
  links?: [string, string][]; // related pages: [text, address]
}

export const SERVICES: Service[] = [
  { id: 'website-design', core: true, n: 'Website Design and Local SEO', s: 'A custom, mobile-friendly website built to get found on Google and bring in calls.', cta: 'Get a website quote', v: 'Website design',
    title: 'Small Business Website Design in Sacramento', h1: 'Small business website design in Sacramento, CA',
    desc: 'Small business website design in Sacramento, from $500 to set up. Mobile-friendly pages, local SEO, hosting and updates included. Call (916) 822-6075.',
    d: 'Small business web design in Sacramento for contractors, health offices, restaurants, shops and other local businesses. You get a clean, fast, mobile-friendly website with clear services, your photos, call and text buttons and a simple way to request a quote. Website development in Sacramento is part of the same job: we build a page for each service you want to be known for, set up your Google Business Profile on the packages that include it, host the site and keep it updated.',
    l: ['Custom professional website', 'Mobile-friendly design', 'Call, text and quote-request buttons', 'Google Business Profile setup with the Trade Package', 'Local SEO for your services and cities', 'Hosting and small updates included'], photo: 'd',
    has: [['Written for your customers', 'We draft the words from a phone call with you, then you correct anything that does not sound right.'], ['Easy to use on a phone', 'Big buttons, readable text and pages that load quickly on a cell signal.'], ['Built to be found', 'Clear page titles, one topic per page, working links and a sitemap sent to Google.'], ['Website redesign in Sacramento', 'If you already have a website, we keep what works and point the old page addresses to the new ones.']],
    steps: [['1. Talk', 'A short call about your business, your best jobs and the areas you cover.'], ['2. Quote', 'A written price with the pages and features listed, before any work starts.'], ['3. Build and review', 'You open the draft on your own phone and tell us what to change.'], ['4. Launch', 'We connect your domain, send the sitemap to Google and stay on for edits.']],
    cost: 'Packages start at $500 to set up plus $89 a month for 1 to 4 pages, and $799 plus $99 a month for 5 to 7 pages with a Google Business Profile setup.',
    qa: [['Is a one-page website enough?', 'Sometimes. If you offer one service in one area, a small site can do the job. If you offer several services, each one usually needs its own page to show up in search.'], ['Can you redesign my current website?', 'Yes. We look at what you have, keep the content and page addresses that already bring people in, and rebuild the rest.'], ['Do I own the website?', 'Your domain is registered in your own name. Ask us about moving the site itself before you sign up, and we will put the answer in your quote.'], ['Do you use templates?', 'We start from a structure we have tested, then fit the design, words, photos and pages to your business.']],
    links: [['Local SEO and Google Business Profile', '/services/local-seo/'], ['Online store website design', '/web-design/ecommerce/'], ['Web design by industry', '/web-design/'], ['Packages and pricing', '/pricing/'], ['Website examples', '/portfolio/']] },
  { id: 'local-seo', n: 'Local SEO and Google Business Profile', s: 'Help nearby customers find you on Google Search and Google Maps.', cta: 'Ask about local SEO', v: 'Local SEO and Google Business Profile',
    title: 'Local SEO and Google Business Profile, Sacramento', h1: 'Local SEO and Google Business Profile help in Sacramento, CA',
    desc: 'Local SEO in Sacramento: Google Business Profile setup, service pages, page titles and clean site structure. No ranking promises. Call (916) 822-6075.',
    d: 'Local SEO in Sacramento is the work that helps you appear when someone nearby searches for what you do. Part of it happens on Google Maps, through your Business Profile. The rest happens on your website. Our SEO services in Sacramento cover both, and we tell you plainly what we can and cannot control.',
    l: ['Google Business Profile setup or cleanup', 'Main category, services, hours and service area', 'A page for each service you want to be found for', 'Page titles, descriptions and headings', 'Name, phone and hours that match everywhere', 'Sitemap and Search Console setup'], photo: 'e',
    has: [['Your Google Business Profile', 'We choose the closest category, list your services, set your real hours and service area, and add photos you give us.'], ['Pages that match real searches', 'One clear page per service, written with details only your business would know.'], ['The technical basics', 'Fast pages, working links, a sitemap and no duplicate pages competing with each other.'], ['Reviews, the right way', 'We help you ask real customers for honest reviews and can reply to them for you. We never write or buy reviews.']],
    steps: [['1. Check', 'We look at your profile, your website and who shows up now for your main services.'], ['2. Fix', 'Wrong categories, missing services, broken links and unclear titles come first.'], ['3. Build', 'We add the service pages you are missing.'], ['4. Measure', 'Search Console shows which searches bring you up, so the next step is based on data.']],
    cost: 'Local SEO basics are part of the Trade Package, which starts at $799 to set up plus $99 a month. The Standard Build adds service and city pages. If you only need help with a site you already have, ask for a quote.',
    qa: [['How long does local SEO take?', 'It depends on your area, your competition and how new your site is. Google has to find and trust the pages first, which can take weeks or months. We do not promise a position or a date.'], ['Do you sell backlinks?', 'No. Buying links goes against Google\'s rules. The links that help come from things you really do: chamber memberships, suppliers, sponsorships and local groups. We can suggest where to start.'], ['Do I need a storefront for Google Maps?', 'No. If you travel to your customers, your profile can hide your street address and show the areas you serve.'], ['Should I have a page for every city?', 'Only for places where you really work and have something specific to say. Copies with the city name swapped can count against you.']],
    links: [['Small business website design', '/services/website-design/'], ['Automatic Google review replies', '/services/ai-business-automation/'], ['Sacramento area cities we serve', '/service-areas/'], ['How we built Rogue Junk Removal', '/portfolio/rogue-junk-removal/']] },
  { id: 'interactive-3d-website-design', n: 'Interactive 3D Website Design', s: 'Websites people can turn, scroll through and play with, for brands that need to stand out.', cta: 'Ask about a 3D website', v: 'Interactive 3D website',
    title: 'Interactive 3D Website Design, Sacramento and US', h1: 'Interactive 3D website design',
    desc: 'Interactive 3D website design with product carousels, scroll-driven video and models you can turn. Try working examples. Call (916) 822-6075.',
    d: 'An interactive website lets visitors do something: spin a product, move through a house, build a drink or explore a model. It works best when touching the thing helps people understand it. We design these for businesses in Sacramento and across the country, and you can try working examples before you ask for a quote.',
    l: ['3D models visitors can turn and explore', 'Product carousels and build-your-own tools', 'Scroll-driven video and property tours', 'Works with touch on phones', 'A regular text version of your key information', 'Hosting and updates included'], photo: 'd',
    has: [['Inside Your Brain', 'A 3D brain you can turn, with a guided tour of what it does. <a href="/samples/brain/">Try it</a>.'], ['Caldrey Fine Watches', 'A 3D carousel of watches with a film that plays as you scroll. The shop is made up. <a href="https://caldrey-watches.roguejunk916.workers.dev" target="_blank" rel="noopener">Open it</a>.'], ['Blorp Boba', '3D drinks and a build-your-own cup. The shop is made up. <a href="https://blorp-boba.roguejunk916.workers.dev" target="_blank" rel="noopener">Open it</a>.'], ['Aurelle Estates', 'A drone fly-through of a house that moves at your pace. The company is made up. <a href="https://aurelle-estates.roguejunk916.workers.dev" target="_blank" rel="noopener">Open it</a>.']],
    steps: [['1. Pick the moment', 'We choose the one thing worth making interactive, such as your main product.'], ['2. Gather the pieces', 'Photos, video, or a 3D file if you have one. We tell you what is missing.'], ['3. Prototype', 'You try a rough version on your phone before we finish the design.'], ['4. Build the site around it', 'Services, prices and contact details stay in plain text, so people and Google can read them.']],
    cost: 'Custom features like these are part of the Premium package, which starts at $3,000 to set up plus $100 a month. The price depends on the model, footage and how much visitors can do, and we quote it in writing first.',
    qa: [['Will a 3D website be slow?', 'It can be if it is built carelessly. We load the page text first, compress the 3D files and keep the heavy parts to one area of the site.'], ['Does 3D help with Google?', 'Not directly. Google reads text, so we keep your services and details in normal page content. 3D is for the visitor who has already arrived.'], ['Does it work on phones?', 'Yes. We design for touch and test on phones. Visitors who ask their device for less motion should get a calmer version.'], ['Is it right for my business?', 'It suits products, property, food and drink, education and brands selling a look. If people mostly need your phone number in a hurry, a simple fast website is the better buy.']],
    links: [['See every example in our portfolio', '/portfolio/'], ['Online store website design', '/web-design/ecommerce/'], ['Real estate website design', '/web-design/real-estate-agents/'], ['Small business website design', '/services/website-design/']] },
  { id: 'ai-business-automation', core: true, n: 'AI Chatbot and Google Review Replies', s: 'An AI chatbot that answers and books customers, plus automatic replies to your Google reviews.', cta: 'Automate my business', v: 'AI business automation',
    title: 'AI Business Automation in Sacramento', h1: 'AI automation for small businesses in Sacramento, CA',
    desc: 'An AI chatbot for your small business website, plus automatic Google review replies. Answer questions and collect leads after hours. Call (916) 822-6075.',
    d: 'AI automation in Sacramento can take care of the messages that pile up while you work. An AI chatbot on your website answers common questions, captures leads and books estimates around the clock, so you do not lose a customer while you are on a job. We also set up automatic replies to your Google reviews, so every review gets a prompt, professional response. We do AI chatbot development in Sacramento for contractors, offices, restaurants and other local businesses.',
    l: ['AI chatbot answering questions 24/7', 'Automatic replies to your Google reviews', 'AI lead capture and qualification', 'Automated appointment booking', 'Customer follow-up automation', 'Ongoing local SEO and monthly reports'], photo: 'f',
    has: [['Answers from your own information', 'The chatbot works from your services, hours, areas and common questions.'], ['Collects the details you need', 'Name, phone number and what the customer wants, sent to you.'], ['Hands off to a person', 'Anyone who wants a human gets your phone number.'], ['Review replies in your voice', 'Short, polite replies that thank the customer and never argue.']],
    steps: [['1. Collect', 'We gather your services, hours, areas and the questions you hear every week.'], ['2. Set the limits', 'You decide what it should never answer, such as exact prices or medical and legal advice.'], ['3. Test', 'You try to trip it up before customers see it.'], ['4. Adjust', 'We update the answers as your business changes.']],
    cost: 'The chatbot and review replies can be added to any website package. Ask for a quote, since the price depends on what you want it to handle.',
    qa: [['Can I try one?', 'Yes. Our AI chatbot page has one you can talk to right now. It answers questions about NextWave, so you can picture one answering questions about your business.'], ['Will the chatbot give wrong answers?', 'Any AI tool can make mistakes, so we limit it to your information, tell visitors it is an assistant and give them an easy way to reach you.'], ['Do you reply to bad reviews too?', 'We can, and we suggest you see those before they are posted. A calm reply with an offer to talk works best.'], ['Do you write reviews for us?', 'No. We only reply to reviews that real customers leave.']],
    links: [['Try our AI chatbot', '/ai-chatbot/'], ['Local SEO and Google Business Profile', '/services/local-seo/'], ['Small business website design', '/services/website-design/'], ['Packages and pricing', '/pricing/']] },
];

/* Cities: each one gets its own page at /service-areas/<city>/ */
export const CITIES = ['Sacramento', 'West Sacramento', 'North Highlands', 'Rio Linda', 'Antelope', 'Citrus Heights', 'Carmichael', 'Fair Oaks', 'Orangevale', 'Rancho Cordova', 'Elk Grove', 'Galt', 'Folsom', 'El Dorado Hills', 'Roseville', 'Rocklin', 'Lincoln', 'Granite Bay', 'Loomis', 'Auburn', 'Placerville', 'Davis', 'Woodland'];

/* Regions on the nationwide page. Keep the city lists short: Google treats long lists of cities as keyword stuffing. */
export const REGIONS: { n: string; states: string; metros: string }[] = [
  { n: 'West', states: 'Alaska, Arizona, California, Colorado, Hawaii, Idaho, Montana, Nevada, New Mexico, Oregon, Utah, Washington and Wyoming', metros: 'Los Angeles, San Diego, San Francisco, Seattle, Portland, Las Vegas, Phoenix, Denver and Salt Lake City' },
  { n: 'South', states: 'Alabama, Arkansas, Delaware, Florida, Georgia, Kentucky, Louisiana, Maryland, Mississippi, North Carolina, Oklahoma, South Carolina, Tennessee, Texas, Virginia, West Virginia and Washington, DC', metros: 'Houston, Dallas, Austin, San Antonio, Atlanta, Miami, Tampa, Orlando, Nashville and Charlotte' },
  { n: 'Midwest', states: 'Illinois, Indiana, Iowa, Kansas, Michigan, Minnesota, Missouri, Nebraska, North Dakota, Ohio, South Dakota and Wisconsin', metros: 'Chicago, Detroit, Columbus, Cleveland, Indianapolis, Minneapolis, Milwaukee, Kansas City and St. Louis' },
  { n: 'Northeast', states: 'Connecticut, Maine, Massachusetts, New Hampshire, New Jersey, New York, Pennsylvania, Rhode Island and Vermont', metros: 'New York City, Philadelphia, Boston, Pittsburgh, Buffalo, Newark, Hartford and Providence' },
];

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
/* lower-case for use inside a sentence, keeping HVAC, AC, EV, ADU and Invisalign as they are */
export const lc = (s: string) => s.toLowerCase().replace(/\b(hvac|ac|ev|adu)\b/g, (m) => m.toUpperCase()).replace('invisalign', 'Invisalign');
/* "Coffee Shop" becomes "Coffee shop" at the start of a heading; HVAC stays HVAC */
export const sc = (s: string) => { const l = lc(s); return l.charAt(0).toUpperCase() + l.slice(1); };
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* Hero tabs on the home page: [label, sentence, page it links to] */
export const TABS: [string, string, string][] = [
  ['Roofers', 'Roofing website design that ranks for roof repair and roof replacement searches and makes estimates one tap away.', '/web-design/roofers/'],
  ['Plumbers', 'Plumbing website design with pages for water heaters, drain cleaning and leak repair in every city you serve.', '/web-design/plumbers/'],
  ['HVAC', 'HVAC website design and local SEO so you are the result when customers search for AC repair and furnace service.', '/web-design/hvac/'],
  ['Electricians', 'Electrician website design with clear service pages, a quote form and Google reviews that build trust.', '/web-design/electricians/'],
  ['Dentists', 'Dental website design with a page for each treatment, new patient info and appointment requests.', '/web-design/dentists/'],
  ['Chiropractors', 'Chiropractor website design that answers first-visit questions and turns back pain searches into appointments.', '/web-design/chiropractors/'],
  ['Health care', 'Medical website design for clinics and private practices, with provider pages, insurance info and a patient portal link.', '/web-design/healthcare/'],
  ['Senior living', 'Senior living website design for retirement communities, with care levels, floor plans and tour requests.', '/web-design/senior-living/'],
  ['Restaurants', 'Restaurant website design with a menu people can read on a phone, plus hours, directions and ordering links.', '/web-design/restaurants/'],
  ['Bars', 'Bar and brewery website design with your drinks, tonight\'s events and private party requests.', '/web-design/bars/'],
  ['Coffee shops', 'Coffee shop website design that shows your drinks, your space and when you open, before the morning rush.', '/web-design/coffee-shops/'],
  ['Ice cream shops', 'Ice cream shop website design with flavors, party orders and catering that looks as fun as your shop.', '/web-design/ice-cream-shops/'],
  ['Hotels', 'Hotel website design with room pages and a clear way to book direct with you.', '/web-design/hotels/'],
  ['Online stores', 'Ecommerce website design with clear product pages, a checkout people trust and local pickup.', '/web-design/ecommerce/'],
  ['Every other business', 'Photographers, videographers, salons, gyms, auto repair, movers, law firms, real estate and more. We build for all of them.', '/web-design/'],
];

/* "The difference" list on the home page: [title, sentence] */
export const FEATURES: [string, string][] = [
  ['Built for your industry', 'Contractors, health care, senior living, restaurants, bars, hotels, online stores and more. Each one gets the pages its customers look for.'],
  ['A page for every service and city', 'More ways to be found for the exact searches your customers make.'],
  ['Fast on every phone', 'Lightweight pages that load quickly and are easy to read and tap.'],
  ['Clear, upfront quotes', 'You know what is included before we start.'],
  ['You talk to the builder', 'No call center. Questions and changes go straight to us.'],
  ['Websites plus automation', 'Reviews, lead capture and scheduling that work with your site.'],
];

/* FAQs: [question, answer]. They also feed FAQ schema for Google. */
export const FAQS: [string, string][] = [
  ['What kinds of businesses do you build websites for?', 'All kinds. That includes contractors such as roofers, plumbers, electricians and HVAC companies, health care practices, dentists, chiropractors, med spas and vets, retirement communities and home care agencies, restaurants, bars, coffee shops, ice cream shops, bakeries and food trucks, hotels, salons, gyms, auto repair shops, movers, photographers, videographers, law firms, real estate agents and online stores. If yours is not listed, ask us.'],
  ['How much does a small business website cost in Sacramento?', 'Our packages start at $500 to set up plus $89 a month for 1 to 4 pages. A 5 to 7 page site starts at $799 plus $99 a month, and 8 to 12 pages starts at $1,500 plus $100 a month. The final price depends on pages, features and add-ons, and you get it in writing before any work starts.'],
  ['What is local SEO and do I need it?', 'Local SEO helps you show up when nearby customers search for your services, for example "roof repair Sacramento." It covers your Google Business Profile, a page for each service and city, and consistent business details. If you rely on local customers, yes.'],
  ['Do you do SEO for my industry?', 'Yes, for contractors, dental and chiropractic offices, restaurants, coffee shops, hotels and other local businesses. We build service and city pages, set up your Google Business Profile and add structured data so Google understands what you do and where you work.'],
  ['What is an AI chatbot for a business website?', 'A chat assistant on your site that answers common questions, captures the visitor\'s details and can take an estimate or appointment request, even when you are busy or closed.'],
  ['Can you guarantee a first-page Google ranking?', 'No one can honestly guarantee rankings. We build the pages, titles and structure that give you a good chance to be found for local searches.'],
  ['What do you need from me to start?', 'Your business name, phone number, the services and cities you cover, and any photos or reviews you want to show. We can use placeholders until you have them.'],
  ['Who owns my domain?', 'You do. We recommend registering the domain in your own name and pointing it to the site we host.'],
  ['What areas do you serve?', `We build websites for businesses in all 50 states, working by phone, text and email. Locally, we serve ${CITIES.join(', ')} and nearby Sacramento-area cities.`],
  /* Add new questions at the end: the chat helper finds the ones above by their position. */
  ['What is NextWave Web Design?', 'NextWave Web Design is an owner-led web design and local SEO company based in Sacramento, California. It builds and hosts websites for small businesses, sets up Google Business Profiles and adds AI chatbots and Google review replies. It works locally in the Sacramento area and with businesses in all 50 states.'],
  ['Who will I talk to at NextWave?', 'Mike. When you call or text (916) 822-6075, you talk to him directly.'],
  ['What will a website cost me in the first year?', 'Add the setup price to 12 monthly payments. At starting prices, a 1 to 4 page site is $1,568 for the first year, a 5 to 7 page site is $1,987, and an 8 to 12 page site is $2,700. Your domain name is about $11 to $15 a year on top of that.'],
  ['What does the monthly fee cover?', 'Hosting on every plan, plus a set number of small edits: up to 2 a month on Starter and up to 3 on the Trade Package. Extra pages and bigger changes are quoted first or billed at $85 an hour.'],
];

/* Reviews: [name, text]. Leave empty until you have real ones.
   Only add reviews from this business's own customers. */
export const REVIEWS: [string, string][] = [
  ['Dennis Rodriguez', "If you're a small business owner looking to upgrade your website, NextWave Web Design is worth considering. Their approach focuses on more than just appearance. They understand the importance of SEO, customer experience, lead generation, and having a website that works across all devices. Great local option for Sacramento businesses looking to grow online!"],
  ['Gianna M', "As a local Sacramento business, we highly recommend NextWave Web Design to anyone looking for professional website design and AI-powered business solutions! They understand what it takes to build a modern, professional website that makes a great first impression and helps businesses attract more customers.\n\nTheir knowledge of website development, mobile-friendly design, SEO, and AI automation really stands out. They go beyond just building a website and understand how technology can help businesses save time, generate leads, and grow.\n\nIf you're a small business in Sacramento or the surrounding areas looking for affordable website design, local SEO, AI chatbots, business automation, or a complete website redesign, NextWave Web Design is worth checking out.\n\nProfessional, knowledgeable, and committed to helping local businesses succeed. Highly recommended!"],
  ['Jo Li', "NextWave Web Design has been an excellent partner for our business. Their team delivers clean, professional websites while thoughtfully integrating AI tools like chatbots and automation that genuinely streamline day-to-day operations. Communication is clear, the process is efficient, and the results help us serve customers better without adding extra workload. Highly recommend this local team for anyone looking for modern, practical web solutions."],
  ['Sarwary Suhrab', "Highly recommend NextWave Web Design to anyone looking for professional, modern, and affordable website design in Sacramento! Their focus on clean designs, mobile-friendly websites, SEO optimization, and AI-powered business solutions really sets them apart.\n\nThey understand the importance of building a website that not only looks amazing but also helps businesses attract customers, generate leads, and grow their online presence.\n\nIf you're looking for custom website development, local SEO, website redesign, or AI business automation, NextWave Web Design is an excellent choice!"],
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
  { name: 'Enterprise', blurb: 'Ongoing project work for large-scale websites, government organizations and agencies.', setup: '$5,000+', price: '', items: ['Unlimited pages, scoped to your project', 'Custom development', 'Dedicated support', 'Ongoing retainer, quoted in writing', 'No fixed scope'] },
];

/* First-year cost of a package at its starting price: setup plus 12 monthly payments. */
export const firstYear = (p: Pkg) => { const n = (v = '') => Number(v.replace(/[^0-9.]/g, '')); return p.price && p.setup ? `$${(n(p.setup) + 12 * n(p.price)).toLocaleString('en-US')}` : ''; };
export const PAGES: Record<string, string> = { Starter: '1 to 4', 'Trade Package': '5 to 7', 'Standard Build': '8 to 12', Premium: '15 or more', Enterprise: 'Unlimited' };

/* One landing page per trade at /web-design/<id>/ . Each needs its own real services so the pages are not duplicates. */
export type Group = 'trades' | 'health' | 'senior' | 'food' | 'hotels' | 'online' | 'local';
export const GROUPS: [Group, string, string][] = [
  ['trades', 'Contractors and home services', 'Contractor website design for the trades, from roofers to general contractors.'],
  ['health', 'Health care, dental and chiropractic', 'Web design for practices that need new patients to feel comfortable booking.'],
  ['senior', 'Retirement communities and senior care', 'Web design that helps families find the right place and feel sure about it.'],
  ['food', 'Restaurants, bars, coffee and dessert', 'Web design for places people choose from their phone, usually while hungry.'],
  ['hotels', 'Hotels and lodging', 'Web design for places to stay that want more direct bookings.'],
  ['online', 'Online stores', 'Web design for shops that sell online, ship or offer local pickup.'],
  ['local', 'More local businesses', 'Web design for shops, studios and offices around Sacramento.'],
];
export interface Trade {
  id: string; n: string; kw: string; services: string[]; note: string;
  g?: Group; // left out = trades
  who?: string; // "for dentists and dental offices" (used in headings and descriptions)
  intro?: string; // opening paragraph
  has?: [string, string][]; // what the site should do: [title, sentence]
  find?: string[]; // searches customers make
  qa?: [string, string][]; // questions and answers, also sent to Google as FAQ data
  sample?: { img: string; url: string; n: string; t: string }; // a design visitors can open
}
const BASE_TRADES: Trade[] = [
  { id: 'roofers', n: 'Roofers', kw: 'Roofing', services: ['Roof repair', 'Roof replacement', 'Roof leak repair', 'Storm damage repair', 'Gutter installation'], note: 'Homeowners with a leak or storm damage search fast and call the first company that looks trustworthy.' },
  { id: 'plumbers', n: 'Plumbers', kw: 'Plumbing', services: ['Water heater repair and installation', 'Drain cleaning', 'Leak detection and repair', 'Repiping', 'Emergency plumbing'], note: 'Plumbing is an urgent search. Customers want a number to tap and proof you serve their city.' },
  { id: 'hvac', n: 'HVAC Companies', kw: 'HVAC', services: ['AC repair', 'Furnace repair', 'AC installation', 'Heating and cooling maintenance', 'Duct cleaning'], note: 'Searches spike in Sacramento summers and winters, so ranking for AC repair and furnace repair matters.' },
  { id: 'electricians', n: 'Electricians', kw: 'Electrician', services: ['Panel upgrades', 'Lighting installation', 'EV charger installation', 'Rewiring', 'Emergency electrical repair'], note: 'Customers look for licensed, local electricians and want clear services and reviews before they call.' },
  { id: 'painters', n: 'Painters', kw: 'Painting Contractor', services: ['Interior painting', 'Exterior painting', 'Cabinet painting', 'Commercial painting'], note: 'Painting is a visual trade. A site that shows your best work and makes estimates easy wins the call.' },
  { id: 'flooring', n: 'Flooring Contractors', kw: 'Flooring', services: ['Hardwood flooring', 'Tile installation', 'Laminate and vinyl flooring', 'Floor refinishing'], note: 'People compare flooring companies online first, so photos, services and reviews do the selling.' },
  { id: 'concrete', n: 'Concrete Contractors', kw: 'Concrete', services: ['Driveways', 'Patios', 'Foundations', 'Stamped concrete'], note: 'Big projects mean careful buyers. A clear site with project photos builds trust before the estimate.' },
  { id: 'landscapers', n: 'Landscapers', kw: 'Landscaping', services: ['Lawn care', 'Landscape design', 'Irrigation', 'Tree trimming'], note: 'Landscaping is local and seasonal. Pages for each service and city help you show up when people search.' },
  { id: 'junk-removal', n: 'Junk Removal Companies', kw: 'Junk Removal', services: ['Junk hauling', 'Furniture removal', 'Estate cleanouts', 'Construction debris removal'], note: 'Customers want a quick quote and a same-week pickup, so a fast site with a tap-to-call button matters.' },
  { id: 'cleaning-companies', n: 'Cleaning Companies', kw: 'Cleaning Company', services: ['House cleaning', 'Office cleaning', 'Move-out cleaning', 'Deep cleaning'], note: 'Recurring cleaning clients start with a search and a quote request, so make both easy.' },
  { id: 'general-contractors', n: 'General Contractors', kw: 'General Contractor', services: ['Home remodeling', 'Additions', 'ADU construction', 'Kitchen and bath remodels'], note: 'Higher-value projects need a site that looks established and shows what you build.' },

  /* ---- Health ---- */
  { id: 'dentists', g: 'health', n: 'Dentists', kw: 'Dental', who: 'dentists and dental offices',
    services: ['Cleanings and exams', 'Dental implants', 'Teeth whitening', 'Invisalign and braces', 'Emergency dentist', 'New patients and insurance'],
    note: 'New patients compare a few offices, check insurance and look for a friendly face before they call.',
    intro: 'Choosing a dentist is personal, and most people do it on a phone. A good dentist website shows who will be treating them, what you treat, which insurance you take and how to get in this week. We build dental websites that answer those questions quickly and make asking for an appointment easy.',
    has: [['A page for each treatment', 'Implants, whitening and emergency visits are separate searches, so each one gets its own page.'], ['New patient page', 'Insurance, forms, parking and what happens at the first visit, all in one place.'], ['Appointment requests', 'A short form and a tap-to-call button on every page, or a link to the booking system you already use.'], ['Meet the team', 'Photos and short bios, because nervous patients want to see who they are meeting.']],
    find: ['dentist sacramento', 'emergency dentist near me', 'dental implants sacramento'],
    qa: [['Can patients book from the site?', 'Yes. We can add an appointment request form, or link to the online booking your office already uses.'], ['Do you build sites for orthodontists and oral surgeons?', 'Yes. The same approach works for orthodontists, pediatric dentists, oral surgeons and other dental specialists, with pages for the treatments you offer.'], ['Can you redesign our current dental website?', 'Yes. We can keep the content that works, rewrite what does not and point your existing domain to the new site.']],
    sample: { img: 'dental', url: '/samples/dental/', n: 'Tavelin Dental Studio', t: 'A sample dental website we designed. The practice is made up.' } },
  { id: 'chiropractors', g: 'health', n: 'Chiropractors', kw: 'Chiropractor', who: 'chiropractors and chiropractic clinics',
    services: ['Back pain', 'Neck pain and headaches', 'Sciatica', 'Auto accident injuries', 'Sports injuries', 'First visit and insurance'],
    note: 'People search when they hurt. They want to know if you treat their problem and how soon they can come in.',
    intro: 'Someone looking for a chiropractor is often in pain right now. They want to know whether you treat what they have, what a first visit is like, what it costs and how soon you can see them. We build chiropractic websites around those questions, so visitors turn into appointments.',
    has: [['A page for each condition', 'Back pain, sciatica and car accident injuries are searched separately, so each gets its own page.'], ['First visit explained', 'What happens, how long it takes and what to bring. It settles nerves and cuts phone questions.'], ['Easy scheduling', 'A request form, tap-to-call and text buttons, or a link to your scheduling system.'], ['Reviews up front', 'Real Google reviews where people see them first.']],
    find: ['chiropractor sacramento', 'chiropractor near me open today', 'car accident chiropractor sacramento'],
    qa: [['Do you write the content for a chiropractic website?', 'Yes. We draft it from what you tell us about your practice, and you check every health statement before the site goes live.'], ['Can you link to our scheduling software?', 'Yes. If your software gives patients a booking link, we add it as a button across the site.'], ['Will this help me show up on Google Maps?', 'It helps. We set up or clean up your Google Business Profile and match it to the site. No one can promise a certain spot.']] },
  { id: 'med-spas', g: 'health', n: 'Med Spas', kw: 'Med Spa', who: 'med spas and skin care clinics',
    services: ['Injectables', 'Laser hair removal', 'Facials and skin care', 'Body treatments', 'Memberships and specials'],
    note: 'Clients look at your photos, your prices and your reviews, then book the place that feels most professional.',
    intro: 'A med spa website has to look as polished as the treatment room. Clients want to see each treatment, a price or starting price, who performs it and a quick way to book a consultation. We build med spa websites that feel calm and high-end and are still easy to use on a phone.',
    has: [['Treatment pages', 'What it is, who it is for, how long it takes and what it starts at.'], ['Consultation booking', 'A request form or a link to your booking system on every page.'], ['Specials and memberships', 'A page you can point your ads and social posts to.']],
    find: ['med spa sacramento', 'laser hair removal sacramento', 'facials near me'],
    qa: [['Can you show before and after photos?', 'Yes, with photos you have permission to use. We add a gallery that loads fast on phones.'], ['Can we update our specials?', 'Yes. Send us the change and we update it. Small edits are part of the monthly plan.']] },
  { id: 'veterinarians', g: 'health', n: 'Veterinarians', kw: 'Veterinary', who: 'veterinarians and animal hospitals',
    services: ['Wellness exams and vaccines', 'Dental care for pets', 'Surgery', 'Urgent visits', 'New clients'],
    note: 'Pet owners search in a hurry when something is wrong and want your number, your hours and your address right away.',
    intro: 'When a pet is sick, nobody wants to hunt for a phone number. A good vet website puts hours, address and urgent care instructions at the top, then helps new clients learn about your services and your team.',
    has: [['Urgent info first', 'Phone, hours and what to do after hours, visible without scrolling.'], ['Service pages', 'Vaccines, dental care and surgery each explained in plain words.'], ['New client form', 'Collects the basics before the first visit.']],
    find: ['vet near me', 'animal hospital sacramento', 'low cost vet sacramento'],
    qa: [['Can you add an online pharmacy link?', 'Yes. If you use an online pharmacy or client portal, we link to it from the menu.'], ['Do you build sites for groomers and boarding too?', 'Yes. Groomers, boarding and daycare need the same basics: services, prices, photos and booking.']] },
  { id: 'healthcare', g: 'health', n: 'Health Care Practices', kw: 'Medical', who: 'doctors, clinics and health care practices',
    services: ['Services and conditions', 'Meet the providers', 'New patients', 'Insurance accepted', 'Patient portal link', 'Locations and hours'],
    note: 'Patients want to know three things: do you treat this, do you take my insurance, and when can I be seen.',
    intro: 'Health care websites have to be clear before they are clever. Patients of all ages need to find a service, check insurance, see who the providers are and make contact without getting lost. We build medical websites for family doctors, specialists, urgent care, mental health practices and clinics, with large type, plain words and a path to your patient portal.',
    has: [['A page for each service', 'Written in plain language, so patients and Google both understand what you treat.'], ['Provider profiles', 'Photo, training, languages spoken and which patients they see.'], ['New patient page', 'Insurance, forms, parking and what to bring.'], ['Portal and scheduling links', 'Buttons to the patient portal you already use, so medical details stay in that system.']],
    find: ['family doctor accepting new patients sacramento', 'urgent care near me', 'clinic near me'],
    qa: [['Do your website forms collect medical information?', 'We keep website forms to basic contact details and send patients to your own portal or phone line for anything medical. If you need a form that handles health records, that should run through a system made for it, and we can link to it.'], ['Which kinds of practices do you build for?', 'Family medicine, pediatrics, urgent care, dermatology, mental health and counseling, podiatry, acupuncture and other private practices and clinics.'], ['Can the site be easy to use for older patients?', 'Yes. We use readable type, strong contrast, clear buttons and a phone number that is always easy to find.']] },
  { id: 'physical-therapists', g: 'health', n: 'Physical Therapists', kw: 'Physical Therapy', who: 'physical therapists and rehab clinics',
    services: ['Sports injuries', 'Post-surgery rehab', 'Back and neck pain', 'Balance and fall prevention', 'First visit and insurance'],
    note: 'Many patients can choose where they do therapy. A clear website helps them choose you.',
    intro: 'Patients often leave the doctor with a referral and then pick the clinic themselves. We build physical therapy websites that show what you treat, who they will work with, where you are and how to start.',
    has: [['Condition pages', 'Knees, shoulders, backs and post-surgery rehab each get a page.'], ['How to start', 'Referrals, insurance and what the first visit involves.'], ['Meet the therapists', 'Specialties and a friendly photo.']],
    find: ['physical therapy near me', 'sports physical therapy sacramento', 'physical therapist sacramento'],
    qa: [['Can patients request an appointment online?', 'Yes. We add a short request form or link to your scheduling system.']] },
  { id: 'optometrists', g: 'health', n: 'Optometrists', kw: 'Optometry', who: 'optometrists and eyewear shops',
    services: ['Eye exams', 'Contact lenses', 'Glasses and frames', 'Kids eye exams', 'Insurance'],
    note: 'Patients compare exam times, insurance and frames before they pick an eye doctor.',
    intro: 'An eye care website serves two needs at once: people booking an exam and people shopping for glasses. We build optometry websites that handle both, with exam information, the brands you carry and easy scheduling.',
    has: [['Exam pages', 'Adults, kids and contact lens fittings explained.'], ['Frames you carry', 'Brands and photos that bring people into the shop.'], ['Insurance list', 'The plans you accept, in one place.']],
    find: ['eye doctor near me', 'eye exam sacramento', 'optometrist sacramento'],
    qa: [['Can patients reorder contacts from the site?', 'Yes. If you use an online ordering service, we link to it from the menu.']] },

  /* ---- Senior living ---- */
  { id: 'senior-living', g: 'senior', n: 'Retirement Communities and Senior Living', kw: 'Senior Living', who: 'retirement communities and senior living homes',
    services: ['Independent living', 'Assisted living', 'Memory care', 'Floor plans', 'Activities and dining', 'Schedule a tour'],
    note: 'Families are making a big decision, often from another city. The website is their first visit.',
    intro: 'Choosing a retirement community takes a whole family, and most of them look online before anyone schedules a tour. We build senior living websites that show daily life honestly, explain the levels of care in plain words and make it simple to book a visit. The type is large, the pages are calm and the phone number is always in sight.',
    has: [['Care levels explained', 'Independent living, assisted living and memory care, each on its own page.'], ['Floor plans and photos', 'Real rooms, common areas and grounds, with a gallery that is easy to use.'], ['Tour requests', 'A short form that asks who the visit is for and when suits them.'], ['Life here', 'Activities, dining and transportation, so families can picture the day.']],
    find: ['retirement communities sacramento', 'assisted living near me', 'memory care sacramento'],
    qa: [['Do you build websites for small residential care homes?', 'Yes. Smaller care homes often need just a few pages: the home, the care you give, photos, your license number and how to visit.'], ['Can you make the site easy for older adults to use?', 'Yes. We use large readable type, strong contrast, simple menus and clear buttons.'], ['Should we show prices?', 'It is your call. Many families look for at least a starting price, and we can show a range or a request form.']] },
  { id: 'home-care', g: 'senior', n: 'Home Care Agencies', kw: 'Home Care', who: 'home care and caregiver agencies',
    services: ['Companion care', 'Personal care', 'Respite care', 'Dementia care at home', 'Caregiver jobs'],
    note: 'You have two audiences: families who need help and caregivers who need work. The site should serve both.',
    intro: 'Families search for home care when something has just changed, and they need answers that day. We build home care websites that explain your services, your screening and your next steps, with a separate page to bring in caregivers.',
    has: [['Care pages', 'What each type of care includes, in everyday words.'], ['How we choose caregivers', 'Screening and training, explained up front.'], ['Caregiver applications', 'A jobs page with a simple form.']],
    find: ['home care sacramento', 'caregiver for elderly near me', 'in home care agency sacramento'],
    qa: [['Can the site help us hire?', 'Yes. We add a jobs page and an application form that comes straight to you.']] },

  /* ---- Food and drink ---- */
  { id: 'restaurants', g: 'food', n: 'Restaurants', kw: 'Restaurant', who: 'restaurants, cafes and diners',
    services: ['Menu', 'Online ordering', 'Reservations', 'Catering and private events', 'Hours, parking and directions'],
    note: 'Diners decide in about a minute, on a phone. If the menu is a slow PDF, they pick somewhere else.',
    intro: 'Most people open a restaurant website for three things: the menu, the hours and the address. We build restaurant websites that show all three right away, with a real menu page that is easy to read on a phone and that Google can read too, plus buttons for ordering and reservations.',
    has: [['A real menu page', 'Not a PDF. Dishes and prices as text, so they load fast and can show up in search.'], ['Order and reserve buttons', 'Links to the ordering and reservation services you already use.'], ['Catering and events', 'A page and a request form for your larger orders.'], ['Photos that sell', 'Your food and your room, sized to load quickly.']],
    find: ['restaurants near me', 'best brunch sacramento', 'catering sacramento'],
    qa: [['Can you connect our online ordering?', 'Yes. We link to the ordering service you already use so orders keep going where your kitchen expects them.'], ['How do we change the menu or prices?', 'Send us the change and we update it. Small edits are included in the monthly plan.'], ['Can you make a site for a restaurant that is not open yet?', 'Yes. We can start with an opening date, your story, a sign-up form and a hiring page, then add the menu when it is ready.']],
    sample: { img: 'ice-cream', url: '/samples/ice-cream/', n: 'Sunday Spoon', t: 'A sample food and dessert site we designed. The shop is made up.' } },
  { id: 'bars', g: 'food', n: 'Bars and Breweries', kw: 'Bar', who: 'bars, breweries, wineries and nightclubs',
    services: ['Drinks menu', 'Happy hour', 'Live music and events', 'Private parties', 'Hours and location'],
    note: 'People check what is on tonight, what is pouring and how late you are open. Then they go.',
    intro: 'A bar website should set the mood and answer one question fast: what is happening tonight? We build websites for bars, breweries, taprooms, wineries and clubs with your drinks, your events and a form for private parties.',
    has: [['Events calendar', 'Music, trivia, game nights and specials, easy to keep current.'], ['Tap list or cocktail menu', 'Readable on a phone, not a photo of a chalkboard.'], ['Private party requests', 'A form for birthdays, buyouts and work events.'], ['The right mood', 'Dark, bright, classic or loud. The design follows the room.']],
    find: ['bars near me', 'happy hour sacramento', 'live music sacramento tonight'],
    qa: [['Can we update events ourselves?', 'We can show the calendar you already keep, such as a shared or ticketing calendar, or you can send us changes and we post them.'], ['Can you add an age check for a brewery or winery?', 'Yes. We can show an age confirmation screen when someone opens the site.']] },
  { id: 'coffee-shops', g: 'food', n: 'Coffee Shops', kw: 'Coffee Shop', who: 'coffee shops, cafes and roasters',
    services: ['Drinks and food menu', 'Order ahead', 'Beans and merch', 'Wholesale', 'Events and hours'],
    note: 'Regulars come for the coffee. New customers come because your shop looked good on their phone.',
    intro: 'A coffee shop website should feel like your shop does. It also needs to answer the simple questions: are you open, what do you serve, is there parking, can I work there? We build coffee shop websites with your menu, your hours and your personality, so people nearby choose you over the chain.',
    has: [['Menu and hours first', 'What you serve and when you open, on the first screen.'], ['Order ahead link', 'A button to the ordering app you already use.'], ['Beans and wholesale', 'Pages for retail bags, subscriptions or wholesale accounts if you sell them.'], ['A design with character', 'Colors, photos and motion that match your space, not a stock theme.']],
    find: ['coffee shop near me', 'best coffee sacramento', 'coffee shop with wifi sacramento'],
    qa: [['Can you sell our coffee beans on the site?', 'Yes. Online stores are part of our larger builds, or we can link to a shop you already have.'], ['Do you build websites for drive-through coffee stands?', 'Yes. A small site with your menu, map, hours and order link is often all a stand needs.']] },
  { id: 'ice-cream-shops', g: 'food', n: 'Ice Cream Shops', kw: 'Ice Cream Shop', who: 'ice cream, gelato and frozen yogurt shops',
    services: ['Flavors', 'Sundaes, shakes and cakes', 'Birthday parties', 'Catering and ice cream carts', 'Hours and locations'],
    note: 'Families plan around you. Show the flavors, the party options and how late you stay open.',
    intro: 'Ice cream is fun, so the website should be too. We build ice cream shop websites with bright photos, a flavor list that is easy to change, and pages for the bigger orders: birthday parties, cakes and catering.',
    has: [['Flavor board', 'A flavor page that is simple to keep up to date, with notes for dairy-free and nut-free.'], ['Party and catering requests', 'A form that asks for the date, the head count and the budget.'], ['Playful motion', 'Animated scoops, swirls and photos that still load quickly.']],
    find: ['ice cream near me', 'ice cream cake sacramento', 'ice cream catering sacramento'],
    qa: [['Can the site show rotating flavors?', 'Yes. Tell us what is in the case and we update the list, or we can link to the social page where you post it.'], ['Do you build sites for gelato and frozen yogurt shops?', 'Yes, and for dessert shops, boba shops and shaved ice too.']],
    sample: { img: 'ice-cream', url: '/samples/ice-cream/', n: 'Sunday Spoon Ice Cream', t: 'A sample ice cream shop website we designed. The shop is made up.' } },
  { id: 'bakeries', g: 'food', n: 'Bakeries', kw: 'Bakery', who: 'bakeries and cake shops',
    services: ['Custom cakes', 'Wedding cakes', 'Bread and pastries', 'Preorders', 'Wholesale'],
    note: 'Custom orders are your best sales, and they start with photos and a clear way to ask.',
    intro: 'Custom cake customers want to see your work and know how far ahead to order. We build bakery websites with a gallery that shows it off and an order form that asks the right questions, so you spend less time going back and forth.',
    has: [['Cake gallery', 'Sorted by occasion so people can point to what they like.'], ['Custom order form', 'Date, servings, flavors, budget and an inspiration note.'], ['Daily case', 'What you bake, which days, and when it tends to sell out.']],
    find: ['bakery near me', 'custom cakes sacramento', 'wedding cakes sacramento'],
    qa: [['Can customers pay a deposit online?', 'Yes. We can link to a payment page from the service you already use.'], ['I bake from home. Do I need a website?', 'It helps. A small site gives you a place to send people, a gallery and an order form.']] },
  { id: 'food-trucks', g: 'food', n: 'Food Trucks', kw: 'Food Truck', who: 'food trucks and pop-ups',
    services: ['This week\'s schedule', 'Menu', 'Book the truck', 'Catering and events'],
    note: 'Fans want to know where you are today. Event planners want to know how to book you.',
    intro: 'A food truck website has two jobs: tell people where you are parked and bring in private bookings. We build small, fast food truck websites with your schedule, your menu and a booking form for weddings, offices and festivals.',
    has: [['Where to find you', 'A schedule section, or a link to the social page where you post it.'], ['Book the truck', 'A form for the date, place, head count and budget.'], ['Menu on one screen', 'Easy to read while standing in line.']],
    find: ['food trucks near me', 'food truck catering sacramento', 'food truck for wedding sacramento'],
    qa: [['Is a one-page site enough?', 'Often, yes. Our Starter package covers 1 to 4 pages, which fits most trucks.']] },

  /* ---- Hotels ---- */
  { id: 'hotels', g: 'hotels', n: 'Hotels', kw: 'Hotel', who: 'hotels, inns and bed and breakfasts',
    services: ['Rooms and suites', 'Dining and bar', 'Weddings and events', 'Local area guide', 'Offers', 'Getting here and parking'],
    note: 'Guests find you on a booking site, then look you up. Your own website is the chance to have them book direct.',
    intro: 'Many guests see a hotel on a booking site first and then search for its name. If your own website looks better and is just as easy to use, some of them will book with you directly. We build hotel websites with large photos, a page for each room type and a booking button that is always in reach.',
    has: [['A page for each room type', 'Photos, bed sizes, views and what is included.'], ['Book direct button', 'Connects to the booking engine you already use, or takes requests by form.'], ['Reasons to stay', 'Dining, events and what is nearby, so guests picture the trip.'], ['A look that matches the property', 'Boutique, historic, modern or roadside. No generic hotel theme.']],
    find: ['boutique hotels sacramento', 'hotels near downtown sacramento', 'bed and breakfast near me'],
    qa: [['Can you connect our booking engine?', 'If your booking system gives you a link or an embed code, we can add it to the site.'], ['Do you build websites for motels, inns and vacation rentals?', 'Yes. Motels, inns, bed and breakfasts and vacation rentals all need the same thing: good photos, clear rates and an easy way to book.'], ['Can the site help with events and weddings?', 'Yes. We add an events page with your spaces and a request form that asks for the date and guest count.']],
    sample: { img: 'hotel', url: 'https://hotel-averline.roguejunk916.workers.dev', n: 'Hotel Averline', t: 'A sample luxury hotel website we designed. The hotel is made up.' } },

  /* ---- More local businesses ---- */
  { id: 'hair-salons', g: 'local', n: 'Hair Salons and Barbershops', kw: 'Salon', who: 'hair salons, barbershops and nail studios',
    services: ['Haircuts and styling', 'Color', 'Barber services', 'Nails and lashes', 'Meet the stylists'],
    note: 'People pick a salon by the photos and the prices, then want to book without calling.',
    intro: 'Clients want to see your work, your prices and who is available. We build salon and barbershop websites with a gallery, a clear price list and booking buttons for each stylist or chair.',
    has: [['Price list', 'Services and starting prices that are easy to scan.'], ['Stylist pages', 'Photos of their work and a booking link for each person.'], ['Gallery', 'Recent cuts and color, sized for phones.']],
    find: ['hair salon near me', 'balayage sacramento', 'barbershop sacramento'],
    qa: [['Can you link to our booking app?', 'Yes. We add your booking link as a button, one for the shop or one for each stylist.']] },
  { id: 'gyms', g: 'local', n: 'Gyms and Fitness Studios', kw: 'Gym', who: 'gyms, yoga studios and personal trainers',
    services: ['Class schedule', 'Memberships', 'Personal training', 'Free trial', 'Coaches'],
    note: 'New members want the schedule, the price and a low-risk way to try you out.',
    intro: 'Joining a gym feels like a big step, so the website should make the first one small. We build gym and studio websites with the schedule, the prices, the coaches and a free trial or first class offer up front.',
    has: [['Free trial form', 'The main button on every page.'], ['Schedule', 'A timetable, or a link to your class software.'], ['Coach profiles', 'Real faces make it easier to walk in.']],
    find: ['gym near me', 'yoga studio sacramento', 'personal trainer sacramento'],
    qa: [['Can you connect our class software?', 'Yes. If it has a schedule link or embed code, we add it to the site.']] },
  { id: 'auto-repair', g: 'local', n: 'Auto Repair Shops', kw: 'Auto Repair', who: 'auto repair shops and mobile mechanics',
    services: ['Brake repair', 'Oil change', 'Engine diagnostics', 'Transmission repair', 'Smog check', 'Mobile mechanic'],
    note: 'Drivers want an honest shop close by. Clear services and real reviews do most of the convincing.',
    intro: 'When a car breaks down, people search, compare two or three shops and call. We build auto repair websites with a page for each service, your reviews and a number to tap, for shops and for mobile mechanics who come to the customer.',
    has: [['A page for each repair', 'Brakes, diagnostics and smog checks are all separate searches.'], ['Tap to call', 'Always on screen for someone stuck on the side of the road.'], ['Service area', 'For mobile mechanics, a page for each city you drive to.']],
    find: ['auto repair near me', 'brake repair sacramento', 'mobile mechanic sacramento'],
    qa: [['Do you build websites for detailers and body shops?', 'Yes. Detailing, body work, tires and towing all fit the same setup.']] },
  { id: 'moving-companies', g: 'local', n: 'Moving Companies', kw: 'Moving Company', who: 'moving companies',
    services: ['Local moving', 'Long distance moving', 'Packing', 'Apartment and office moves', 'Loading help'],
    note: 'Movers get compared side by side, so an easy quote and proof that you are a real company matter most.',
    intro: 'People worry about hiring the wrong mover. A clear website with your services, your license details, real photos of your crew and a simple quote form puts them at ease and gets you the call.',
    has: [['Moving quote form', 'From, to, date and size of home, sent straight to you.'], ['Trust details', 'License numbers, insurance and reviews where people look for them.'], ['Pages by move type', 'Apartments, offices and long distance each get their own page.']],
    find: ['movers near me', 'moving company sacramento', 'apartment movers sacramento'],
    qa: [['Can the site give an instant price?', 'We can add a request form that collects what you need for a quote. You stay in control of the final price.']] },
  { id: 'photographers', g: 'local', n: 'Photographers', kw: 'Photography', who: 'photographers and photo studios',
    services: ['Weddings', 'Portraits and families', 'Events', 'Branding and product photos', 'About and booking'],
    note: 'Your photos do the selling. The website has to load them fast and then get out of the way.',
    intro: 'A photography website should put your work first. We build photography portfolios with galleries that load quickly, a short bio, starting prices if you share them and an inquiry form.',
    has: [['Fast galleries', 'Large, sharp photos that do not slow down a phone.'], ['Pages by type of shoot', 'Weddings, portraits and branding are searched separately.'], ['Inquiry form', 'Date, location and type of shoot.']],
    find: ['photographer sacramento', 'wedding photographer sacramento', 'family photos near me'],
    qa: [['Can you add video?', 'Yes. We can use short clips as backgrounds or link to your full films.']],
    sample: { img: 'ember-lane', url: 'https://ember-lane-photo.roguejunk916.workers.dev', n: 'Ember Lane Studio', t: 'A sample photo and film studio website we designed. The studio is made up.' } },
  { id: 'videographers', g: 'local', n: 'Videographers', kw: 'Videography', who: 'videographers and production companies',
    services: ['Wedding films', 'Commercial video', 'Event coverage', 'Real estate and drone video', 'Demo reel'],
    note: 'Clients want to press play. The reel should start fast and look sharp on any screen.',
    intro: 'A videographer website lives or dies by how the video plays. We build video portfolios with a reel at the top, projects sorted by type and pages that stay quick even with a lot of footage.',
    has: [['Reel up front', 'A short silent loop that starts right away, with the full film one tap away.'], ['Project pages', 'The client, the goal and the finished video.'], ['Inquiry form', 'Date, location, type of project and budget.']],
    find: ['videographer sacramento', 'wedding videographer sacramento', 'video production company sacramento'],
    qa: [['Will a lot of video slow the site down?', 'Not if it is set up well. We use short compressed clips on the page and link the full films to a video host.']],
    sample: { img: 'ember-lane', url: 'https://ember-lane-photo.roguejunk916.workers.dev', n: 'Ember Lane Studio', t: 'A sample photo and film studio website with live video. The studio is made up.' } },
  { id: 'law-firms', g: 'local', n: 'Law Firms', kw: 'Law Firm', who: 'law firms and solo attorneys',
    services: ['Practice areas', 'Personal injury', 'Family law', 'Estate planning', 'Attorney profiles', 'Free consultation'],
    note: 'People looking for a lawyer are stressed. Plain words and a quick reply win their trust.',
    intro: 'A law firm website should explain what you handle in plain language, show who will be on the case and make it easy to ask for a consultation. We build attorney websites with a page for each practice area and a private way to get in touch.',
    has: [['Practice area pages', 'One for each type of case you take.'], ['Attorney profiles', 'Background, education and a real photo.'], ['Consultation request', 'A short form that does not ask for more than you need.']],
    find: ['personal injury lawyer sacramento', 'family law attorney sacramento', 'estate planning attorney near me'],
    qa: [['Who checks the legal wording?', 'You do. We draft the pages and you approve every word before the site goes live, including any disclaimers your bar requires.']] },
  { id: 'real-estate-agents', g: 'local', n: 'Real Estate Agents', kw: 'Real Estate', who: 'real estate agents and property managers',
    services: ['Buying', 'Selling', 'Neighborhood guides', 'Home value requests', 'Property management'],
    note: 'Listings are everywhere. Local knowledge is what makes people choose you.',
    intro: 'Buyers can see listings anywhere, so an agent website works best when it shows what you know. We build real estate websites with neighborhood pages, seller information and a home value request that brings in leads.',
    has: [['Neighborhood pages', 'Your take on the areas you work in.'], ['Home value request', 'A simple form for owners thinking about selling.'], ['Listings link', 'A link to your live listings on the service you use.']],
    find: ['realtor sacramento', 'homes for sale in folsom', 'property management sacramento'],
    qa: [['Can you show live listings?', 'We can link to your listings page, or add your MLS provider\'s search if they give you an embed code.']] },

  /* ---- Online stores ---- */
  { id: 'ecommerce', g: 'online', n: 'Ecommerce and Online Stores', kw: 'Ecommerce', who: 'online stores and retail shops',
    services: ['Product pages', 'Shopping cart and checkout', 'Shipping and local pickup', 'Product categories', 'Returns and policies'],
    note: 'Shoppers leave when a store is slow or the checkout is confusing. Simple wins.',
    intro: 'Selling online should not mean fighting your own website. We build ecommerce websites for local shops and makers with clear product pages, a checkout people trust and options for shipping or local pickup.',
    has: [['Product pages that sell', 'Good photos, sizes, stock and answers to the usual questions.'], ['Trusted checkout', 'Payments run through an established payment provider, never stored on your site.'], ['Local pickup', 'Let nearby customers skip the shipping.'], ['Found on Google', 'Category and product pages with clear titles and product details.']],
    find: ['your product name + buy online', 'your product + near me', 'gift shop sacramento'],
    qa: [['How much does an ecommerce website cost?', 'Online stores are part of our Premium package, which starts at $3,000 for setup. The number of products and special features can change that, so ask for a free quote.'], ['Can you move my store from another platform?', 'Yes. Moving an existing site is part of our Premium package. We look at what you have first and tell you what can come over.'], ['Do I need a store or just a few buy buttons?', 'If you sell a handful of items, payment links on a regular website may be enough and cost less. We will tell you which fits.']] },
];

/* Contractor pages get their own copy from src/data/trades.ts */
export const TRADES: Trade[] = BASE_TRADES.map((t) => ({ ...t, ...(TRADE_EXTRA[t.id] || {}) }));
