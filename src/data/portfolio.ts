/* ==========================================================================
   PORTFOLIO SETTINGS: the /portfolio/ page is built from this list.

   TO ADD A SITE
   1. Add four pictures to /public/images/portfolio/shots/:
        <id>-d.webp     desktop screenshot, 1280 px wide
        <id>-d-sm.webp  the same, 640 px wide
        <id>-m.webp     phone screenshot, 330 px wide
        <id>-s.webp     (optional) a second screenshot, shown on mouse-over. Then add the id to HOVER below.
   2. Add one entry below. That is all.

   SCORING (100 points). Judge a new site against the ones already here, on a computer and a phone:
     design 25, originality 20, interaction 20, phone layout 15, speed 10, sales appeal 10.
   The page sorts by score, and the six highest website scores become "Featured" by themselves.
   Scores are for ordering only. They are never shown to visitors.
   ========================================================================== */

export type Kind = 'own' | 'client' | 'preview' | 'concept' | 'demo';
export interface Project {
  id: string; name: string;
  section: 'web' | 'immersive' | 'software' | 'real' | 'industry'; // where it sits when it is not featured
  type: Kind; industry: string;
  score: [number, number, number, number, number, number];
  filters: string[];
  url: string; kind: string; short: string; features: string[]; about: string;
  link: [string, string]; credit?: string;
}

export const TYPE_LABEL: Record<Kind, string> = {
  own: 'Our own business',
  client: 'Client project',
  preview: 'Local business preview',
  concept: 'Demo concept',
  demo: 'Software demo',
};

export const FILTERS: [string, string][] = [
  ['all', 'All projects'], ['featured', 'Featured'], ['luxury', 'Luxury websites'], ['3d', '3D & interactive'],
  ['ecommerce', 'E-commerce'], ['home', 'Home services'], ['healthcare', 'Healthcare'], ['professional', 'Professional services'],
  ['restaurants', 'Restaurants'], ['software', 'Custom software'], ['ai', 'AI applications'], ['government', 'Government'],
];

export const FEATURED_COUNT = 6;

