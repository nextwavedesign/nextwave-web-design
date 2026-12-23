import { BIZ, SERVICES, CITIES, FAQS, PACKAGES, TRADES } from '../config';

export const GET = () => {
  const lines = [
    `# ${BIZ.NAME}`,
    '',
    `> ${BIZ.NAME} is a locally owned Sacramento, CA web design and local SEO company. We build websites, set up Google Business Profiles and add chat helpers and Google review replies for contractors, health care, dental and chiropractic offices, senior living, restaurants, bars, online stores, coffee shops, ice cream shops, hotels and other local businesses in Sacramento and nearby cities, and works with businesses in all 50 states by phone, text and email.`,
    '',
    '## Contact',
    `- Phone and text: ${BIZ.PHONE}`,
    `- Website: ${BIZ.URL}`,
    '',
    '## Services',
    ...SERVICES.map((s) => `- ${s.n}: ${s.s}`),
    '',
    '## Packages',
    ...PACKAGES.map((p) => p.price ? `- ${p.name}: ${p.setup ? `starting at ${p.setup} setup, then ` : ''}${p.price}/month. ${p.blurb}` : `- ${p.name}: custom quote, starting at ${p.setup}, plus an ongoing retainer. ${p.blurb}`),
    '',
    '## Who we build for',
    ...TRADES.map((t) => `- [${t.n}](${BIZ.URL}/web-design/${t.id}/)`),
    '',
    '## Service areas',
    `- [Nationwide, all 50 states](${BIZ.URL}/service-areas/nationwide/)`,
    ...CITIES.map((c) => `- ${c}, CA`),
    '',
    '## Common questions',
    ...FAQS.slice(0, 8).map(([q, a]) => `- ${q} ${a}`),
    '',
    `- [Pricing](${BIZ.URL}/pricing/)`,
    `- [Get a free estimate](${BIZ.URL}/get-free-estimate/)`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
