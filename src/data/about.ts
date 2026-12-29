/* Words and lists used only on the About page (/about-us/).
   Prices, phone, reviews and cities come from config.ts, software from products.ts and websites from portfolio.ts.
   Only put something here that is true today and that you could show a customer. */
import { BIZ, PACKAGES, PAGES } from '../config';

/* Rogue Junk Removal. Counted on roguejunkremoval.com and its Google profile on the date below. Update them together. */
export const ROGUE = {
  url: 'https://roguejunkremoval.com/',
  google: 'https://maps.google.com/maps?cid=1043176028322521397',
  servicePages: 21, areaPages: 26, reviews: 131, checked: 'December 28, 2026',
};

/* What running our own local company covers: [topic, what we learned from it] */
export const LESSONS: [string, string][] = [
  ['Customer acquisition', 'Someone with a full garage wants it gone soon. Being easy to find and easy to reach comes before everything else.'],
  ['Local SEO', 'People search for a couch, a hot tub or a garage cleanout in their own town. Each of those jobs has its own page.'],
  ['Google Business Profile', 'Categories, service area, hours, photos and posts. We look after our own listing, not only other people’s.'],
  ['Lead generation', 'Customers text a photo of the pile and get an estimate back, with no visit and no long form.'],
  ['Website conversion', 'Call, text and estimate buttons stay close by, next to before-and-after photos of real jobs.'],
  ['Customer communications', 'How much, how soon, do you take this? We hear the same questions you do, so the site answers them first.'],
  ['Service-area marketing', `${ROGUE.areaPages} area pages, for places the truck really goes.`],
  ['Online reputation', 'Reviews feel different when the company is yours. We reply to them, and we never write or buy them.'],
  ['Business automation', 'Review replies and weekly posts follow a routine, so that is work we hand to software. Complaints go to a person.'],
];

/* What we build. [name, page it links to] or just a name when no page covers it yet. */
type Item = string | [string, string];
export const ABILITIES: { id: string; h: string; p: string; items: Item[]; cta: [string, string] }[] = [
  { id: 'web', h: 'Website design and development', p: 'From a four-page site for a contractor to a store with products you can turn in 3D.',
    items: [['Professional business websites', '/services/website-design/'], 'Custom website development', ['Interactive 3D websites', '/services/interactive-3d-website-design/'], ['Immersive digital experiences', '/portfolio/'], ['E-commerce websites', '/web-design/ecommerce/'], 'Responsive web design', 'Website redesign', 'Conversion-focused landing pages'],
    cta: ['See website design', '/services/website-design/'] },
  { id: 'soft', h: 'Custom software development', p: 'Applications shaped around how your company already works, for the desktop, the web or both.',
    items: ['Custom business applications', 'Enterprise software', 'Business management platforms', 'Interactive dashboards', 'CRM systems', 'Workflow management', ['Scientific software', '/scientific-software-development/'], ['Laboratory software', '/laboratory-software-development/'], ['Biotechnology software', '/biotechnology-software-development/'], ['Pharmaceutical software', '/pharmaceutical-software-development/'], 'API integrations'],
    cta: ['See software development', '/software-development/'] },
  { id: 'ai', h: 'Artificial intelligence', p: 'Agents with a job, a limit and a person in charge of them.',
    items: [['Custom AI agents', '/ai-software-development/'], 'Multi-agent AI systems', ['AI workforce management', '/software-development/ai-headquarters/'], ['AI chatbots', '/ai-chatbot/'], 'Research agents', 'AI customer support', 'AI-powered business applications'],
    cta: ['Discover our AI solutions', '/ai-software-development/'] },
  { id: 'auto', h: 'Business automation', p: 'The steps your team repeats every day, done the same way each time, with a person on the exceptions.',
    items: ['Lead management', ['Google review replies', '/services/ai-business-automation/'], 'Customer follow-up', 'Appointment scheduling', 'Automated reporting', 'Administrative workflows', 'Connections between your software'],
    cta: ['See business automation', '/services/ai-business-automation/'] },
  { id: 'seo', h: 'SEO and digital growth', p: 'Careful, honest work that makes a business easier to find. Nobody can promise a ranking, and we do not.',
    items: [['Sacramento local SEO', '/services/local-seo/'], 'Google Business Profile', 'Technical SEO', 'On-page SEO', 'Website performance', ['Service-area strategy', '/service-areas/'], 'Search visibility'],
    cta: ['See local SEO', '/services/local-seo/'] },
];

