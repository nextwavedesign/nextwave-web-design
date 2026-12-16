/* ==========================================================================
   SITE SETTINGS: edit this one file for each new business.
   Everything on the site (header, footer, pages, titles, descriptions,
   schema, service pages and city pages) is built from the values below.
   ========================================================================== */

export const BIZ = {
  NAME: 'Diamond Hands Cleaning',
  SHORT: 'Diamond Hands',
  PHONE: '(916) 291-1541', // shown on the site
  TEL: '+19162911541', // used in tel: and sms: links
  EMAIL: 'info@diamondhandscleaning.test',
  CITY: 'Sacramento',
  ST: 'CA',
  URL: 'https://www.diamondhandscleaning.test',
  SCHEMA_TYPE: 'HouseCleaning', // LocalBusiness, HouseCleaning, Plumber, HomeAndConstructionBusiness...
  SERVICE: 'House & Office Cleaning', // used in page titles
  TAGLINE: 'Locally owned house and office cleaning in the Sacramento area. Free estimates. Flexible scheduling.',
  EYEBROW: 'Sacramento house and office cleaning',
  HEADLINE: 'Professional cleaning for homes and businesses.',
  SUB: 'Reliable, detail-focused cleaning across the Sacramento area. Clean, on time and respectful of your space.',
  STD_H: 'One system for every job, big or small',
  STD_P: 'Every visit starts with a walkthrough and a checklist, then careful work from top to bottom and a final check before we leave. You tell us what matters most, and we focus there first.',
  ABOUT:
    'Diamond Hands Cleaning is a locally owned Sacramento-area company. You talk to the people who clean your space, not a call center. We confirm every appointment, arrive on time and follow up after each visit.',
  SERVICES_SUB: 'From weekly upkeep to one-time deep cleans, we handle homes and businesses.',
  HOURS: [
    ['Mon–Fri', '8:00 am – 5:00 pm'],
    ['Saturday', '9:00 am – 3:00 pm'],
    ['Sunday', 'Closed'],
  ],
  GOOGLE_REVIEW_URL: '', // paste the Google review link here when you have it
} as const;

export const CITYST = `${BIZ.CITY}, ${BIZ.ST}`;

/* Photos live in /public/images. Replace the files (keep the names) or change the paths. */
export const PHOTOS = {
  a: { src: '/images/photo-office.jpg', alt: 'Team working in a bright open office (sample photo)' },
  b: { src: '/images/photo-house.jpg', alt: 'Worker on a ladder outside a modern two-story home (sample photo)' },
  c: { src: '/images/photo-interior.jpg', alt: 'Worker in a bright living room with furniture covered (sample photo)' },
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
  { id: 'house-cleaning', n: 'Residential House Cleaning', s: 'Kitchens, bathrooms, floors, dusting and everyday upkeep.', cta: 'Get an estimate', v: 'House cleaning', d: 'Regular upkeep for busy households. We clean kitchens, bathrooms, bedrooms, living areas and floors, and we follow a checklist so nothing gets skipped.', l: ['Kitchen counters, sinks and appliance exteriors', 'Bathrooms, tubs, showers and toilets', 'Dusting, vacuuming and mopping', 'Trash removal and light tidying'], photo: 'c' },
  { id: 'deep-cleaning', n: 'Deep Cleaning', s: 'Baseboards, appliances, grout and built-up grime for a true reset.', cta: 'Book a deep clean', v: 'Deep cleaning', d: 'A slower, more thorough clean for homes that need a reset, or for a fresh start before starting recurring service.', l: ['Baseboards, doors and window sills', 'Inside oven, microwave and refrigerator', 'Grout and tile scrubbing', 'Detailed bathroom and kitchen cleaning'], photo: 'c' },
  { id: 'move-in-move-out', n: 'Move-In and Move-Out Cleaning', s: 'Get your deposit back or welcome the next owner to a spotless home.', cta: 'Plan your move clean', v: 'Move-in/move-out', d: 'An empty-home clean designed for landlords, tenants, sellers and new owners.', l: ['Inside cabinets and drawers', 'Appliances inside and out', 'Floors, baseboards and closets', 'Fixtures, vents and light switches'], photo: 'b' },
  { id: 'office-commercial', n: 'Office and Commercial Cleaning', s: 'Reliable cleaning on a schedule that fits your business hours.', cta: 'Request a commercial bid', v: 'Office cleaning', d: 'Offices, studios and small retail spaces cleaned before or after hours so your team never works around us.', l: ['Desks, common areas and break rooms', 'Restrooms restocked and sanitized', 'Floors vacuumed and mopped', 'Trash and recycling removal'], photo: 'a' },
  { id: 'post-construction', n: 'Post-Construction Cleanup', s: 'Dust, debris and residue removed after remodels and new builds.', cta: 'Clean up after the build', v: 'Post-construction', d: 'The final clean after contractors leave, so the space is ready to use or show.', l: ['Fine dust removal from every surface', 'Window and glass cleaning', 'Adhesive and paint-splatter cleanup', 'Floors, vents and fixtures'], photo: 'b' },
  { id: 'recurring', n: 'Recurring Cleaning', s: 'Weekly, bi-weekly or monthly visits with the same friendly crew.', cta: 'Set up a schedule', v: 'Recurring cleaning', d: 'Choose a frequency and we handle the rest, with the same people each visit once you are on the schedule.', l: ['Weekly, bi-weekly or monthly service', 'Same day and time each visit', 'Notes on your preferences kept on file', 'Easy to pause or change'], photo: 'c' },
];

