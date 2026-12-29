/* Words and lists used only on the home page. Prices, reviews, cities and industries come from config.ts,
   websites from portfolio.ts and software from products.ts, so nothing is typed twice. */

/* The four divisions. Each one links to its own page, which targets the national keywords. */
export const DIVISIONS = [
  { id: 'web', tab: 'Websites', h: 'Website design and development', p: 'From a four-page site for a plumber to a store with products you can turn in 3D. We write it with you, build it, host it and keep it up to date.',
    links: [['Small business websites', '/services/website-design/'], ['Online stores', '/web-design/ecommerce/'], ['Interactive 3D websites', '/services/interactive-3d-website-design/'], ['Website redesign', '/services/website-design/'], ['Hosting and updates', '/pricing/']], cta: ['Explore website design', '/services/website-design/'] },
  { id: 'soft', tab: 'Software', h: 'Custom software development', p: 'When the business runs on spreadsheets and copy and paste, we build the application that replaces them. Desktop, web or both, connected to the systems you already use.',
    links: [['Business applications', '/software-development/'], ['Customer portals and dashboards', '/software-development/'], ['Laboratory software', '/laboratory-software-development/'], ['Scientific software', '/scientific-software-development/'], ['API connections', '/software-development/']], cta: ['Explore software development', '/software-development/'] },
  { id: 'ai', tab: 'AI and automation', h: 'AI and business automation', p: 'AI agents with a job, a limit and a boss. They draft, sort, research and report, and a person approves the work before it counts.',
    links: [['NextWave AI Headquarters', '/software-development/ai-headquarters/'], ['Custom AI agents', '/ai-software-development/'], ['AI chatbots', '/ai-chatbot/'], ['Google review replies', '/services/ai-business-automation/']], cta: ['Explore AI solutions', '/ai-software-development/'] },
  { id: 'seo', tab: 'SEO and growth', h: 'SEO and digital growth', p: 'Being found is mostly careful work: a page for each service and city, a complete Google Business Profile, and a site that makes calling easy. Nobody can promise a ranking, and we do not.',
    links: [['Local SEO', '/services/local-seo/'], ['Google Business Profile', '/services/local-seo/'], ['Service area pages', '/service-areas/'], ['What a website costs', '/website-cost-sacramento/']], cta: ['Grow your business', '/services/local-seo/'] },
] as const;

/* Example searches for the SEO picture. These are examples of what people type, not ranking claims. */
export const SEARCHES: [string, string][] = [
  ['water heater repair roseville', 'A water heater page that names Roseville'],
  ['emergency dentist near me', 'An emergency page with hours and a number to tap'],
  ['couch removal elk grove', 'A furniture removal page with photo quotes by text'],
];

export const TRY: [string, string, string][] = [
  ['Take a lab chip apart, layer by layer', 'NEXOBIO SYSTEMS', 'https://nexobio-systems.roguejunk916.workers.dev'],
  ['Change the floor in eight rooms', 'Ostermere Floors', 'https://ostermere-floors.roguejunk916.workers.dev'],
  ['Stack your own burger and check out', 'Smash District', 'https://smash-district.roguejunk916.workers.dev'],
  ['Fly through a house at your own pace', 'Aurelle Estates', 'https://aurelle-estates.roguejunk916.workers.dev'],
  ['Ask our AI chatbot a question', 'NextWave AI Chatbot', '/ai-chatbot/'],
];

export const PROBLEMS: [string, string, string, string][] = [
  ['Customers cannot find you online', 'A website with a page for each service and city, plus local SEO and a complete Google profile.', 'Local SEO', '/services/local-seo/'],
  ['The website looks ten years old', 'A redesign that keeps the pages people already find and replaces the rest.', 'Website redesign', '/services/website-design/'],
  ['People visit but nobody calls', 'Clear services, real photos and a call, text or quote button wherever someone is ready.', 'Website design', '/services/website-design/'],
  ['The business runs on spreadsheets', 'One application with proper records, sign-ins and history.', 'Custom software', '/software-development/'],
  ['Staff repeat the same steps every day', 'The routine steps run by themselves and people handle the exceptions.', 'Automation', '/ai-software-development/'],
  ['Questions come in after you close', 'A chatbot that answers from your own information and takes a name and number.', 'AI chatbot', '/ai-chatbot/'],
  ['Your systems do not talk to each other', 'A connection between them, so one change shows up everywhere it should.', 'Integrations', '/software-development/'],
  ['You have AI tools and nobody in charge', 'Agents with roles, limits and an approval step, on one screen with a stop button.', 'AI Headquarters', '/software-development/ai-headquarters/'],
];