export const PROJECTS: Project[] = [
  { id: 'nexobio', name: 'NEXOBIO SYSTEMS', section: 'web', type: 'concept', industry: 'Biotechnology and AI',
    score: [24, 19, 19, 14, 9, 10], filters: ['3d', 'healthcare'],
    url: 'https://nexobio-systems.roguejunk916.workers.dev', kind: 'Biotech and AI company website',
    short: 'Interactive 3D science: take a lab chip apart and explore a 3D body.',
    features: ['3D lab chip', 'Scroll story', 'Data dashboard', 'PDF cost calculator'],
    about: 'A biotech website design with interactive 3D science. Visitors can take a lab chip apart layer by layer, scroll from a server room into living tissue, and turn a 3D human body to study each organ. It has a working data dashboard with simulated results, a cost calculator that exports a PDF, a product catalog and a six-step study request form across 11 pages. The company is made up.',
    link: ['Interactive 3D website design', '/services/interactive-3d-website-design/'] },
  { id: 'boba', name: 'Blorp Boba', section: 'web', type: 'concept', industry: 'Boba tea shop',
    score: [23, 20, 19, 14, 9, 9], filters: ['3d', 'restaurants', 'ecommerce'],
    url: 'https://blorp-boba.roguejunk916.workers.dev', kind: 'Boba tea shop website',
    short: 'Bright, playful drink shop with 3D cups, a drink builder and a cart.',
    features: ['3D drinks', 'Build-your-own cup', 'Working cart'],
    about: 'A boba tea shop website design with 3D drinks, a build-your-own cup and a working cart. It shows how a restaurant, cafe or drink shop can let customers explore the menu and put together an order on a phone. The shop is made up.',
    link: ['Restaurant website design', '/web-design/restaurants/'] },
  { id: 'smash', name: 'Smash District', section: 'web', type: 'concept', industry: 'Burger restaurant',
    score: [24, 19, 18, 13, 9, 10], filters: ['3d', 'restaurants', 'ecommerce'],
    url: 'https://smash-district.roguejunk916.workers.dev', kind: 'Burger restaurant website',
    short: 'A bold burger brand with online ordering and a burger that comes apart as you scroll.',
    features: ['Scroll animation', 'Burger builder', 'Cart and checkout', 'Location pages'],
    about: 'A burger restaurant website design with online ordering. Scrolling takes a burger apart layer by layer and puts it back together. It has a full menu with prices and allergens, a build-your-own burger that stacks up as you choose, a working cart and checkout, a page for each location and a catering estimate. The restaurant is made up.',
    link: ['Restaurant website design', '/web-design/restaurants/'] },
  { id: 'ostermere', name: 'Ostermere Floors', section: 'web', type: 'concept', industry: 'Flooring installation',
    score: [23, 17, 19, 14, 9, 10], filters: ['luxury', '3d', 'home'],
    url: 'https://ostermere-floors.roguejunk916.workers.dev', kind: 'Flooring company website',
    short: 'See new floors in eight rooms before you ask for an estimate.',
    features: ['Room visualizer', 'Cost calculator', 'Before and after sliders'],
    about: 'A luxury flooring installation website design with a live room visualizer. Visitors pick from eight rooms, then change the flooring, color, wood grain, plank width, pattern and finish and see it right away. It also has a cost calculator, before-and-after sliders, a page for each of 16 floors and 15 services, and an estimate and sample request form. The company is made up.',
    link: ['Flooring company website design', '/web-design/flooring/'] },
  { id: 'solvane', name: 'Solvane Optometry', section: 'web', type: 'concept', industry: 'Optometry and eyewear',
    score: [23, 18, 17, 14, 10, 9], filters: ['luxury', '3d', 'healthcare'],
    url: 'https://solvane-optometry.roguejunk916.workers.dev', kind: 'Optometry website',
    short: 'Turn 3D eyeglass frames, try them on and preview vision conditions.',
    features: ['3D frames', 'Virtual try-on', 'Vision simulator', 'Booking form'],
    about: 'A luxury optometry website design for eye doctors and eyewear boutiques. Visitors can turn 3D frames, try them on, see how different vision conditions look, tour the clinic and walk through a booking form. It has a page for each of 13 services, including eye exams, contact lenses, dry eye and children’s eye care. The practice is made up.',
    link: ['Health care website design', '/web-design/healthcare/'] },
  { id: 'ondelle', name: 'Ondelle', section: 'web', type: 'concept', industry: 'Fashion online store',
    score: [24, 19, 15, 14, 9, 9], filters: ['luxury', '3d', 'ecommerce'],
    url: 'https://ondelle.roguejunk916.workers.dev', kind: 'Fashion ecommerce website',
    short: 'An editorial fashion store with color swapping and a working bag.',
    features: ['Color swatches', 'Shopping bag', 'Scroll-driven model', 'Fabric film'],
    about: 'A fashion ecommerce website design for clothing brands and boutiques. Shoppers can swap colors and add pieces to a working bag, while a scroll-driven model and a moving fabric film show off the collection. The brand is made up.',
    link: ['Ecommerce website design', '/web-design/ecommerce/'] },
  { id: 'caldrey', name: 'Caldrey Fine Watches', section: 'immersive', type: 'concept', industry: 'Fine watches',
    score: [23, 19, 17, 14, 7, 9], filters: ['luxury', '3d', 'ecommerce'],
    url: 'https://caldrey-watches.roguejunk916.workers.dev', kind: 'Luxury watch store website',
    short: 'A watch shop that plays like a film as you scroll.',
    features: ['Scroll-driven film', '3D carousel', 'Pixel lettering'],
    about: 'A luxury watch website design for jewelers, watch dealers and high-end retail. A film plays as you scroll, a 3D carousel turns through the watches, and the lettering comes together pixel by pixel. The shop is made up.',
    link: ['Ecommerce website design', '/web-design/ecommerce/'] },
  { id: 'tarnwick', name: 'Tarnwick Air', section: 'immersive', type: 'concept', industry: 'Heating and cooling',
    score: [22, 17, 18, 14, 7, 10], filters: ['3d', 'home'],
    url: 'https://tarnwick-air.roguejunk916.workers.dev', kind: 'Heating and cooling company website',
    short: 'Watch cold air move through a house and see ductwork drawn in 3D.',
    features: ['3D duct scan', 'Animated cutaway', 'Savings calculator', 'Booking form'],
    about: 'An HVAC website design for heating and air conditioning companies. An animated cutaway follows cold air through a house, a scan draws the ductwork in 3D, and a thermostat switches the page between heating and cooling. It has a savings calculator, a service area map, a page for each of 12 services and a booking form. The company is made up.',
    link: ['HVAC website design', '/web-design/hvac/'] },
  { id: 'aurelle', name: 'Aurelle Estates', section: 'immersive', type: 'concept', industry: 'Luxury real estate',
    score: [25, 18, 18, 14, 2, 10], filters: ['luxury', '3d', 'professional'],
    url: 'https://aurelle-estates.roguejunk916.workers.dev', kind: 'Luxury real estate website',
    short: 'Fly through a property on drone footage at your own pace.',
    features: ['Drone fly-through', 'Property listings', 'Floor plans', 'Viewing requests'],
    about: 'A luxury real estate website design built around a drone fly-through. Visitors scroll or tap to fly from the pool court to the lounge, terrace, kitchen and bedroom at their own pace, then browse listings with galleries, floor plans and a viewing request form. We can build yours with your own drone footage. The company is made up.',
    link: ['Real estate website design', '/web-design/real-estate-agents/'],
    credit: 'Drone footage: Charles Marlow, CC BY.' },
  { id: 'brain', name: 'Inside Your Brain', section: 'immersive', type: 'concept', industry: 'Education and science',
    score: [21, 20, 19, 12, 9, 5], filters: ['3d'],
    url: '/samples/brain/', kind: 'Interactive 3D website',
    short: 'A 3D brain you can turn and explore, with a guided tour.',
    features: ['3D particle brain', 'Guided tour', 'Drag to explore'],
    about: 'An interactive 3D website with a brain you can turn and explore, plus a guided tour of 22 things it does without asking. It shows how 3D web design can explain a hard subject for schools, health care or product pages.',
    link: ['Interactive 3D website design', '/services/interactive-3d-website-design/'] },
  { id: 'crownhold', name: 'Crownhold Tree Co.', section: 'industry', type: 'concept', industry: 'Tree service',
    score: [21, 15, 17, 13, 9, 9], filters: ['3d', 'home'],
    url: 'https://crownhold-tree.roguejunk916.workers.dev', kind: 'Tree service website',
    short: 'Price a tree job with a tree drawn to scale.',
    features: ['Price calculator', 'Before and after sliders', 'Photo upload form'],
    about: 'A tree service website design for arborists and tree removal companies. It has a price calculator with a tree drawn to scale, before-and-after sliders, a page for each of 13 services, step-by-step emergency help, a service area map and an estimate form with photo upload. The company is made up.',
    link: ['Landscaping and tree website design', '/web-design/landscapers/'] },
  { id: 'arcelle', name: 'Arcelle Dental', section: 'industry', type: 'concept', industry: 'Cosmetic dentistry',
    score: [23, 14, 14, 14, 9, 9], filters: ['luxury', 'healthcare'],
    url: 'https://arcelle-dental.roguejunk916.workers.dev', kind: 'Cosmetic dentist website',
    short: 'A calm, editorial site for a cosmetic and family dentist.',
    features: ['15 treatment guides', 'Before and after slider', 'Shade guide', 'Appointment form'],
    about: 'A luxury dental website design for cosmetic and family dentists. It explains 15 treatments, including veneers, dental implants, teeth whitening and Invisalign, with a before-and-after slider, a tooth shade guide and an appointment request form. The practice is made up.',
    link: ['Dental website design', '/web-design/dentists/'] },
  { id: 'blackstone', name: 'Blackstone & Vale', section: 'industry', type: 'concept', industry: 'Law firm',
    score: [22, 15, 13, 13, 9, 10], filters: ['luxury', 'professional'],
    url: 'https://blackstone-vale.roguejunk916.workers.dev', kind: 'Law firm website',
    short: 'A refined law firm site that opens on film.',
    features: ['Film opening', 'Practice areas', 'Attorney profiles', 'Consultation form'],
    about: 'A luxury law firm website design with a film opening. Eight practice areas, including business law, real estate law, employment law and estate planning, sit like books on a shelf, next to attorney profiles, common questions and a consultation request form. The firm is made up.',
    link: ['Law firm website design', '/web-design/law-firms/'] },
  { id: 'ember-lane', name: 'Ember Lane Studio', section: 'immersive', type: 'concept', industry: 'Photo and video studio',
    score: [21, 16, 17, 13, 6, 7], filters: ['3d', 'professional'],
    url: 'https://ember-lane-photo.roguejunk916.workers.dev', kind: 'Photo and video studio website',
    short: 'Live video transitions and a 3D carousel of work.',
    features: ['Video transitions', '3D carousel', 'Full-size gallery'],
    about: 'A photography and videography website design with live video transitions and a 3D carousel. It presents portraits, fashion, events and property films, with work that opens full size and a button to book a shoot. The studio is made up.',
    link: ['Videography website design', '/web-design/videographers/'] },
  { id: 'hotel', name: 'Hotel Averline', section: 'industry', type: 'concept', industry: 'Boutique hotel',
    score: [22, 14, 12, 14, 8, 9], filters: ['luxury'],
    url: 'https://hotel-averline.roguejunk916.workers.dev', kind: 'Luxury hotel website',
    short: 'An airy hotel site with a lobby film and direct booking requests.',
    features: ['Lobby film', 'Room pages', 'Booking form'],
    about: 'A luxury hotel website design that opens with a lobby film. Room pages and a booking form let guests see the property and ask for a stay directly, without a travel site in between. A good fit for boutique hotels, inns and resorts. The hotel is made up.',
    link: ['Hotel website design', '/web-design/hotels/'] },
  { id: 'kinarc', name: 'Kinarc Physical Therapy', section: 'industry', type: 'concept', industry: 'Physical therapy',
    score: [20, 14, 15, 11, 10, 8], filters: ['3d', 'healthcare'],
    url: 'https://kinarc-pt.roguejunk916.workers.dev', kind: 'Physical therapy website',
    short: 'A physical therapy site with a turning 3D body map.',
    features: ['3D body map', 'Exercise demos', 'Appointment form'],
    about: 'A physical therapy website design with a turning 3D body map, moving exercise demonstrations and a working appointment form. It covers sixteen services, sports rehab, therapist profiles, a clinic tour, insurance and common questions. A good fit for physical therapists, sports medicine and rehab clinics. The clinic is made up.',
    link: ['Website design by industry', '/web-design/'] },
  { id: 'ice-cream', name: 'Sunday Spoon Ice Cream', section: 'industry', type: 'concept', industry: 'Ice cream shop',
    score: [18, 17, 15, 12, 8, 7], filters: ['3d', 'restaurants'],
    url: '/samples/ice-cream/', kind: 'Ice cream shop website',
    short: 'An animated scoop shop with a liquid touch effect.',
    features: ['Liquid effect', 'Flavor list', 'Pop-up calendar'],
    about: 'An animated ice cream shop website design with a liquid mouse effect. It has a flavor list, take-home tubs and a calendar of upcoming scoops, and would suit gelato, frozen yogurt and dessert shops too. The shop is made up.',
    link: ['Ice cream shop website design', '/web-design/ice-cream-shops/'] },
  { id: 'rogue', name: 'Rogue Junk Removal', section: 'real', type: 'own', industry: 'Junk removal',
    score: [20, 12, 12, 13, 9, 10], filters: ['home'],
    url: 'https://roguejunkremoval.com', kind: 'Junk removal website',
    short: 'Our own Sacramento hauling company, with a page for every service and area.',
    features: ['Service pages', 'Area pages', 'Photo quotes by text', 'Before and after gallery'],
    about: 'A junk removal website for our own Sacramento hauling company. It has a page for each service, from furniture removal and estate cleanouts to demolition and dumpster rental, plus service area pages for Roseville, Elk Grove, Folsom and more. Clear pricing, a before-and-after gallery and tap-to-call buttons help local customers get an estimate fast.',
    link: ['How we built it', '/portfolio/rogue-junk-removal/'] },
  { id: 'willowmere', name: 'City of Willowmere', section: 'industry', type: 'concept', industry: 'City government',
    score: [17, 12, 17, 13, 9, 5], filters: ['government'],
    url: '/samples/willowmere/', kind: 'City government website',
    short: 'Departments, forms, agendas and news, in English or Spanish.',
    features: ['Site search', 'English and Spanish', 'Online forms', 'Staff directory'],
    about: 'A city government website design for towns, cities and special districts. Residents can find departments, a staff directory, online forms, agendas and documents, news and an event calendar, in English or Spanish. The city is made up.',
    link: ['Website design in all 50 states', '/service-areas/nationwide/'] },
  { id: 'diamond', name: 'Diamond Hands Cleaning', section: 'real', type: 'preview', industry: 'House and office cleaning',
    score: [18, 10, 9, 12, 9, 10], filters: ['home'],
    url: 'https://diamond-hands-cleaning.roguejunk916.workers.dev', kind: 'Cleaning company website',
    short: 'A clear cleaning-company site. Preview, with final photos still to come.',
    features: ['Six service pages', 'Call, text or online requests', 'Service areas'],
    about: 'A house cleaning and office cleaning website for a Sacramento area company. It covers deep cleaning, move-in and move-out cleaning, commercial cleaning and recurring service, with local service areas, a gallery and free estimate requests by phone, text or online.',
    link: ['How we built it', '/portfolio/diamond-hands-cleaning/'] },
  { id: 'leads', name: 'NextWave Leads', section: 'real', type: 'own', industry: 'Sales software',
    score: [17, 11, 12, 8, 10, 9], filters: ['software', 'professional'],
    url: 'https://nextwavenewleads.com', kind: 'Online product website',
    short: 'Our own product: lists of newly licensed businesses for sales teams.',
    features: ['Sample table', 'Pricing', 'Customer sign-in', 'Click-to-call desk'],
    about: 'A website for our own online product: lists of newly licensed local businesses with phone numbers, for sales teams. It has a sample table, a city list, pricing, a video, common questions and customer sign-in to a click-to-call desk.',
    link: ['Website design and local SEO', '/services/website-design/'] },
  { id: 'gianna', name: 'Gianna Photography', section: 'real', type: 'client', industry: 'Photography',
    score: [18, 11, 8, 14, 7, 8], filters: ['professional'],
    url: 'https://giannas-photos.roguejunk916.workers.dev', kind: 'Photography portfolio website',
    short: 'A simple portfolio that puts the photographs first.',
    features: ['Photo gallery', 'About page', 'Session booking'],
    about: 'A photography portfolio website that puts the pictures first. It has recent work on the home page, a full photo gallery, an about page and a simple way to book a session.',
    link: ['Photography website design', '/web-design/photographers/'] },
  { id: 'dental', name: 'Tavelin Dental Studio', section: 'industry', type: 'concept', industry: 'Dental practice',
    score: [15, 10, 10, 12, 7, 8], filters: ['healthcare'],
    url: '/samples/dental/', kind: 'Dental practice website',
    short: 'A straightforward dental practice site with smooth scrolling.',
    features: ['Treatment pages', 'Team and fees', 'Online booking form'],
    about: 'A dental practice website design with smooth scrolling effects. It has pages for general dentistry, cosmetic dentistry and teeth straightening, along with the team, fees, a gallery and online booking. The practice is made up.',
    link: ['Dental website design', '/web-design/dentists/'] },
  { id: 'biobridge', name: 'BioBridge AI', section: 'software', type: 'demo', industry: 'Scientific data software',
    score: [21, 15, 17, 11, 10, 9], filters: ['software', 'ai'],
    url: '/demos/biobridge/', kind: 'Scientific data software demo',
    short: 'Cleans and checks lab data in your browser, then compares model predictions with measurements.',
    features: ['Data quality checks', 'Model evaluation', 'Audit trail', 'Report export'],
    about: 'An early demonstration build of research software, running on invented sample data. It is not validated software and is not for clinical or regulated use.',
    link: ['BioBridge AI product overview', '/software-development/biobridge-ai/'] },
  { id: 'chatbot', name: 'NextWave AI Chatbot', section: 'software', type: 'demo', industry: 'AI customer service',
    score: [20, 13, 17, 14, 9, 10], filters: ['ai'],
    url: '/ai-chatbot/', kind: 'AI chatbot demo',
    short: 'A working AI assistant that answers questions from our own business information.',
    features: ['Live AI replies', 'Call-back requests', 'Uses your services and hours'],
    about: 'Ask it about websites, prices or local SEO. A chatbot built for your business would answer from your services, hours and prices. Like any AI it can make mistakes, so it points people to a person when it matters.',
    link: ['AI chatbot and review replies', '/services/ai-business-automation/'] },
];

/* Sites that have a second screenshot for mouse-over. */
export const HOVER = new Set(['nexobio', 'boba', 'smash', 'ostermere', 'solvane', 'ondelle', 'caldrey', 'tarnwick', 'aurelle', 'crownhold', 'arcelle', 'blackstone', 'ember-lane', 'hotel', 'kinarc', 'rogue', 'diamond', 'gianna']);

/* Sites with no phone picture. NextWave Leads scrolls sideways on phones; add its picture once that is fixed. */
export const NO_PHONE = new Set(['leads']);

export const total = (p: Project) => p.score.reduce((a, b) => a + b, 0);
export const RANKED = [...PROJECTS].sort((a, b) => total(b) - total(a));
export const FEATURED = RANKED.filter((p) => p.section !== 'software').slice(0, FEATURED_COUNT);
