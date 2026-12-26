/* Case studies at /portfolio/<id>/. Only put facts here that can be checked on the live site.
   When you have real numbers (calls, form requests, Search Console clicks), add them to `results` with the dates. */
export interface Case { id: string; n: string; img: string; url: string; who: string; short: string; desc: string; intro: string; facts: [string, string][]; goal: string; did: [string, string][]; results?: string[]; next: string; links: [string, string][] }
export const CASES: Case[] = [
  { id: 'rogue-junk-removal', n: 'Rogue Junk Removal', img: 'rogue', url: 'https://roguejunkremoval.com', who: 'Our own company',
    short: 'A junk removal website with 17 service pages, 26 area pages and a text-us-a-photo quote.',
    desc: 'How we organized the website for Rogue Junk Removal in Sacramento: 17 service pages, 26 area pages, photo quotes by text and before-and-after photos.',
    intro: 'Rogue Junk Removal is our own hauling company in the Sacramento area. We built its website and we depend on it, so we see how these choices work as owners, too.',
    facts: [['Business', 'Junk removal, hauling and light demolition'], ['Area', 'Sacramento and Placer counties'], ['Service pages', '17'], ['Area pages', '26']],
    goal: 'Junk removal customers are usually in a hurry and rarely search for "junk removal" alone. They search for a couch, a hot tub or a garage cleanout in their own town. The site had to match those searches and make getting a price easy without a visit.',
    did: [['One page for each kind of job', 'Furniture, appliances, hot tubs, estate cleanouts, construction debris, yard waste, concrete, dumpster rental and more each have a page, so visitors land on the job they need done.'], ['Quotes by photo', 'A button opens a text message so the customer can send a picture of the pile. It is quicker than describing it on the phone.'], ['Proof near the top', 'Before-and-after photos of Sacramento-area jobs and Google reviews sit close to the estimate button.'], ['Honest price talk', 'The site explains what changes the price, how much there is, what it is and how easy it is to reach, instead of showing a teaser rate.']],
    next: 'We are not sharing call or ranking numbers here until we have a full, dated set to show. Ask us and we will walk you through the live site.',
    links: [['Junk removal website design', '/web-design/junk-removal/'], ['Local SEO and Google Business Profile', '/services/local-seo/']] },
  { id: 'diamond-hands-cleaning', n: 'Diamond Hands Cleaning', img: 'diamond', url: 'https://diamond-hands-cleaning.roguejunk916.workers.dev', who: 'Sacramento area cleaning company',
    short: 'A house and office cleaning website that sorts six services and answers the trust questions first.',
    desc: 'How we organized a cleaning company website for the Sacramento area: six service pages, clear answers about supplies and access, and easy estimate requests.',
    intro: 'Diamond Hands Cleaning serves homes and businesses around Sacramento. The website had to speak to both without making either one dig for answers.',
    facts: [['Business', 'House and office cleaning'], ['Area', 'Sacramento, Roseville, Elk Grove, Folsom and nearby'], ['Service pages', '6'], ['Status', 'Preview site, final photos to come']],
    goal: 'People hiring a cleaner are letting a stranger in. Before they ask about price, they wonder whether they must be home, who brings the supplies and what happens if they are not happy. A homeowner and an office manager also want different services.',
    did: [['Six clear services', 'House cleaning, deep cleaning, move-in and move-out, office and commercial, post-construction and recurring service each have a page.'], ['Trust questions answered', 'The home page covers supplies, being home during a visit, and what to do if something was missed.'], ['Three ways to reach out', 'Call, text or send a request online, all from the same place on every page.'], ['Room to grow', 'A gallery and reviews page are ready for real job photos and customer comments.']],
    next: 'The preview is live and still uses placeholder photos. Real job photos are the next improvement.',
    links: [['Cleaning company website design', '/web-design/cleaning-companies/'], ['Small business website design', '/services/website-design/']] },
];
