/* Extra, trade-specific copy for the contractor pages (merged into TRADES in config.ts).
   Every trade gets its own intro, page ideas and questions so the pages are not copies of each other. */
import type { Trade } from '../config';

export const TRADE_EXTRA: Record<string, Partial<Trade>> = {
  roofers: {
    who: 'roofers and roofing companies',
    intro: 'A roof is one of the biggest repairs a homeowner pays for, and most people have never bought one. They want to know if you handle their kind of roof, whether you are licensed and insured, and how soon someone can look at the leak. We build roofing websites that answer those questions and put a free inspection request on every page.',
    has: [['Repair and replacement split up', 'Someone with a drip over the kitchen and someone planning a full tear-off are different customers, so each gets a page.'], ['Roof types you install', 'Composition shingle, tile, metal and flat roofs, with photos of each.'], ['License and insurance in plain sight', 'Your contractor license number and coverage sit where people look for them.'], ['Photo upload by text', 'A button that opens a text to you, so a homeowner can send a picture of the damage.']],
    find: ['roof repair sacramento', 'roof leak repair near me', 'tile roof replacement sacramento'],
    qa: [['Can the site help with insurance claim jobs?', 'Yes. We can add a page that explains how you document damage and work with adjusters. You approve the wording, since rules on what a roofer may say about claims are strict.'], ['Should I list roof prices?', 'You do not have to. Many roofers explain what changes the price, such as pitch, layers and material, and then offer a free inspection.']],
  },
  plumbers: {
    who: 'plumbers and plumbing companies',
    intro: 'Plumbing searches come in two kinds: water is on the floor right now, or a water heater is getting old. The first person needs a phone number in two seconds. The second is comparing you with three others. A good plumbing website works for both, and that is how we lay yours out.',
    has: [['Emergency number first', 'A tap-to-call button stays on the screen, with your real after-hours policy next to it.'], ['A page per job', 'Water heaters, drains, slab leaks and repipes each have their own searches and their own questions.'], ['Tank or tankless explained', 'A short comparison that helps people decide before they call.'], ['Honest service call details', 'Say what a visit costs or how it works, and you get fewer price-only calls.']],
    find: ['emergency plumber sacramento', 'water heater replacement near me', 'drain cleaning sacramento'],
    qa: [['I do not offer 24-hour service. Will that hurt me?', 'No. We show your actual hours and let people leave a request overnight, so you can call them first thing in the morning.'], ['Can you build pages for each city I drive to?', 'Yes, for the places you really work in, with something specific to say about each one. Copying one page and swapping the city name does not help you.']],
  },
  hvac: {
    who: 'HVAC, heating and air conditioning companies',
    intro: 'In the Sacramento Valley, the phone rings hardest on the first 100-degree week and the first cold snap. Your website has to be ready before that. We build HVAC websites with repair pages for the rush, and replacement and maintenance pages that keep the calendar full in between.',
    has: [['Repair and replacement pages', 'AC repair, furnace repair, new systems and heat pumps are separate searches.'], ['Maintenance plan page', 'What is included, how often you come and how to sign up.'], ['Brands and systems', 'The equipment you install and the brands you service.'], ['Seasonal message', 'A banner you can change by text to us, such as current wait times or a tune-up offer.']],
    find: ['ac repair sacramento', 'furnace repair near me', 'heat pump installation sacramento'],
    qa: [['Can customers ask for financing on the site?', 'Yes. If you work with a lender, we link to its application page and keep the financial details on the lender\'s own site.'], ['When should we launch?', 'As early as you can. New pages take time to be found, so a site built in spring is in better shape for summer than one built in July.']],
  },
  electricians: {
    who: 'electricians and electrical contractors',
    intro: 'People are careful about who touches their wiring. They look for a license, clear services and some sign that you have done this job before. We build electrician websites that put those first, with separate pages for the bigger jobs such as panel upgrades and EV chargers.',
    has: [['EV charger page', 'What you need to know about the panel, the location and the car, with a short request form.'], ['Panel upgrade page', 'The signs a panel is too small and what the work involves.'], ['Safety problems explained', 'Flickering lights, warm outlets and tripping breakers, and when to call right away.'], ['Home and commercial', 'Separate pages if you do tenant improvements or work for general contractors.']],
    find: ['electrician sacramento', 'ev charger installation near me', 'electrical panel upgrade sacramento'],
    qa: [['Can people send a photo of their panel?', 'Yes. A text button lets them send it straight to your phone, which often saves a trip.'], ['Do you build sites for one-person shops?', 'Yes. The Starter package covers 1 to 4 pages, which is often enough for a solo electrician.']],
  },
  painters: {
    who: 'house painters and painting contractors',
    intro: 'Nobody hires a painter without seeing the work. Your website should open with finished rooms and exteriors, then explain your prep, because that is what separates you from the cheaper bid. We build painting websites around your photos and an easy way to book a walk-through.',
    has: [['Before and after gallery', 'Sorted by interior, exterior and cabinets.'], ['How you prep', 'Washing, scraping, patching, masking and priming, step by step.'], ['Cabinet painting page', 'It is a different buyer from a whole-house repaint and deserves its own page.'], ['Walk-through request', 'A short form asking for rooms, square footage or stories.']],
    find: ['house painters sacramento', 'cabinet painting near me', 'exterior painting sacramento'],
    qa: [['I only have phone photos. Is that okay?', 'Yes. Clear daylight phone photos work well. We crop and compress them so they look good and load fast.'], ['Can the site help with color choices?', 'We can add a page on how you handle samples and link to the color tools from the paint brands you use.']],
  },
  flooring: {
    who: 'flooring contractors and flooring stores',
    intro: 'Flooring customers start with a question, not a brand: what holds up to dogs, what works over concrete, what does it cost to refinish. We build flooring websites that answer those by material and then invite people to a measure or a showroom visit.',
    has: [['A page for each material', 'Hardwood, vinyl plank, laminate, tile and carpet, with where each one works best.'], ['Refinish or replace', 'A plain guide that brings in people who are still deciding.'], ['Room photos', 'Finished floors by room and material.'], ['In-home measure request', 'Rooms, rough size and current floor, so you arrive prepared.']],
    find: ['flooring installation sacramento', 'hardwood floor refinishing near me', 'vinyl plank installers sacramento'],
    qa: [['We have a showroom and we install. Can one site do both?', 'Yes. We build a showroom page with hours and directions, and separate installation pages for the areas your crew covers.'], ['Can we list the brands we carry?', 'Yes, with a link or logo where the brand allows it.']],
  },
  concrete: {
    who: 'concrete contractors',
    intro: 'A driveway or patio is a once-in-decades purchase, so people look hard at past work before they ask for a bid. We build concrete websites that show finished jobs up close, explain finishes and drainage in plain words, and collect the measurements you need for a first estimate.',
    has: [['Projects by type', 'Driveways, patios, walkways, slabs and retaining walls.'], ['Finishes compared', 'Broom, exposed aggregate, stamped and colored, with a photo of each.'], ['What affects the price', 'Demolition, access, thickness and square footage, explained before the call.'], ['Estimate form', 'Length, width, current surface and a spot to say how a truck gets in.']],
    find: ['concrete driveway sacramento', 'stamped concrete patio near me', 'concrete contractor sacramento'],
    qa: [['Can the site show a price per square foot?', 'Only if you want it to. A range with the reasons it changes can filter out calls that are not a fit.'], ['We mostly work for builders. Do we still need a website?', 'It helps when a general contractor looks you up. A short site with your license, equipment, past projects and contact details does the job.']],
  },
  landscapers: {
    who: 'landscapers and lawn care companies',
    intro: 'Weekly mowing and a full backyard redesign are very different sales. One is about price and showing up. The other is about trust and taste. We build landscaping websites that give each its own path, so the right people ask for the right thing.',
    has: [['Maintenance and design apart', 'Two clear routes from the home page, each with its own request form.'], ['Low-water yards', 'A page on drought-tolerant planting and drip irrigation, which suits Sacramento summers.'], ['Yard photos', 'Before, during and after, grouped by project.'], ['Route areas', 'The neighborhoods you already mow, so new customers fit your week.']],
    find: ['landscaping sacramento', 'drought tolerant landscaping near me', 'sprinkler repair sacramento'],
    qa: [['Can I turn off requests when I am booked?', 'Yes. Tell us and we change the form to a waiting list or post your next opening.'], ['Do you build sites for tree services?', 'Yes. Tree work gets its own pages for trimming, removal and stump grinding, plus your insurance details.']],
  },
  'junk-removal': {
    who: 'junk removal and hauling companies',
    intro: 'We know this trade from the inside, because we own a junk removal company in Sacramento. Customers want to know three things: do you take it, how soon, and roughly how much. We build junk removal websites from what we use every day on our own.',
    has: [['Text a photo for a quote', 'The fastest way to price a load, one tap from any page.'], ['A page per item and job', 'Furniture, appliances, hot tubs, garages and estates are all searched separately.'], ['What you do not take', 'Paint, chemicals and other items listed up front, so nobody is surprised at the curb.'], ['Before and after photos', 'Nothing sells a cleanout like an empty garage.']],
    find: ['junk removal sacramento', 'couch removal near me', 'estate cleanout sacramento'],
    qa: [['Do you really run a junk removal company?', 'Yes. Rogue Junk Removal in the Sacramento area is ours. You can read how its website is set up in our portfolio.'], ['Will you build a site for a competitor?', 'Yes. Ask us about your service area on the first call and we will be straight with you about any overlap.']],
    sample: { img: 'rogue', url: '/portfolio/rogue-junk-removal/', n: 'Rogue Junk Removal', t: 'Our own Sacramento hauling company. See how the site is organized and why.' },
  },
  'cleaning-companies': {
    who: 'house cleaners, maid services and janitorial companies',
    intro: 'Letting someone into your home or office takes trust. Cleaning customers want to know who is coming, what is included and what happens if something is missed. We build cleaning websites that settle those worries and steer people toward recurring service, which is where the steady income is.',
    has: [['Checklists by cleaning type', 'What a standard, deep and move-out clean each include.'], ['Recurring service page', 'Weekly, every two weeks and monthly, and how to change or pause.'], ['Home and office paths', 'Homeowners and office managers ask different questions, so they get different pages.'], ['Quote form that fits', 'Bedrooms, bathrooms, pets and how often.']],
    find: ['house cleaning sacramento', 'move out cleaning near me', 'office cleaning sacramento'],
    qa: [['Can the website help me hire cleaners?', 'Yes. We can add a jobs page with a short application that comes straight to you.'], ['Can customers book and pay online?', 'If you use a booking service, we link to it from every page. If not, a quote form keeps you in control of the price.']],
    sample: { img: 'diamond', url: '/portfolio/diamond-hands-cleaning/', n: 'Diamond Hands Cleaning', t: 'A Sacramento area cleaning company website. See how it is organized.' },
  },
  'general-contractors': {
    who: 'general contractors, remodelers and builders',
    intro: 'A remodel is a long relationship and a large check. Before anyone calls, they want proof that you finish what you start. We build contractor websites around complete project stories, a clear process and your license, so the people who reach out are already leaning toward you.',
    has: [['Project pages', 'The problem, the plan, the timeline and the finished rooms, one page per job.'], ['Your process', 'From first visit to final walk-through, including permits and change orders.'], ['ADU and addition pages', 'Backyard homes are a separate search with plenty of questions.'], ['Project request form', 'Type of work, city, budget range and when they hope to start.']],
    find: ['general contractor sacramento', 'adu builder near me', 'kitchen remodel sacramento'],
    qa: [['Should we ask for a budget on the form?', 'We suggest a range that people can skip. It helps you prepare without scaring anyone off.'], ['Can you use photos from our jobs?', 'Yes, as long as you have the owner\'s permission. We leave out addresses and house numbers.']],
  },
  'law-firms': { sample: { img: 'blackstone', url: 'https://blackstone-vale.roguejunk916.workers.dev', n: 'Blackstone & Vale', t: 'A sample law firm website we designed. The firm is made up.' } },
  'real-estate-agents': { sample: { img: 'aurelle', url: 'https://aurelle-estates.roguejunk916.workers.dev', n: 'Aurelle Estates', t: 'A sample luxury real estate website with a drone fly-through. The company is made up.' } },
  ecommerce: { sample: { img: 'ondelle', url: 'https://ondelle.roguejunk916.workers.dev', n: 'Ondelle', t: 'A sample fashion store with a working bag. The brand is made up.' } },
  photographers: { sample: { img: 'gianna', url: 'https://giannas-photos.roguejunk916.workers.dev', n: 'Gianna Photography', t: 'A photography portfolio we built for a client.' } },
};