/* The tour of NextWave AI Headquarters. Every line describes something in the current build (see /software-development/ai-headquarters/).
   img is a screenshot in /images/software/, x and y are where to look in percent, z is how far to zoom in. */
export const HQ_VIEWS: { t: string; d: string; img: string; x: number; y: number; z: number }[] = [
  { t: 'One place for the whole AI team', d: 'Ten agents share one office, one task board and one stop button.', img: 'hq-office', x: 58, y: 50, z: 1 },
  { t: 'Agents with a specialty', d: 'ECHO handles customer service. HUNTER looks for leads. CODEX works on websites. You can change their duties or add your own.', img: 'hq-office', x: 57.5, y: 60, z: 2.3 },
  { t: 'Departments', d: 'Seven departments, signposted around the office, so work goes to the right desk.', img: 'hq-office', x: 82, y: 43, z: 2.1 },
  { t: 'Workflows that wait for you', d: 'A website project runs as eleven steps. The next one opens when you approve the one before.', img: 'hq-production', x: 56, y: 42, z: 1.35 },
  { t: 'Live activity', d: 'Who is working, who is blocked and what needs your review, counted across the top.', img: 'hq-office', x: 45, y: 12, z: 2 },
  { t: 'Task management', d: 'Each draft arrives with its history. Approve it, or send it back with notes.', img: 'hq-review', x: 50, y: 49, z: 1.55 },
  { t: 'Research and reporting', d: 'Agents can read public web pages, if you allow it, and list their sources with the draft.', img: 'hq-office', x: 27, y: 50, z: 2.3 },
  { t: 'Routine operations', d: 'Optional daily and weekly jobs prepare the usual drafts. They stay off until you turn them on.', img: 'hq-agents', x: 58, y: 42, z: 1.3 },
  { t: 'Management dashboards', d: 'Finished work by department and open work by agent, counted from the task board.', img: 'hq-analytics', x: 57, y: 50, z: 1.2 },
];

export const MISSION = 'Make advanced digital technology accessible to businesses of every size through professional website development, intelligent software and practical AI solutions.';
export const VISION = 'Help businesses prepare for a future where artificial intelligence, automation and connected software become essential components of everyday operations.';
export const VALUES: [string, string][] = [
  ['Transparency', 'The price is in writing before work starts. We do not promise rankings or sell backlinks.'],
  ['Customer ownership', 'Your domain is registered in your own name.'],
  ['Affordability', `Websites start at ${PACKAGES[0].setup} to set up. We quote the smallest thing that solves the problem.`],
  ['Practical solutions', 'If a simpler tool will do the job, we say so.'],
  ['Innovation', 'We build software for our own companies, so new ideas get tried on us first.'],
  ['Quality craftsmanship', 'Every link, form and phone size is checked before launch.'],
  ['Reliability', 'The person who took your first call is the person you call later.'],
  ['Continuous improvement', 'Search data and customer questions tell us what to fix next.'],
];

/* [what to check, our answer, page that backs it up] */
export const WHY: [string, string, [string, string]?][] = [
  ['Who you deal with', 'Mike, the owner, by phone or text.'],
  ['Where we are', 'Locally owned in Sacramento, California.'],
  ['Business experience', 'We own a local service company and depend on our own work.', ['See the case study', '/portfolio/rogue-junk-removal/']],
  ['Price', 'In writing, before anything starts.', ['See prices', '/pricing/']],
  ['How it is built', 'Around your services, your customers and your words.'],
  ['Websites and software', 'One company for both, so they are made to work together.'],
  ['AI', 'Connected to your own information, with limits you set.', ['See AI development', '/ai-software-development/']],
  ['Phones', 'Designed for a small screen first, then for a large one.'],
  ['Local SEO', 'Service pages, city pages and Google profiles, including our own.', ['See local SEO', '/services/local-seo/']],
  ['Distance', 'Sacramento first, and all 50 states by phone, video, text and email.'],
  ['After launch', 'Hosting, edits and support for as long as you want us.'],
  ['Extras', 'Only what you need. We leave out anything that will not earn its cost.'],
];

