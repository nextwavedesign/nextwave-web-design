/* Blog settings: categories, authors, calls to action and case studies. Articles themselves are in src/content/blog/. */
import { BIZ } from '../config';

export interface Category { id: string; n: string; h1: string; desc: string; intro: string; group: 'local' | 'web' | 'ai' | 'software' | 'proof'; hub: [string, string] }
/* A category page only exists once it has an article, and stays out of Google until it has three. */
export const CATEGORIES: Category[] = [
  { id: 'sacramento-web-design', n: 'Sacramento web design', group: 'local', h1: 'Website buying guides for Sacramento businesses', desc: 'Guides to hiring a designer, planning a site and redesigning one, written for Sacramento business owners by a Sacramento web design company.', intro: 'For owners who are buying a website, replacing one, or wondering if they need to. Written in Sacramento, with prices and examples from our own work.', hub: ['Small business website design', '/services/website-design/'] },
  { id: 'local-seo', n: 'Local SEO and Google', group: 'local', h1: 'Local SEO and Google Business Profile guides', desc: 'How Google Maps and local search work for Sacramento-area businesses: profiles, reviews, service areas and fixing a site that does not show up.', intro: 'How to be found by people nearby, on the map and in regular search. We stick to what Google says in its own documentation and what we have done ourselves.', hub: ['Local SEO and Google Business Profile', '/services/local-seo/'] },
  { id: 'website-development', n: 'Website development', group: 'web', h1: 'Website design and development guides', desc: 'What goes into a good website: pages, structure, speed, online stores and interactive 3D, explained for people who do not build websites.', intro: 'What goes into a good website and why, explained for people who do not build them for a living.', hub: ['Web design by industry', '/web-design/'] },
  { id: 'small-business-growth', n: 'Small business growth', group: 'web', h1: 'Small business growth guides', desc: 'Practical ways for small businesses to turn website visitors into calls, bookings and repeat customers.', intro: 'Turning visitors into calls, bookings and repeat customers.', hub: ['Packages and pricing', '/pricing/'] },
  { id: 'website-security-performance', n: 'Security and speed', group: 'web', h1: 'Website security and speed guides', desc: 'Keeping a small business website fast, safe, accessible and online, with checks you can do yourself.', intro: 'Keeping a website fast, safe, accessible and online.', hub: ['Small business website design', '/services/website-design/'] },
  { id: 'ai-automation', n: 'AI and automation', group: 'ai', h1: 'AI and business automation guides', desc: 'What AI agents, chatbots and automation can and cannot do for a small business, with sources and without the hype.', intro: 'What AI can and cannot do for a business today. We name our sources and say when something is only a rumor.', hub: ['AI software development', '/ai-software-development/'] },
  { id: 'ai-headquarters', n: 'NextWave AI Headquarters', group: 'ai', h1: 'NextWave AI Headquarters', desc: 'Product updates and demonstrations from NextWave AI Headquarters, our software for directing and checking a team of AI agents.', intro: 'Product updates and demonstrations. These are about our own software, so read them as announcements.', hub: ['NextWave AI Headquarters', '/software-development/ai-headquarters/'] },
  { id: 'custom-software', n: 'Custom software', group: 'software', h1: 'Custom software guides', desc: 'When custom software makes sense, what it costs to own, and how dashboards and integrations replace manual work.', intro: 'When custom software makes sense, and when something off the shelf will do.', hub: ['Custom software development', '/software-development/'] },
  { id: 'biotech-software', n: 'Biotech software', group: 'software', h1: 'Biotechnology and scientific software', desc: 'Laboratory data, validation and research workflows, with demonstrations clearly marked as demonstrations.', intro: 'Laboratory data, validation and research workflows. Our examples are demonstrations, not validated clinical systems.', hub: ['Biotechnology software development', '/biotechnology-software-development/'] },
  { id: 'case-studies', n: 'Case studies', group: 'proof', h1: 'Case studies', desc: 'How specific websites and software projects were planned and built, with each one labeled as a client, our own business or a sample.', intro: 'How specific projects were planned and built. Each one says whether it is a client, our own business or a sample.', hub: ['Portfolio', '/portfolio/'] },
];
export const cat = (id: string) => CATEGORIES.find((c) => c.id === id)!;

/* Real people only. Add a full name, training or links when you want them public. */
export const AUTHORS = [
  { id: 'mike', name: BIZ.OWNER, role: `Owner, ${BIZ.NAME}`, photo: '/images/blog/author-mike.webp',
    bio: 'Mike owns NextWave Web Design in Sacramento. He also owns Rogue Junk Removal, a local hauling company, and depends on its website for his own customers.',
    knows: ['Small business website design', 'Local SEO', 'Google Business Profile', 'AI agents and automation'] },
];
export const author = (id: string) => AUTHORS.find((a) => a.id === id)!;

/* One is shown at the end of each article, matched to its subject. */
export const CTAS: Record<string, { h: string; p: string; b: string; href: string }> = {
  estimate: { h: 'Want a price for your website?', p: 'Tell us your business, your main services and the towns you cover. You get the price in writing before any work starts.', b: 'Get a free website estimate', href: '/get-free-estimate/?service=Website%20design' },
  seo: { h: 'Not sure why you do not show up?', p: `Send ${BIZ.OWNER} your business name and city. We will tell you what we see and what we would fix first.`, b: 'Ask about local SEO', href: '/get-free-estimate/?service=Local%20SEO%20and%20Google%20Business%20Profile' },
  software: { h: 'Have a job you would like software to do?', p: 'Describe the task in your own words. We will tell you honestly if it needs custom software, an AI agent, or neither.', b: 'Discuss your project', href: '/software-development/#project' },
};

/* Slugs in order, taken from real visitor numbers once analytics is connected. Empty = the section is not shown. */
export const POPULAR: string[] = [];

export const CASE_STUDIES = [
  { n: 'Rogue Junk Removal', kind: 'Our own company', p: '17 service pages, 26 area pages and a button that lets customers text a photo for a quote.', href: '/portfolio/rogue-junk-removal/', img: '/images/portfolio/shots/rogue-s.webp', alt: 'Rogue Junk Removal services page with photos of junk, furniture and appliance removal jobs' },
  { n: 'Diamond Hands Cleaning', kind: 'Client preview site', p: 'Six services, and answers to the questions people have before they let a cleaner into their home.', href: '/portfolio/diamond-hands-cleaning/', img: '/images/portfolio/shots/diamond-s.webp', alt: 'Diamond Hands Cleaning page listing what makes the company reliable to work with' },
];
