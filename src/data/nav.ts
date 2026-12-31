/* Header menus and footer columns. Every link here goes to a page that exists.
   A menu is [label, main address, columns]; a column is [heading, links]. */
type L = [string, string];
export type Menu = { label: string; href: string; id?: string; cols?: [string, L[]][]; also?: string[] };
export const MENUS: Menu[] = [
  { label: 'Web Design', href: '/services/website-design/', id: 'web', also: ['/web-design', '/services/website-design', '/services/interactive-3d-website-design'], cols: [
    ['Website design', [['Small business websites', '/services/website-design/'], ['Interactive 3D websites', '/services/interactive-3d-website-design/'], ['Online stores', '/web-design/ecommerce/'], ['What a website costs', '/website-cost-sacramento/'], ['All services', '/services/']]],
    ['By industry', [['Contractors', '/web-design/general-contractors/'], ['Dentists', '/web-design/dentists/'], ['Restaurants', '/web-design/restaurants/'], ['Law firms', '/web-design/law-firms/'], ['Real estate', '/web-design/real-estate-agents/'], ['Every industry', '/web-design/']]],
  ] },
  { label: 'Software', href: '/software-development/', id: 'software', also: ['/software-development', '/biotechnology-software-development', '/scientific-software-development', '/laboratory-software-development', '/pharmaceutical-software-development'], cols: [
    ['Software development', [['Custom software development', '/software-development/'], ['NextWave AI Headquarters', '/software-development/ai-headquarters/'], ['BioBridge AI research software demo', '/software-development/biobridge-ai/'], ['NextWave Legal Intelligence', '/software-development/legal-intelligence/']]],
    ['By field', [['Biotechnology', '/biotechnology-software-development/'], ['Laboratory', '/laboratory-software-development/'], ['Pharmaceutical', '/pharmaceutical-software-development/'], ['Scientific', '/scientific-software-development/']]],
  ] },
  { label: 'AI Solutions', href: '/ai-software-development/', id: 'ai', also: ['/ai-software-development', '/ai-chatbot', '/services/ai-business-automation'], cols: [
    ['AI and automation', [['AI software and agents', '/ai-software-development/'], ['AI workforce management', '/software-development/ai-headquarters/'], ['AI chatbot and review replies', '/services/ai-business-automation/'], ['Try our AI chatbot', '/ai-chatbot/']]],
  ] },
  { label: 'SEO', href: '/services/local-seo/', id: 'seo', also: ['/services/local-seo', '/service-areas'], cols: [
    ['SEO and marketing', [['Local SEO and Google Business Profile', '/services/local-seo/'], ['Sacramento area cities', '/service-areas/'], ['Nationwide', '/service-areas/nationwide/']]],
  ] },
  { label: 'Portfolio', href: '/portfolio/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'About', href: '/about-us/', id: 'about', also: ['/about-us', '/faqs', '/reviews'], cols: [
    ['About NextWave', [['About us', '/about-us/'], ['Reviews', '/reviews/'], ['FAQs', '/faqs/']]],
  ] },
  { label: 'Contact', href: '/contact-us/' },
];
export const FOOTER: [string, L[]][] = [
  ['Web design', [['Small business website design', '/services/website-design/'], ['Interactive 3D websites', '/services/interactive-3d-website-design/'], ['Online stores', '/web-design/ecommerce/'], ['Web design by industry', '/web-design/'], ['Website cost guide', '/website-cost-sacramento/'], ['Pricing', '/pricing/'], ['Portfolio', '/portfolio/']]],
  ['Software and AI', [['Custom software development', '/software-development/'], ['AI software development', '/ai-software-development/'], ['AI workforce management software', '/software-development/ai-headquarters/'], ['Legal operations software', '/software-development/legal-intelligence/'], ['AI chatbot and review replies', '/services/ai-business-automation/'], ['Biotechnology software development', '/biotechnology-software-development/'], ['Scientific software development', '/scientific-software-development/'], ['Laboratory software development', '/laboratory-software-development/'], ['Pharmaceutical software development', '/pharmaceutical-software-development/']]],
  ['SEO and areas', [['Local SEO and Google Business Profile', '/services/local-seo/'], ['Sacramento web design', '/'], ['Sacramento neighborhoods', '/service-areas/sacramento/'], ['Roseville', '/service-areas/roseville/'], ['Elk Grove', '/service-areas/elk-grove/'], ['Folsom', '/service-areas/folsom/'], ['All service areas', '/service-areas/'], ['Nationwide', '/service-areas/nationwide/']]],
  ['Company', [['Home', '/'], ['About us', '/about-us/'], ['All services', '/services/'], ['Reviews', '/reviews/'], ['FAQs', '/faqs/'], ['Contact us', '/contact-us/'], ['Free estimate', '/get-free-estimate/'], ['Privacy policy', '/privacy/']]],
];
