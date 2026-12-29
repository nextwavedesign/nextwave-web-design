/* Everything on the /service-areas/ page that is not already in config.ts.
   AREAS lists every place on the map and in the directory.
   A place with `page: false` is somewhere we work that does not have its own page. It links to the closest page that does.
   Only give a place its own page when there is something specific to say about it (see data/cities.ts). */
import { CITIES } from '../config';

export interface Area { n: string; county: string; at: [number, number]; label?: 'r' | 'l' | 't' | 'b'; line: string; page?: false; see?: string }
export const COUNTIES: [string, string, string][] = [
  ['Sacramento County', 'sacramento', 'Our home county, from the Natomas basin down to Galt and out to Folsom.'],
  ['Placer County', 'placer', 'Roseville, Rocklin and the towns along Interstate 80 up to Auburn.'],
  ['El Dorado County', 'el-dorado', 'The Highway 50 communities east of Folsom, up into Gold Country.'],
  ['Yolo County', 'yolo', 'Across the river from downtown, out to Davis and Woodland.'],
];
export const AREAS: Area[] = [
  { n: 'Sacramento', county: 'Sacramento County', at: [38.5816, -121.4944], label: 'b', line: 'Neighborhood shops, offices and contractors, from Land Park to Oak Park.' },
  { n: 'North Highlands', county: 'Sacramento County', at: [38.6857, -121.3722], line: 'McClellan Park companies and the trades that look after older homes.' },
  { n: 'Antelope', county: 'Sacramento County', at: [38.7082, -121.33], line: 'Home services for neighborhoods built in the 1980s and 1990s.' },
  { n: 'Citrus Heights', county: 'Sacramento County', at: [38.7071, -121.2811], line: 'Independent shops along Sunrise, Greenback and Auburn Boulevard.' },
  { n: 'Carmichael', county: 'Sacramento County', at: [38.6171, -121.3283], line: 'Health offices, tree and yard work, and long-standing family businesses.' },
  { n: 'Fair Oaks', county: 'Sacramento County', at: [38.6446, -121.2722], line: 'Village shops, classes and events, and homes near the river bluffs.' },
  { n: 'Orangevale', county: 'Sacramento County', at: [38.6785, -121.2258], line: 'Property, boat and RV services close to Folsom Lake.' },
  { n: 'Rancho Cordova', county: 'Sacramento County', at: [38.5891, -121.3027], label: 'r', line: 'Highway 50 offices, the Barrel District and newer neighborhoods to the south.' },
  { n: 'Elk Grove', county: 'Sacramento County', at: [38.4088, -121.3716], label: 'r', line: 'Family services, health care and restaurants in a large, diverse city.' },
  { n: 'Folsom', county: 'Sacramento County', at: [38.678, -121.1761], label: 'b', line: 'Historic district shops, tech offices and new homes south of Highway 50.' },
  { n: 'Rio Linda', county: 'Sacramento County', at: [38.691, -121.4486], label: 'l', line: 'Large-lot services, workshops and small-town word of mouth.' },
  { n: 'Galt', county: 'Sacramento County', at: [38.2546, -121.2999], label: 'r', line: 'Farm, ranch and market businesses at the south end of the county.' },
  { n: 'Elverta', county: 'Sacramento County', at: [38.7138, -121.4627], page: false, see: 'Rio Linda', line: 'Rural properties and home-based trades north of Rio Linda.' },
  { n: 'Arden-Arcade', county: 'Sacramento County', at: [38.6025, -121.379], page: false, see: 'Carmichael', line: 'Shops and offices along Arden, Watt, Fulton and Howe.' },
  { n: 'Natomas', county: 'Sacramento County', at: [38.655, -121.505], page: false, see: 'Sacramento', line: 'Family neighborhoods and offices between downtown and the airport.' },
  { n: 'Gold River', county: 'Sacramento County', at: [38.6263, -121.2466], page: false, see: 'Rancho Cordova', line: 'Planned villages by the American River, next to Rancho Cordova.' },
  { n: 'Roseville', county: 'Placer County', at: [38.7521, -121.288], label: 'l', line: 'Medical offices, retail and home services in the largest Placer County city.' },
  { n: 'Rocklin', county: 'Placer County', at: [38.7907, -121.2358], line: 'Classes, clinics and contractors for a city full of families.' },
  { n: 'Lincoln', county: 'Placer County', at: [38.8916, -121.293], label: 'l', line: 'Downtown shops and services for the Lincoln Hills community.' },
  { n: 'Granite Bay', county: 'Placer County', at: [38.7632, -121.1638], label: 'r', line: 'Pools, landscaping and remodels for homes on large lots.' },
  { n: 'Loomis', county: 'Placer County', at: [38.8213, -121.193], label: 'r', line: 'Acreage services, farm stands and small family shops.' },
  { n: 'Auburn', county: 'Placer County', at: [38.8966, -121.0769], label: 'r', line: 'Old Town, courthouse offices and foothill home services.' },
  { n: 'El Dorado Hills', county: 'El Dorado County', at: [38.6857, -121.0822], label: 't', line: 'Hillside homes, Town Center and larger custom projects.' },
  { n: 'Placerville', county: 'El Dorado County', at: [38.7296, -120.7985], label: 'l', line: 'Main Street, Apple Hill and businesses that change with the season.' },
  { n: 'Cameron Park', county: 'El Dorado County', at: [38.6688, -120.9872], page: false, see: 'El Dorado Hills', line: 'Home services and local shops between El Dorado Hills and Shingle Springs.' },
  { n: 'Shingle Springs', county: 'El Dorado County', at: [38.6657, -120.926], page: false, see: 'Placerville', line: 'Acreage, equipment and foothill trades along Highway 50.' },
  { n: 'West Sacramento', county: 'Yolo County', at: [38.5805, -121.5302], label: 'l', line: 'Port and warehouse companies, the riverfront and Southport homes.' },
  { n: 'Davis', county: 'Yolo County', at: [38.5449, -121.7405], label: 'b', line: 'Businesses that run on the UC Davis calendar.' },
  { n: 'Woodland', county: 'Yolo County', at: [38.6785, -121.7733], label: 'b', line: 'Agriculture, trucking and a historic Main Street.' },
];
/* The build stops if a city in config.ts is missing here, or the other way around. */
const withPage = AREAS.filter((a) => a.page !== false).map((a) => a.n);
const gap = [...CITIES.filter((c) => !withPage.includes(c)), ...withPage.filter((c) => !CITIES.includes(c))];
if (gap.length) throw new Error(`data/areas.ts and CITIES in config.ts do not match: ${gap.join(', ')}`);