/* [step, what happens, what you have at the end of it] */
export const STEPS: [string, string, string][] = [
  ['Discovery', 'We learn how your business runs, what you want to change and what keeps getting in the way.', 'A plain answer on what you need'],
  ['Strategy', 'We plan the website, software or AI around those goals, then put a price on it.', 'A written plan and price'],
  ['Design', 'You see it early, on your own phone or screen, while changes are still easy.', 'A design you have approved'],
  ['Development', 'We build it to load quickly, stay secure and leave room to grow.', 'A private link that updates as we work'],
  ['Testing', 'We check links, forms, screen sizes, accessibility and speed. Then you try to break it.', 'A version you have used yourself'],
  ['Launch', 'We put it live and move over anything it needs. Nothing goes public until you say so.', 'A live website or a working system'],
  ['Ongoing support', 'Maintenance, updates and improvements, as agreed in your quote.', 'The same phone number to call'],
];

/* Cities listed next to the map. The rest are one tap away on the service areas page. */
export const NEARBY = ['Sacramento', 'North Highlands', 'Roseville', 'Rocklin', 'Folsom', 'Elk Grove', 'Citrus Heights', 'Rancho Cordova', 'Carmichael', 'Fair Oaks', 'Antelope', 'Davis'];

const [a, b, c, d] = PACKAGES;
export const ABOUT_FAQ: [string, string][] = [
  ['Who owns NextWave Web Design?', `${BIZ.OWNER} owns NextWave Web Design. He also owns Rogue Junk Removal, a hauling company in the Sacramento area. When you call or text ${BIZ.PHONE}, you talk to him.`],
  ['Where is NextWave Web Design located?', 'Sacramento, California. We do not run a walk-in office. We work by phone, text, video and email, which is also how we work with clients in other states.'],
  ['What services does NextWave provide?', 'Website design and development, custom software, AI agents and chatbots, business automation, and local SEO with Google Business Profile help.'],
  ['Does NextWave build custom software?', 'Yes. We build desktop and web applications, dashboards, customer portals and connections between systems. NextWave AI Headquarters and BioBridge AI are our own examples.'],
  ['Can NextWave develop custom AI agents?', 'Yes. We start by writing down what the agent may do, what it may not do and which steps need a person to approve. Then we build and test it with sample data before it touches real work.'],
  ['Does NextWave work with small businesses?', 'Yes, that is where we started, and we run one ourselves. Our smallest website package is made for a company that needs one to four good pages.'],
  ['Does NextWave serve businesses outside Sacramento?', 'Yes. Sacramento is home, and we work with businesses in all 50 states.'],
  ['How much does a website cost?', `${PAGES[a.name]} pages start at ${a.setup} to set up plus ${a.price} a month. ${PAGES[b.name]} pages start at ${b.setup} plus ${b.price}, and ${PAGES[c.name]} pages at ${c.setup} plus ${c.price}. Larger custom sites start at ${d.setup}. Software and AI projects are quoted one by one, in writing.`],
  ['Who owns my website and domain?', 'Your domain is registered in your own name, so it is yours. If you may want to move the website itself one day, ask before you sign up and we will put the answer in your quote.'],
  ['Does NextWave provide ongoing support?', 'Yes. Every website plan includes hosting and support, and most include a set number of small edits each month. Support for software is agreed in your quote.'],
  ['Can NextWave automate existing business processes?', 'Often, yes. We look at the steps your team repeats, check what your current software can connect to, and tell you which parts are worth automating and which are not.'],
];

/* Exact sentences from the Google reviews in config.ts. If a review is removed there, its quote disappears here. */
export const ABOUT_QUOTES: [string, string][] = [
  ['Jo Li', 'Their team delivers clean, professional websites while thoughtfully integrating AI tools like chatbots and automation that genuinely streamline day-to-day operations.'],
  ['Gianna M', 'They go beyond just building a website and understand how technology can help businesses save time, generate leads, and grow.'],
  ['Dennis Rodriguez', 'Their approach focuses on more than just appearance.'],
];
