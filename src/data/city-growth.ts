// City-specific planning guidance for the smaller service-area pages.
// These are proposed website strategies, not claims of past projects or local offices.
export type CityGrowth = { heading: string; intro: string; links: [string,string,string][]; plan: string; example: [string,string,string]; faq: [string,string] };
export const CITY_GROWTH: Record<string,CityGrowth> = {
  Antelope: {
    heading: 'Turn Antelope service searches into estimate requests',
    intro: 'For a home-service business covering Antelope and the neighborhoods between North Highlands and Roseville, start by separating urgent repairs from planned replacements. A customer searching for an AC repair today needs availability and a phone number; someone planning a new roof needs materials, examples and a written quote.',
    links: [['HVAC website design','/web-design/hvac/','Show repair, replacement and maintenance options separately.'],['Roofing website design','/web-design/roofers/','Explain inspection, replacement, materials and what affects the estimate.']],
    plan: 'We organize service pages by actual work you do and link each to the areas you really cover. Add representative photos, a simple phone-friendly request form and a clear response policy. Measure submitted estimates rather than relying only on page views.',
    example: ['Rogue Junk Removal case study','/portfolio/rogue-junk-removal/','See how our own hauling business separates service searches and shows customers how to request a quote.'],
    faq: ['Do I need a separate website for Roseville and Antelope?', 'No. One domain with useful service pages and distinct area information is usually more manageable than multiple nearly identical websites.']
  },
  'Fair Oaks': {
    heading: 'Make it easier to discover and visit your Fair Oaks business',
    intro: 'A storefront in or around Fair Oaks Village needs an accurate map, images of its real entrance, hours and an easy way to check what is on today. A contractor working near the river has a different challenge: show how access, drainage or site conditions affect a project without implying every house has the same problem.',
    links: [['Restaurant websites','/web-design/restaurants/','Publish an accessible menu and reliable hours, not just a photo of a menu.'],['Landscaping websites','/web-design/landscapers/','Use genuine project photos and explain the services you actually provide.']],
    plan: 'For an existing shop website, keep working booking links and popular page addresses while updating phone layouts. For a service business, pair a local service page with an estimate request that asks only for enough detail to start a conversation.',
    example: ['Explore restaurant and contractor concepts','/portfolio/','Compare interactive restaurant demonstrations and production business examples; demo companies are labeled as concepts.'],
    faq: ['Can I update upcoming events without rebuilding my site?', 'Yes. Discuss a manageable events section or regular site updates with us; you keep control of dates, details and announcements.']
  },
  Orangevale: {
    heading: 'Website planning for Orangevale property and recreation services',
    intro: 'For property maintenance, hauling and landscaping around Orangevale, a customer may need to describe the length of a fence, access for a trailer or the type of material being removed. A specialized quote flow can ask these practical questions before a callback instead of sending every visitor through a generic form.',
    links: [['Junk removal websites','/web-design/junk-removal/','Make photo quotes, job categories and accepted materials clear.'],['Concrete contractor websites','/web-design/concrete/','Display project examples and site-access information for driveway and patio work.']],
    plan: 'A separate page for each actual service makes more sense than generating a page for every possible city and service combination. Give Orangevale customers relevant information, link to nearby areas you cover, and keep estimates easy to find on smaller screens.',
    example: ['Rogue Junk Removal','/portfolio/rogue-junk-removal/','Review our own business site for examples of job-specific pages and contact paths.'],
    faq: ['Can my quote form accept job details before I call?', 'Yes. We can plan a form around the details needed for your service and discuss secure photo uploads or a text-photo option.']
  },
  Davis: {
    heading: 'Plan a Davis website around bookings and the academic calendar',
    intro: 'Businesses serving students, faculty and households can use separate pages for repeat services and seasonal needs. A move-out cleaning page should explain timing, access and how to request a quote; a restaurant or cafe page should prioritize menu accessibility, directions and current hours.',
    links: [['Cleaning company websites','/web-design/cleaning-companies/','Make recurring cleaning and move-out requests distinct.'],['Coffee shop websites','/web-design/coffee-shops/','Display current menus, opening hours and pickup options.']],
    plan: 'Before the academic-year rush, review the most important mobile pages, booking links and service coverage. If you already have a domain, preserve its useful URLs through a redesign. Build a calendar for content updates instead of replacing the site each season.',
    example: ['Diamond Hands Cleaning preview','/portfolio/diamond-hands-cleaning/','See a genuine business preview with separate cleaning services; final project photos are still pending.'],
    faq: ['Can I change availability during busy move-out weeks?', 'Yes. We can plan a straightforward availability notice and link to your booking system; confirm actual dates before publishing them.']
  },
  Lincoln: {
    heading: 'Build a Lincoln website that helps homeowners compare services',
    intro: 'Home-service businesses working in Lincoln can make project decisions easier by separating maintenance, replacement and improvements. Show the stages of an estimate and what a homeowner needs to have ready, rather than promising a price before seeing the scope.',
    links: [['Painting contractor websites','/web-design/painters/','Use real finish examples, preparation details and interior versus exterior service pages.'],['Flooring websites','/web-design/flooring/','Help customers compare materials, rooms and installation requirements.']],
    plan: 'We recommend a straightforward portfolio with only genuine job photos, a clear service-area list and an estimate button beside the work examples. If an existing website has useful content or search visibility, map its old pages before launching replacements.',
    example: ['Flooring and home-service portfolio','/portfolio/','Explore the interactive Ostermere flooring concept and real service business projects.'],
    faq: ['Can I start with a smaller website and expand it later?', 'Yes. The Starter package is designed for small sites; build additional service pages when there is a genuine need and enough useful content.']
  },
  'El Dorado Hills': {
    heading: 'Present high-consideration projects in El Dorado Hills',
    intro: 'For renovation, design and professional service businesses, the website has to communicate the scope and quality of the work before an estimate. A project gallery with actual materials, client-approved photos and a short explanation of the decision process is more informative than a slideshow with no context.',
    links: [['General contractor websites','/web-design/general-contractors/','Separate remodels, additions and other actual project types.'],['Real estate websites','/web-design/real-estate-agents/','Show relevant area guides and a clear way to request a consultation.']],
    plan: 'Offer enough information to qualify a project: the typical process, what affects pricing, service coverage and what happens after the first call. For a larger firm, discuss CRM or scheduling integration before selecting a package.',
    example: ['Interactive website portfolio','/portfolio/','The Aurelle Estates concept demonstrates premium visual presentation; it is not a real brokerage.'],
    faq: ['Do I need a 3D website?', 'Not necessarily. Choose interactive features when they explain your work or choices better than photographs, and keep a simple mobile alternative.']
  },
  'Granite Bay': {
    heading: 'Help Granite Bay prospects evaluate specialized services',
    intro: 'For businesses quoting custom work in Granite Bay, avoid hiding the details that help clients decide: materials, project scope, preparation, access requirements and next steps. A thoughtful gallery with real captions can answer questions before a visit.',
    links: [['Landscaping website design','/web-design/landscapers/','Show maintenance versus landscape installations and the work your crew actually performs.'],['General contractor website design','/web-design/general-contractors/','Present verified work and describe your consultation and estimate process.']],
    plan: 'Use a portfolio, service detail pages and a focused consultation form. If you serve neighboring communities as well, keep one primary business identity and link useful local coverage information instead of creating fake office addresses.',
    example: ['Home-service website examples','/portfolio/','Compare illustrative renovation and home-service concepts before choosing a layout.'],
    faq: ['Can I publish photos from past clients?', 'Use photos you own or have permission to share, and omit identifying details when the client expects privacy. We can work with approved images.']
  },
  'Rio Linda': {
    heading: 'Make rural and large-lot services easy to request in Rio Linda',
    intro: 'Not every job fits a standard duration or package. A contractor working around larger lots may need to know access width, approximate acreage, material type or the distance from a paved road. Make the quote request explain which details matter without asking customers to diagnose the job themselves.',
    links: [['Junk hauling websites','/web-design/junk-removal/','Explain load size, access and material categories.'],['Landscaping websites','/web-design/landscapers/','Present site preparation and maintenance options with genuine work examples.']],
    plan: 'We recommend a light, fast site that works on mobile connections, with a visible phone number and a clear list of real services. Include service limits and explain how a site visit or photo estimate works. Avoid claiming coverage or jobs that cannot be confirmed.',
    example: ['Rogue Junk Removal case study','/portfolio/rogue-junk-removal/','See an existing service website with practical quote options and separate categories of work.'],
    faq: ['Can my customers send photos instead of writing a long description?', 'We can add a text-photo option or discuss upload requirements, keeping the primary request simple.']
  },
  Loomis: {
    heading: 'A practical website for independent Loomis businesses',
    intro: 'A local maker, farm shop or property-service company can start with a compact site that explains exactly what is available, when customers can reach you and where you work. Avoid a complicated online store unless online orders are something your team can actually fulfill.',
    links: [['Bakery websites','/web-design/bakeries/','Show current products, special-order timelines and pickup details.'],['Landscaping websites','/web-design/landscapers/','Explain equipment access, site requirements and actual services.']],
    plan: 'Start with a small group of clear pages, your own photographs and accurate business details. Make hours and contact options easy to update. Review what search terms are bringing customers before deciding which additional pages to build.',
    example: ['See our website examples','/portfolio/','Compare small-business concepts and real projects to decide what would be useful for your shop or crew.'],
    faq: ['Can the website work without an online checkout?', 'Yes. For many small businesses, a clear product or service list with a phone, inquiry or pickup option is enough.']
  },
  Placerville: {
    heading: 'Plan Placerville website content for seasonal visits',
    intro: 'A visitor planning a stop around Placerville needs current hours, location and what is open. Residents buying a service need a clear description of coverage and response. Keep tourist, event and everyday service information separate so no one has to read outdated announcements to find the basics.',
    links: [['Restaurant websites','/web-design/restaurants/','Show seasonal menus, group inquiries and accurate hours.'],['Hotel websites','/web-design/hotels/','Make room details, availability links and arrival information easy to find.']],
    plan: 'Review event pages before the season begins and archive past events without deleting popular permanent pages. For service companies, describe actual coverage and access conditions. Use photos from your own business rather than unrelated stock imagery when showing a real place.',
    example: ['Hospitality and restaurant demonstrations','/portfolio/','Hotel Averline and restaurant concepts show layout options; the demonstration businesses are fictional.'],
    faq: ['Can we show changes to seasonal availability?', 'Yes. We can plan an updateable notice or link to your booking system so visitors see current information.']
  },
  Galt: {
    heading: 'Make a Galt business website easy to find and use',
    intro: 'An independent shop or contractor in Galt may serve customers in town and nearby communities. Explain what your company does in its own words, with specific service categories rather than a long catch-all list. For a mobile service, explain how scheduling and travel coverage work.',
    links: [['Auto repair websites','/web-design/auto-repair/','List repair categories, hours and how to arrange a drop-off.'],['Cleaning company websites','/web-design/cleaning-companies/','Separate residential and business requests with useful service explanations.']],
    plan: 'Use one primary business profile and one site with accurate phone, service coverage and hours. Make referrals easy to verify with real photos and testimonials you have permission to share. If you already have a site, preserve the useful URLs when changing the design.',
    example: ['Real service business examples','/portfolio/','See how Rogue Junk Removal and Diamond Hands Cleaning organize leads by service type.'],
    faq: ['Will you replace my existing Google Business Profile?', 'No. Keep the verified profile and its history; we can help make the website and profile information consistent.']
  },
  Woodland: {
    heading: 'Websites for Woodland shops, suppliers and service crews',
    intro: 'A supplier serving agricultural or logistics customers needs a different site from a Main Street shop. Buyers want capabilities, products, availability and a direct commercial inquiry; retail visitors need hours, directions and the current offer. Give each group an obvious route from the home page.',
    links: [['Ecommerce website design','/web-design/ecommerce/','Separate product categories and clarify pickup and order options.'],['Auto repair website design','/web-design/auto-repair/','Include fleet or commercial repair only if it is part of your service.']],
    plan: 'If your staff work across languages, plan accurate translated service and contact information rather than automatic word substitutions. Commercial requests can include a company name and project scope, while retail questions can stay shorter. Discuss integrations if quotes are handled in an existing back-office system.',
    example: ['Custom software examples','/software-development/','Explore company-built applications and prototypes when a standard website is not enough for your workflow.'],
    faq: ['Can my website support business-to-business quote requests?', 'Yes. We can design a separate inquiry path for commercial buyers and discuss connecting your existing workflow.']
  },
};