/* [stage, website, software, AI]. What the customer has in hand at the end of each stage. */
export const STAGES: [string, string, string, string][] = [
  ['Free consultation', 'A plain answer on what you need and what it costs', 'An honest view on whether software would help', 'An honest view on whether AI is the right tool'],
  ['Requirements', 'A list of pages, services and cities', 'Written requirements you can correct', 'The tasks an agent may do, and may not'],
  ['Plan and price', 'A written price before work starts', 'A plan, running costs and a written price', 'A plan, AI running costs and a written price'],
  ['Design', 'Your design, open on your own phone', 'Screens you can click through', 'The approval steps, drawn out'],
  ['Build', 'A private link that updates as we work', 'A working version at every stage', 'One agent working on sample data first'],
  ['Testing', 'Every link, form and phone size checked', 'Calculations and permissions checked', 'Answers checked against your real cases'],
  ['Your approval', 'Nothing goes live until you say so', 'Your team runs its own cases through it', 'You decide what it does without asking'],
  ['Launch', 'Domain connected, sitemap sent to Google', 'Installed, data moved, team shown how', 'Switched on, with a way to stop it'],
  ['Support', 'Hosting and small edits every month', 'Fixes, updates and a person to call', 'Adjustments as your work changes'],
];

/* The project planner. `features` changes with the first answer. */
export const NEEDS: [string, string][] = [['New website', 'web'], ['Website redesign', 'web'], ['Online store', 'shop'], ['Custom software', 'soft'], ['AI automation', 'ai'], ['AI agents', 'ai'], ['SEO', 'seo'], ['Not sure yet', 'any']];
export const FEATURES_BY: Record<string, string[]> = {
  web: ['Quote or booking form', 'Photo gallery', 'Page for each service', 'Page for each city', 'Google reviews', 'Logo or branding', '3D or interactive parts', 'AI chatbot'],
  shop: ['Product catalog', 'Cart and checkout', 'Local pickup', 'Shipping', 'Subscriptions', 'Move from another store', '3D product views', 'AI chatbot'],
  soft: ['User accounts', 'Dashboard', 'Customer portal', 'Reports', 'Approval steps', 'Connect to other software', 'Windows desktop app', 'File import and export'],
  ai: ['Answer customer questions', 'Draft emails or content', 'Read documents', 'Research and reports', 'Follow up with customers', 'Approval before anything goes out', 'Connect to other software', 'Run on our own computers'],
  seo: ['Google Business Profile', 'Service pages', 'City pages', 'Fix technical problems', 'Page titles and wording', 'Review replies'],
  any: ['More calls', 'Look more professional', 'Save staff time', 'Replace spreadsheets', 'Answer customers faster', 'Sell online'],
};
export const PLAN_INDUSTRIES = ['Home services or construction', 'Health care or dental', 'Restaurant or hospitality', 'Retail or online store', 'Real estate or property', 'Legal or professional services', 'Automotive', 'Biotech, pharma or laboratory', 'Manufacturing or logistics', 'Government or nonprofit', 'Technology', 'Something else'];
export const BUDGETS = ['Under $1,000', '$1,000 to $5,000', '$5,000 to $15,000', '$15,000 to $50,000', 'More than $50,000', 'Not sure yet'];
export const TIMES = ['As soon as possible', 'In the next month', 'In 1 to 3 months', 'In 3 to 6 months', 'Just looking'];

/* Real positions, for the service area map: [city, latitude, longitude, label side ('' hides the label until hover)] */
export const PLACES: [string, number, number, '' | 'r' | 'l' | 'b' | 't'][] = [
  ['Sacramento', 38.5816, -121.4944, 'b'], ['West Sacramento', 38.5805, -121.5302, ''], ['North Highlands', 38.6857, -121.3722, ''], ['Rio Linda', 38.691, -121.4486, 't'], ['Antelope', 38.7082, -121.33, ''], ['Citrus Heights', 38.7071, -121.2811, ''], ['Carmichael', 38.6171, -121.3283, ''], ['Fair Oaks', 38.6446, -121.2722, ''], ['Orangevale', 38.6785, -121.2258, ''], ['Rancho Cordova', 38.5891, -121.3027, 'r'], ['Elk Grove', 38.4088, -121.3716, 'r'], ['Galt', 38.2546, -121.2999, 'r'], ['Folsom', 38.678, -121.1761, 'b'], ['El Dorado Hills', 38.6857, -121.0822, 'r'], ['Roseville', 38.7521, -121.288, 'l'], ['Rocklin', 38.7907, -121.2358, ''], ['Lincoln', 38.8916, -121.293, 'l'], ['Granite Bay', 38.7632, -121.1638, 'r'], ['Loomis', 38.8213, -121.193, 'r'], ['Auburn', 38.8966, -121.0769, 'r'], ['Placerville', 38.7296, -120.7985, 'l'], ['Davis', 38.5449, -121.7405, 'b'], ['Woodland', 38.6785, -121.7733, 'b'],
];
export const RIVERS: [number, number][][] = [
  [[38.93, -121.64], [38.8, -121.72], [38.76, -121.62], [38.67, -121.62], [38.6, -121.53], [38.58, -121.51], [38.52, -121.55], [38.45, -121.5], [38.35, -121.56], [38.22, -121.6]],
  [[38.8, -121.09], [38.707, -121.156], [38.68, -121.18], [38.636, -121.22], [38.63, -121.28], [38.6, -121.32], [38.567, -121.4], [38.59, -121.46], [38.598, -121.515]],
];
