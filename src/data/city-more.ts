/* Longer copy for the cities we focus on. A city listed here gets the full page layout; the others keep the short one.
   Rules: only facts that can be checked, nothing copied from another city, no claim of an office we do not have,
   and no claim of customers in a city unless it is true.
   trades = [industry, page, why it matters in this city]; work = [project id from portfolio.ts, why it is worth a look]. */
export interface CityMore {
  title: string; desc: string; sub: string;
  trades: [string, string, string][];
  work: [string, string][];
  soft: { h: string; p: string; links: [string, string][] };
  local: [string, string][];
  qa: [string, string][];
}
export const CITY_MORE: Record<string, CityMore> = {
  'Sacramento': {
    title: 'Small Business Websites for Sacramento Neighborhoods',
    desc: 'Websites, software and local SEO for shops, offices and contractors in Midtown, Land Park, Oak Park, Natomas and other Sacramento neighborhoods.',
    sub: 'Websites, software and local SEO for businesses that serve one part of town, or all of it.',
    trades: [
      ['Restaurants and bars', '/web-design/restaurants/', 'Midtown and downtown diners pick from a phone. The menu, hours and parking have to load first.'],
      ['Law firms', '/web-design/law-firms/', 'Close to the state and county courts, clients compare several firms. Clear practice areas help them choose.'],
      ['Contractors', '/web-design/general-contractors/', 'Land Park, Curtis Park and East Sacramento are full of older houses. Show that you know them.'],
      ['Health care practices', '/web-design/healthcare/', 'Patients have large hospital systems to choose from. A small practice wins on access and a real name.'],
    ],
    work: [['rogue', 'Our own Sacramento company, with a page for each service and area.'], ['smash', 'A restaurant demo with a full menu, cart and location pages.'], ['blackstone', 'A law firm demo with practice areas and a consultation form.']],
    soft: { h: 'For organizations that work with the public sector', p: 'Being in the capital means a lot of forms, records and approvals. We build internal applications that keep the history of who changed what, and public pages that are easy to use. Our made-up City of Willowmere site shows forms, agendas and Spanish pages working together.', links: [['Custom software development', '/software-development/'], ['Open the city government demo', '/samples/willowmere/']] },
    local: [['Say which part of town', 'Pocket and North Natomas are at opposite ends of the city. Name the areas you cover well.'], ['Separate jobs, separate pages', 'Busy citywide searches are hard to win at first. A page about one service is a more realistic start.'], ['One set of business details', 'The same name, phone number and hours on your website and your Google profile.']],
    qa: [['Do you meet clients in person?', 'We are based in Sacramento, so ask. Most projects run well by phone, text and email, and you review the site on your own phone as we build it.'], ['Can you build a page for each neighborhood?', 'Only where you have something real to say, such as jobs you have done there. A stack of pages with the neighborhood name swapped can hurt you.']],
  },
  'North Highlands': {
    title: 'North Highlands Web Design and McClellan Park Websites',
    desc: 'Web design for North Highlands trades and McClellan Park companies. Business-to-business pages, local SEO and quote forms. Call (916) 822-6075.',
    sub: 'Websites for the companies at McClellan Park and the trades that serve the neighborhoods around it.',
    trades: [
      ['Plumbers', '/web-design/plumbers/', 'Houses from the 1950s and 1960s mean old pipes. A repipe page answers a question people already have.'],
      ['Electricians', '/web-design/electricians/', 'Small original panels and new EV chargers do not mix. Explain the upgrade.'],
      ['Auto repair', '/web-design/auto-repair/', 'Independent shops can post what they fix, their hours and how to drop off a car.'],
      ['Junk removal and hauling', '/web-design/junk-removal/', 'Garage cleanouts and shop cleanouts are different jobs, with different customers.'],
    ],
    work: [['tarnwick', 'An HVAC demo with a savings calculator and a booking form.'], ['rogue', 'Our hauling company. Customers text a photo and get a quote.'], ['leads', 'Our own online product, with a sample table and customer sign-in.']],
    soft: { h: 'Software for companies at McClellan Park', p: 'Aviation, logistics and light industrial companies often track parts, jobs and inspections in separate files. One application can hold the records, show what is late and send the right document to the customer.', links: [['Business applications', '/software-development/'], ['AI and automation', '/ai-software-development/']] },
    local: [['Two audiences, two paths', 'A facility manager and a homeowner should not read the same page. We split them in the menu.'], ['McClellan by name', 'Buyers inside the park search for vendors who can get there quickly. Say that you serve it, if you do.'], ['Use the name people type', 'North Highlands is its own community in the county, not part of the city of Sacramento.']],
    qa: [['We sell to other businesses. Does local SEO still help?', 'Yes, in a smaller way. Fewer people search, but the ones who do are often ready to ask for a quote. A clear capabilities page matters more than traffic.'], ['Which licenses should I show on the site?', 'Your state contractor license number, if you hold one. North Highlands is in unincorporated Sacramento County, so your business license comes from the county and not from a city.']],
  },
  'Roseville': {
    title: 'Roseville Web Design, SEO and Custom Software',
    desc: 'Roseville web design, local SEO and custom software for medical offices, retail and home services in Placer County. Free estimate. Call (916) 822-6075.',
    sub: 'Websites, local SEO and custom software for medical offices, shops and home services in Roseville.',
    trades: [
      ['Dental practices', '/web-design/dentists/', 'Patients here have plenty of offices to pick from. Insurance, new-patient steps and a real team photo set you apart.'],
      ['Medical practices', '/web-design/healthcare/', 'Sutter and Kaiser both have hospitals here. Independent providers need to be easy to find and easy to book.'],
      ['HVAC companies', '/web-design/hvac/', 'Roseville Electric is the city’s own utility and has its own programs. A page about them is useful to local homeowners.'],
      ['Shops and online stores', '/web-design/ecommerce/', 'Shoppers already drive in for the Galleria and the Fountains. Give them a reason to stop at yours.'],
    ],
    work: [['arcelle', 'A dental demo with 15 treatment guides and an appointment form.'], ['kinarc', 'A physical therapy demo with a 3D body map.'], ['ondelle', 'A store demo with color swatches and a working bag.']],
    soft: { h: 'Software for growing Roseville companies', p: 'When a company adds a second location or a tenth employee, the shared spreadsheet starts to break. We build scheduling, job tracking and reporting tools with sign-ins for each person, and connect them to what you already use.', links: [['Custom software development', '/software-development/'], ['See NextWave AI Headquarters', '/software-development/ai-headquarters/']] },
    local: [['Roseville first', 'Your main page should say Roseville. Rocklin, Lincoln and Granite Bay can follow once you have work to show there.'], ['Permits and utility rules', 'The city runs its own building department and electric utility. Trades that explain the process save their customers a phone call.'], ['Match your Google profile', 'If you have a storefront, the suite number, hours and parking should be the same in both places.']],
    qa: [['Do you have an office in Roseville?', 'No. We are based in Sacramento and work with Roseville businesses by phone, text and email.'], ['Can you connect our patient or booking system?', 'Yes, if it gives you a link or an embed. We send patients to that system for anything medical and keep website forms to basic contact details.']],
  },
  'Rocklin': {
    title: 'Web Design in Rocklin, CA for Family Businesses',
    desc: 'Rocklin web design and local SEO for classes, clinics, contractors and restaurants. Schedules, sign-ups and quote forms that parents can use from a phone.',
    sub: 'Websites for the classes, clinics, contractors and restaurants that Rocklin families use every week.',
    trades: [
      ['Gyms, studios and classes', '/web-design/gyms/', 'Ages, times and a trial class, all on one screen. That is what a parent wants at 9 pm.'],
      ['Dental and orthodontic offices', '/web-design/dentists/', 'After-school appointments and payment plans deserve their own spot.'],
      ['Landscapers and pool contractors', '/web-design/landscapers/', 'There is granite under a lot of yards here. Explain what that does to a dig.'],
      ['Restaurants and food trucks', '/web-design/food-trucks/', 'Concert nights at Quarry Park bring a crowd. Post where you will be and when.'],
    ],
    work: [['smash', 'A restaurant demo with ordering and a page for each location.'], ['solvane', 'An optometry demo with virtual try-on and children’s eye care.'], ['crownhold', 'A tree service demo that prices a job to scale.']],
    soft: { h: 'Fewer phone calls about the schedule', p: 'Studios, tutors and clinics answer the same five questions all day. A chatbot trained on your own schedule and policies can answer them, take a name and number, and leave the unusual ones to you.', links: [['Try our AI chatbot', '/ai-chatbot/'], ['Chatbot and review replies', '/services/ai-business-automation/']] },
    local: [['Plan around the school year', 'Sign-ups rise in late summer and January. Get those pages updated a month before.'], ['Mention the Quarry District', 'If you are downtown, say so, with where to park on an event night.'], ['Sierra College traffic', 'Students search for quick food, repairs and part-time work. A jobs page can do double duty.']],
    qa: [['Can the website list our class schedule?', 'Yes. We can link to your class software, or put a simple timetable on the page that we update for you.'], ['Do you work with new businesses that have no website yet?', 'Yes. A 1 to 4 page Starter site is made for that. You can add pages as you grow.']],
  },
  'Elk Grove': {
    title: 'Elk Grove Web Design for Small Business',
    desc: 'Elk Grove web design and local SEO for family services, health offices, restaurants and home services, in more than one language. Call (916) 822-6075.',
    sub: 'Websites and local SEO for the family services, health offices and restaurants of Elk Grove.',
    trades: [
      ['Health care and dental offices', '/web-design/healthcare/', 'New families look for a doctor and a dentist soon after the move. Show who is taking patients.'],
      ['Restaurants', '/web-design/restaurants/', 'From Old Town to Laguna, people decide on dinner in the car. The menu cannot be a slow PDF.'],
      ['Home care and senior services', '/web-design/home-care/', 'Many households care for a parent. Explain what you do in plain words, in the languages your staff speaks.'],
      ['Painters and home services', '/web-design/painters/', 'Whole neighborhoods were built at the same time, so exteriors age together.'],
    ],
    work: [['boba', 'A drink shop demo with a build-your-own cup and a cart.'], ['diamond', 'A cleaning company site that covers Elk Grove among its areas.'], ['willowmere', 'A demo that switches between English and Spanish.']],
    soft: { h: 'Take orders and bookings without retyping them', p: 'If staff copy requests from texts, email and paper into one more system, that is work a small application can do. We build order boards, booking tools and customer records that fit how your shop runs.', links: [['Custom software development', '/software-development/'], ['Business automation', '/services/ai-business-automation/']] },
    local: [['Be specific', 'Laguna, Old Town and the neighborhoods to the south are different trips. List where you go.'], ['More than one language', 'The local school district reports more than 80 languages and dialects. One extra page can reach a lot of families.'], ['Do not hide behind Sacramento', 'Elk Grove residents search for Elk Grove. Your title and main heading should say it.']],
    qa: [['We are in Old Town and streetwork affects parking. Can the site help?', 'Yes. We can put a short notice at the top with where to park, and take it down when the work is finished.'], ['How much does an Elk Grove business website cost?', 'The same as anywhere else. A 1 to 4 page site starts at $500 to set up plus $89 a month, and you get the price in writing first.']],
  },
  'Citrus Heights': {
    title: 'Citrus Heights Web Design and SEO for Local Shops',
    desc: 'Citrus Heights web design and local SEO for independent shops, auto services and home repair along Sunrise, Greenback and Auburn Boulevard.',
    sub: 'Websites and local SEO for independent shops, auto services and home repair in Citrus Heights.',
    trades: [
      ['Auto repair and detailing', '/web-design/auto-repair/', 'Drivers compare a few shops on the same road. Prices, hours and reviews decide it.'],
      ['Hair salons and barbers', '/web-design/hair-salons/', 'Show your stylists, your work and an easy way to book.'],
      ['HVAC and roofing', '/web-design/roofers/', 'Many houses here date from the 1960s to the 1980s. Replacement pages earn their keep.'],
      ['Restaurants', '/web-design/restaurants/', 'You are competing with a drive-through. Make ordering from you just as quick.'],
    ],
    work: [['ostermere', 'A flooring demo where visitors try floors in eight rooms.'], ['tarnwick', 'A heating and cooling demo with an animated house cutaway.'], ['smash', 'A burger restaurant demo with online ordering.']],
    soft: { h: 'Answer customers while you are with a customer', p: 'A two-person shop cannot always pick up. A chatbot can give your hours, your prices and your policy, then take a name and number. It can also draft replies to your Google reviews.', links: [['Try our AI chatbot', '/ai-chatbot/'], ['Chatbot and review replies', '/services/ai-business-automation/']] },
    local: [['Auburn Boulevard has reopened', 'The city finished its long rebuild of the corridor in August 2026. If customers learned to avoid it, tell them the road is clear.'], ['Moved out of the mall?', 'Shops have been leaving Sunrise Mall. If yours was one of them, fix the address on your website, your Google profile and every directory.'], ['Name the cross street', 'On long roads like Sunrise and Greenback, a landmark is more helpful than a street number.']],
    qa: [['We moved. How do we keep our Google reviews?', 'Edit the address on your existing Google Business Profile. Do not start a new one. Then change the address on your website so the two agree.'], ['Is SEO worth it for one location?', 'Often, yes. You only need to be found by people a few miles away, and a complete profile plus a clear website covers most of that.']],
  },
  'Folsom': {
    title: 'Folsom Web Design, Redesign and Custom Software',
    desc: 'Folsom web design, redesigns and custom software for tech offices, clinics, shops and builders near Sutter Street and Folsom Ranch. Call (916) 822-6075.',
    sub: 'Websites, redesigns and custom software for a city that notices good design.',
    trades: [
      ['Landscapers and builders', '/web-design/landscapers/', 'New houses south of Highway 50 come with bare backyards. Show finished ones.'],
      ['Med spas and wellness', '/web-design/med-spas/', 'Clients expect the website to feel as considered as the treatment room.'],
      ['Real estate agents', '/web-design/real-estate-agents/', 'Buyers compare Folsom Ranch with older neighborhoods. A guide to both is worth reading.'],
      ['Shops and restaurants', '/web-design/restaurants/', 'Historic district visitors want parking, hours and what is on this weekend.'],
    ],
    work: [['aurelle', 'A real estate demo with a drone fly-through of a house.'], ['caldrey', 'A fine watch store demo that plays like a film.'], ['nexobio', 'A biotech demo with a lab chip you can take apart.']],
    soft: { h: 'Custom software, close to home', p: 'Folsom has a large technology workforce, so buyers here ask sharper questions. We show working software instead of slides: BioBridge AI runs in your browser, and AI Headquarters is a Windows app we demonstrate by appointment.', links: [['Run the BioBridge AI demo', '/demos/biobridge/'], ['Custom software development', '/software-development/']] },
    local: [['A redesign should keep what works', 'Before we change anything, we check which pages people already land on and keep those addresses.'], ['Two sides of the highway', 'Say whether you serve the new neighborhoods south of 50, the older ones, or both.'], ['Speed counts', 'Big photos are welcome. Slow ones are not. We compress every image.']],
    qa: [['Can you add 3D or video without slowing the site?', 'Yes, with care. The text loads first and heavier pieces load after. Open one of our demos on your phone and judge for yourself.'], ['Do you build internal tools as well as websites?', 'Yes. Dashboards, portals, reporting and AI workflows are quoted separately from website packages, in writing.']],
  },
  'Rancho Cordova': {
    title: 'Rancho Cordova Web Design, SEO and Software',
    desc: 'Rancho Cordova web design, SEO and business software for Highway 50 offices, Barrel District taprooms and home services. Free estimate. (916) 822-6075.',
    sub: 'Websites, SEO and business software for offices, taprooms and home services along Highway 50.',
    trades: [
      ['Breweries and taprooms', '/web-design/bars/', 'The Barrel District draws people who visit more than one stop. Post what is pouring and what is on tonight.'],
      ['Cleaning companies', '/web-design/cleaning-companies/', 'Office parks need evening crews. Give facility managers their own page and quote form.'],
      ['Restaurants and catering', '/web-design/restaurants/', 'Group lunch orders are worth a dedicated form.'],
      ['Concrete and landscaping', '/web-design/concrete/', 'New neighborhoods such as Anatolia bring patios, driveways and side yards.'],
    ],
    work: [['diamond', 'A cleaning site that covers offices as well as homes.'], ['leads', 'Our own online product for sales teams, with customer sign-in.'], ['boba', 'A drink menu demo that is fun to use on a phone.']],
    soft: { h: 'Business software for office teams', p: 'Insurance, health, engineering and government contractors all work along this stretch of Highway 50. If your team moves the same information between three systems, we can connect them or replace the step altogether.', links: [['Business applications and dashboards', '/software-development/'], ['AI agents and workflow automation', '/ai-software-development/']] },
    local: [['Offices and homes are different searches', 'One wants a certificate of insurance. The other wants to know if you can come on Saturday.'], ['Event pages for taprooms', 'Trivia, food trucks and releases each give people a reason to look you up again.'], ['Say Rancho Cordova', 'It has been its own city since 2003. Listing only Sacramento undersells you.']],
    qa: [['Can the website handle quote requests from property managers?', 'Yes. We can add a form that asks for square footage, schedule and the insurance paperwork they need.'], ['Can we update our tap list ourselves?', 'If you use a tap list or events service, we can show it on the page. Otherwise, text us the change and we will make it.']],
  },
  'Carmichael': {
    title: 'Web Design in Carmichael, CA and Local SEO',
    desc: 'Web design in Carmichael, CA for health offices, tree and yard services and family businesses. Easy to read, easy to call, set up for Google Maps.',
    sub: 'Clear, easy-to-read websites for the health offices, yard services and family businesses of Carmichael.',
    trades: [
      ['Health care practices', '/web-design/healthcare/', 'With Mercy San Juan close by, there are many offices to choose from. List insurance, parking and access.'],
      ['Tree and landscape services', '/web-design/landscapers/', 'Big mature trees need care. Explain when a job needs a permit and what you bring.'],
      ['Home care agencies', '/web-design/home-care/', 'Families often search from another city. Answer the hard questions on the first page.'],
      ['Remodelers', '/web-design/general-contractors/', 'Ranch houses get opened up one kitchen at a time. Show two or three complete projects.'],
    ],
    work: [['crownhold', 'A tree service demo with a price calculator and photo upload.'], ['kinarc', 'A physical therapy demo with insurance and first-visit details.'], ['solvane', 'An optometry demo with a page for each service.']],
    soft: { h: 'Keep up with calls and follow-ups', p: 'A small office loses patients and jobs in the gap between the call and the callback. We can set up a chatbot for after hours, reminders for follow-ups, and one list that shows who still needs an answer.', links: [['AI chatbot and automation', '/services/ai-business-automation/'], ['AI software development', '/ai-software-development/']] },
    local: [['Write for every age', 'Large text, strong contrast and a phone number that is never more than a glance away.'], ['Use Carmichael in the title', 'It is a community in the county and not a city, but people type it by name.'], ['Turn referrals into proof', 'Ask happy customers for an honest Google review. The next person who gets your name will read it.']],
    qa: [['Is Carmichael part of the city of Sacramento?', 'No. It is an unincorporated community, so permits and business licenses go through Sacramento County. We still use Carmichael on your pages because that is what customers search for.'], ['Can you make the site work for people with poor eyesight?', 'Yes. We use readable type, strong contrast, clear buttons and text descriptions for images, and we test with a keyboard.']],
  },
  'West Sacramento': {
    title: 'West Sacramento Website Design and Local SEO',
    desc: 'West Sacramento website design and SEO for warehouses, food makers, riverfront restaurants and Southport home services. Call (916) 822-6075.',
    sub: 'Websites for warehouses and food makers, riverfront restaurants and Southport home services.',
    trades: [
      ['Restaurants and bars', '/web-design/restaurants/', 'Game days at Sutter Health Park change your hours and your crowd. The site should say so before the first pitch.'],
      ['Movers and storage', '/web-design/moving-companies/', 'New apartments near the river mean steady move-ins, with elevators and loading zones to plan for.'],
      ['Online stores and makers', '/web-design/ecommerce/', 'If you already pack and ship from a warehouse here, you can sell direct too.'],
      ['Flooring and home services', '/web-design/flooring/', 'Southport homes are newer, and many have an HOA. Explain how you handle approvals.'],
    ],
    work: [['smash', 'A restaurant demo with a cart, checkout and catering estimate.'], ['ondelle', 'An online store demo with a working bag.'], ['ostermere', 'A flooring demo with a room visualizer and cost calculator.']],
    soft: { h: 'Tools for warehouses, food makers and suppliers', p: 'Orders arrive by email, stock lives in a spreadsheet and the driver has a printout. We build customer ordering portals, inventory screens and delivery lists that share one set of numbers.', links: [['Customer portals and dashboards', '/software-development/'], ['Business automation', '/services/ai-business-automation/']] },
    local: [['Yolo County, not Sacramento County', 'Your permits, city hall and often your suppliers are on this side of the river. Your address should be too.'], ['Make event days easy', 'A short banner with hours, parking and the last order time.'], ['Loading and delivery details', 'Dock hours and truck access save business customers a call.']],
    qa: [['Can customers place wholesale orders on the site?', 'Yes. It can start as a simple order form, or be a portal with accounts, price lists and order history. The portal is quoted as custom software.'], ['Will a West Sacramento page compete with my Sacramento page?', 'Not if each has its own purpose. Use one for your real location and the other for work you do across the river, with different details on each.']],
  },
  'Auburn': {
    title: 'Web Design in Auburn, CA: New Sites and Redesigns',
    desc: 'Web design in Auburn, CA for foothill contractors, courthouse offices and Old Town shops. New websites, redesigns and local SEO. Call (916) 822-6075.',
    sub: 'New websites, redesigns and local SEO for foothill contractors, professional offices and Old Town shops.',
    trades: [
      ['Law firms and offices', '/web-design/law-firms/', 'Auburn is the county seat. People arriving for court need directions, parking and a number to call.'],
      ['Tree and land clearing', '/web-design/landscapers/', 'Fire season makes defensible space a real search. Explain what you clear and when to book.'],
      ['Hotels and lodging', '/web-design/hotels/', 'Trail runners and river visitors book ahead. Let them book with you directly.'],
      ['Builders and remodelers', '/web-design/general-contractors/', 'Slopes, wells and long driveways change a job. Show that you have handled them.'],
    ],
    work: [['crownhold', 'A tree service demo with emergency steps and a price calculator.'], ['blackstone', 'A law firm demo with attorney profiles.'], ['hotel', 'A boutique hotel demo with room pages and direct booking requests.']],
    soft: { h: 'When the crew is out of signal range', p: 'Foothill crews lose reception, and paper job sheets get lost. We can build a simple job record that the office fills in and the crew can check, with photos and notes in one place.', links: [['Custom software development', '/software-development/'], ['Business automation', '/services/ai-business-automation/']] },
    local: [['Always write Auburn, CA', 'Without the state, search results mix you up with Auburn in Alabama or Washington.'], ['How far up the hill?', 'Say whether you go to Meadow Vista, Colfax or Foresthill. Customers there are used to hearing no.'], ['Redesign without losing your place', 'If your old site already shows up in search, we keep those page addresses or redirect them.']],
    qa: [['Can you redesign the Auburn website I already have?', 'Yes, whether it was built with a website builder like Wix or by a designer. We look at what is there, keep what brings people in and rebuild the rest.'], ['Are you a local Auburn company?', 'We are based in Sacramento, down Interstate 80, and work with Auburn businesses by phone, text and email.']],
  },
};