/* Rivers and highways for the map, from real positions. */
export const RIVER_LINES: [number, number][][] = [
  [[38.93, -121.64], [38.8, -121.72], [38.76, -121.62], [38.67, -121.62], [38.6, -121.53], [38.58, -121.51], [38.52, -121.55], [38.45, -121.5], [38.35, -121.56], [38.245, -121.59]],
  [[38.8, -121.09], [38.707, -121.156], [38.68, -121.18], [38.636, -121.22], [38.63, -121.28], [38.6, -121.32], [38.567, -121.4], [38.59, -121.46], [38.598, -121.515]],
];
export const ROADS: { n: string; sign: [number, number]; pts: [number, number][] }[] = [
  { n: '80', sign: [38.932, -121.037], pts: [[38.52, -121.83], [38.553, -121.72], [38.572, -121.6], [38.59, -121.54], [38.632, -121.48], [38.645, -121.4], [38.69, -121.33], [38.735, -121.285], [38.79, -121.21], [38.82, -121.18], [38.9, -121.07], [38.95, -121.02]] },
  { n: '50', sign: [38.647, -121.03], pts: [[38.578, -121.53], [38.56, -121.47], [38.556, -121.4], [38.592, -121.29], [38.636, -121.2], [38.645, -121.11], [38.655, -121.06], [38.662, -120.98], [38.667, -120.92], [38.727, -120.8], [38.74, -120.76]] },
  { n: '99', sign: [38.325, -121.335], pts: [[38.557, -121.468], [38.47, -121.42], [38.4, -121.385], [38.3, -121.32], [38.2, -121.285]] },
  { n: '5', sign: [38.34, -121.475], pts: [[38.2, -121.435], [38.42, -121.485], [38.55, -121.512], [38.62, -121.515], [38.67, -121.56], [38.675, -121.68], [38.69, -121.78], [38.75, -121.83]] },
];