/* Cities: each one gets its own page at /service-areas/<city>/ */
export const CITIES = ['Sacramento', 'Roseville', 'Elk Grove', 'Folsom', 'Rancho Cordova', 'Citrus Heights', 'North Highlands', 'Davis'];
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* Hero tabs on the home page: [label, sentence] */
export const TABS: [string, string][] = [
  ['Residential', 'Weekly, bi-weekly or monthly visits that keep your home consistently fresh.'],
  ['Commercial', 'Offices, studios and small retail spaces cleaned around your business hours.'],
  ['Deep clean', 'A top-to-bottom reset including baseboards, grout and inside appliances.'],
  ['Move-out', 'Leave a rental spotless or hand over a move-ready home.'],
  ['Post-construction', 'Dust and residue removed after remodels and new builds.'],
];

/* "The difference" list on the home page: [title, sentence] */
export const FEATURES: [string, string][] = [
  ['Detail-focused cleaning', 'Corners, baseboards, fixtures and the spots most cleaners skip.'],
  ['Clear, upfront quotes', 'You know the price and what is included before we start.'],
  ['Flexible scheduling', 'One-time or recurring, with times that fit your week.'],
  ['Respectful of your space', 'Shoes, pets, privacy and personal items handled with care.'],
  ['Reliable supplies', 'We bring what we need. Tell us if you prefer fragrance-free products.'],
  ['Satisfaction focused', 'Something missed? Tell us and we will make it right.'],
];

/* FAQs: [question, answer]. They also feed FAQ schema for Google. */
export const FAQS: [string, string][] = [
  ['What areas do you serve?', `We clean in ${CITIES.join(', ')}. If you are nearby, call and we will confirm.`],
  ['How much does cleaning cost?', 'Pricing depends on size, condition and how often you want service. We give a free estimate before any work starts.'],
  ['Do I need to be home?', 'No. Many clients give us a door code or key. We will agree on access details when you book.'],
  ['Do you bring your own supplies?', 'Yes. We bring our own equipment and products. Let us know about allergies or product preferences.'],
  ['Can you clean after construction or a move?', 'Yes. We offer move-in, move-out and post-construction cleaning as separate services.'],
  ['What if I am not happy with the result?', 'Contact us within a day of the visit. We will come back and fix what was missed.'],
];

/* Reviews: [name, text]. Leave empty until you have real ones.
   Only add reviews from this business's own customers. */
export const REVIEWS: [string, string][] = [];

/* Gallery: which photos to show */
export const GALLERY: PhotoKey[] = ['a', 'b', 'c'];
