import { BIZ, SERVICES, CITIES, FAQS, PACKAGES, TRADES, firstYear } from '../config';
import { getPosts, url } from '../data/posts';

export const GET = async () => {
  const posts = await getPosts();
  const lines = [
    `# ${BIZ.NAME}`,
    '',
    `> ${BIZ.NAME} is a locally owned Sacramento, CA web design and local SEO company. We build websites, set up Google Business Profiles and add chat helpers and Google review replies for contractors, health care, dental and chiropractic offices, senior living, restaurants, bars, online stores, coffee shops, ice cream shops, hotels and other local businesses in Sacramento and nearby cities, and we work with businesses in all 50 states by phone, text and email.`,
    '',
    '## Contact',
    `- Phone and text: ${BIZ.PHONE}`,
    `- Email: ${BIZ.EMAIL}`,
    `- Website: ${BIZ.URL}`,
    `- You talk to: ${BIZ.OWNER}`,
    `- Hours: ${BIZ.HOURS_SHORT}`,
    '',
    '## Services',
    ...SERVICES.map((s) => `- ${s.n}: ${s.s}`),
    '',
    '## Packages',
    ...PACKAGES.map((p) => p.price ? `- ${p.name}: ${p.setup ? `starting at ${p.setup} setup, then ` : ''}${p.price}/month (${firstYear(p)} in the first year). ${p.blurb}` : `- ${p.name}: custom quote, starting at ${p.setup}, plus an ongoing retainer. ${p.blurb}`),
    '',
    '## Who we build for',
    ...TRADES.map((t) => `- [${t.n}](${BIZ.URL}/web-design/${t.id}/)`),
    '',
    '## Service areas',
    `- [Nationwide, all 50 states](${BIZ.URL}/service-areas/nationwide/)`,
    ...CITIES.map((c) => `- ${c}, CA`),
    '',
    '## Common questions',
    ...FAQS.map(([q, a]) => `- ${q} ${a}`),
    '',
    `- [Pricing](${BIZ.URL}/pricing/)`,
    `- [What a small business website costs in Sacramento](${BIZ.URL}/website-cost-sacramento/)`,
    `- [Try our AI chatbot](${BIZ.URL}/ai-chatbot/)`,
    `- [Custom software development, with working products](${BIZ.URL}/software-development/)`,
    `- [NextWave AI Headquarters, AI workforce management software](${BIZ.URL}/software-development/ai-headquarters/)`,
    `- [Biotechnology software development](${BIZ.URL}/biotechnology-software-development/)`,
    `- [Scientific software development](${BIZ.URL}/scientific-software-development/)`,
    `- [Laboratory software development and workflow automation](${BIZ.URL}/laboratory-software-development/)`,
    `- [Pharmaceutical software development](${BIZ.URL}/pharmaceutical-software-development/)`,
    `- [AI software development](${BIZ.URL}/ai-software-development/)`,
    `- [Get a free estimate](${BIZ.URL}/get-free-estimate/)`,
    ...(posts.length ? ['', '## Articles', ...posts.map((p) => `- [${p.data.title}](${BIZ.URL}${url(p)}): ${p.data.description}`)] : []),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