/* What we sell, sorted into four groups. Every link goes to the page that explains that service.
   AI phone answering is left out on purpose: the site and its chatbot say we do not offer it. */
export type Grp = 'web' | 'soft' | 'ai' | 'seo';
export const GROUP_TABS: [Grp, string][] = [['web', 'Websites'], ['soft', 'Software'], ['ai', 'AI and automation'], ['seo', 'Local SEO']];
export const OFFERS: [Grp, string, string, string][] = [
  ['web', 'Custom website design', 'Your services, photos and prices, laid out so a visitor can call in one tap.', '/services/website-design/'],
  ['web', 'Website redesign', 'Keep the pages people already find. Replace the rest.', '/services/website-design/'],
  ['web', 'Online stores', 'Products, checkout, shipping and local pickup.', '/web-design/ecommerce/'],
  ['web', 'Interactive 3D websites', 'Products, rooms and models that visitors can turn and explore.', '/services/interactive-3d-website-design/'],
  ['web', 'Website hosting and maintenance', 'Hosting and small edits every month, so the site stays current.', '/pricing/'],
  ['soft', 'Custom software development', 'One application in place of the spreadsheets and copy and paste.', '/software-development/'],
  ['soft', 'Enterprise applications', 'Portals, dashboards and approvals, connected to the systems you already use.', '/software-development/'],
  ['soft', 'Biotechnology software', 'Lab data checks, reporting and workflow tools for research teams.', '/biotechnology-software-development/'],
  ['ai', 'AI-powered software', 'Apps that read, sort and draft, with a person approving the result.', '/ai-software-development/'],
  ['ai', 'AI agents', 'Agents with a job, a limit and a stop button.', '/software-development/ai-headquarters/'],
  ['ai', 'AI chatbots', 'Answers from your own information, day or night. You can try ours now.', '/ai-chatbot/'],
  ['ai', 'Business workflow automation', 'Review replies, lead follow-up and scheduling without the retyping.', '/services/ai-business-automation/'],
  ['seo', 'Local SEO', 'A clear page for each service and each place you really work.', '/services/local-seo/'],
  ['seo', 'Google Business Profile optimization', 'The right category, services, hours and service area on Google Maps.', '/services/local-seo/'],
];

/* [industry, page, what the website has to do, project id from data/portfolio.ts] */
export const INDUSTRIES: [string, string, string, string?][] = [
  ['Contractors', '/web-design/general-contractors/', 'Finished projects, your license and a request form that asks the right questions.', 'ostermere'],
  ['HVAC companies', '/web-design/hvac/', 'Repair calls in July, replacement quotes the rest of the year.', 'tarnwick'],
  ['Plumbers', '/web-design/plumbers/', 'A number to tap while the water is still running.'],
  ['Electricians', '/web-design/electricians/', 'Panel upgrades and EV chargers explained before the visit.'],
  ['Roofers', '/web-design/roofers/', 'Leaks and full replacements split up, because they are different buyers.'],
  ['Junk removal companies', '/web-design/junk-removal/', 'Quotes from a photo. We run one of these ourselves.', 'rogue'],
  ['Cleaning companies', '/web-design/cleaning-companies/', 'What is included, who is coming and how to book every two weeks.', 'diamond'],
  ['Restaurants', '/web-design/restaurants/', 'A menu that opens fast on a phone, then an order button.', 'smash'],
  ['Dental practices', '/web-design/dentists/', 'Treatments, insurance and a friendly face before the first call.', 'arcelle'],
  ['Medical practices', '/web-design/healthcare/', 'Services, providers and a link to the patient portal you already use.', 'kinarc'],
  ['Law firms', '/web-design/law-firms/', 'Practice areas in plain words and a private way to ask for a consultation.', 'blackstone'],
  ['Real estate agencies', '/web-design/real-estate-agents/', 'Listings, neighborhoods and tours people can move through at their own pace.', 'aurelle'],
  ['Auto repair and detailing', '/web-design/auto-repair/', 'Packages, prices and a booking request by text.'],
  ['Biotechnology companies', '/biotechnology-software-development/', 'Science that visitors can explore, and software for the data behind it.', 'nexobio'],
  ['Professional services and everyone else', '/web-design/', 'Accountants, salons, gyms, vets, hotels and more. See every industry.'],
];
