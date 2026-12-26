/* What is different about each city, in our own words. Used on /service-areas/<city>/.
   about = opening paragraph, ideas = pages we would suggest for a business there, qa = one question. 
   If you add a city, write real local copy for it. Do not copy another city and swap the name. */
export interface CityCopy { about: string; ideas: [string, string][]; qa: [string, string] }
export const CITY_COPY: Record<string, CityCopy> = {
  'Sacramento': {
    about: 'Sacramento is really a collection of neighborhoods. A cafe in Midtown, a roofer who works mostly in Land Park and a clinic in Natomas have different customers and different competition. We are based here, and we build each site around the part of town you actually serve.',
    ideas: [['Neighborhood names', 'If most of your work is in East Sacramento, Oak Park or Natomas, say so on the page. People search that way.'], ['Parking and directions', 'For downtown and Midtown shops, this is one of the first things a new customer checks.'], ['Older homes', 'Contractors who know plaster walls, old wiring and big street trees should have a page about it.']],
    qa: ['Is there a lot of competition for Sacramento searches?', 'Yes, more than in the smaller cities around it. New businesses often do better starting with a specific service or neighborhood and building from there.'] },
  'West Sacramento': {
    about: 'West Sacramento sits across the river in Yolo County, with its own city hall, its own permits and a mix of warehouses near the port, new housing in Southport and the riverfront around the ballpark. Customers often get lumped in with Sacramento, so a page that names West Sacramento helps you stand apart.',
    ideas: [['Business-to-business pages', 'Industrial and warehouse companies need a clear list of what they supply, their hours and a way to request a quote.'], ['Southport homes', 'Home services can speak to newer houses and the HOA rules that come with some of them.'], ['Game day and events', 'Food and drink spots near the river can post hours around events.']],
    qa: ['Should I use Sacramento or West Sacramento on my website?', 'Use the city you are really in for your address and main page, then list Sacramento as an area you serve if you work there.'] },
  'North Highlands': {
    about: 'North Highlands is home to McClellan Park, the former Air Force base that is now a large business park, surrounded by neighborhoods of mid-century houses. That means two audiences close together: companies that need vendors, and homeowners who need repairs.',
    ideas: [['Commercial service page', 'If you work with offices, hangars and warehouses at McClellan, show that you handle business accounts.'], ['Repairs for older houses', 'Roofs, wiring, plumbing and windows on homes from the 1950s and 1960s.'], ['Straight pricing', 'A starting price or a clear explanation of how you quote earns trust here.']],
    qa: ['My business is run from home in North Highlands. Can I hide my address?', 'Yes. A Google Business Profile for a business that travels to its customers can hide the street address and show the area you serve.'] },
  'Rio Linda': {
    about: 'Rio Linda has kept its country feel, with larger lots, horses, workshops and a small downtown. Jobs here are often bigger or more unusual than a standard suburban call, and customers tend to ask a neighbor first and then look you up.',
    ideas: [['Large-lot services', 'Fencing, gravel, wells, septic, barns and brush clearing all deserve a mention if you do them.'], ['Access details', 'Tell people what size truck or trailer you bring and what you need on arrival.'], ['Reviews from close by', 'A few local reviews carry a lot of weight in a small town.']],
    qa: ['Is Rio Linda big enough for its own page?', 'If you work there often and have something real to say about it, yes. If you have done one job there in five years, a mention on your service area page is enough.'] },
  'Antelope': {
    about: 'Antelope is mostly houses, many from the 1980s and 1990s, between Roseville and Citrus Heights. Roofs, water heaters, fences and air conditioners from that era come due for replacement around the same time, which makes it good territory for home services.',
    ideas: [['Replacement pages', 'Roof, HVAC, window and fence replacement, with how to tell when it is time.'], ['Family services', 'Tutoring, dental, child care and pet care do well with simple booking.'], ['Fast answers by text', 'Busy households would sooner text than call.']],
    qa: ['Antelope is an unincorporated area. Does that matter for my website?', 'Only a little. People still search for Antelope by name, so we use it, and we mention Sacramento County where permits or licensing come up.'] },
  'Citrus Heights': {
    about: 'Citrus Heights grew up around Sunrise Boulevard and Greenback Lane, two of the busiest shopping roads in the region. Local shops compete with big chains a few minutes away, so the website has to show quickly why a customer should pick the smaller place.',
    ideas: [['Why choose local', 'Who owns it, how long you have been here and what you do that a chain does not.'], ['Hours and parking', 'Simple details that decide where people stop on the way home.'], ['Service pages for homes', 'A lot of houses here are from the 1960s to 1980s and need steady upkeep.']],
    qa: ['Can a small shop show up next to the chains?', 'On the map, often yes. Google looks at how close you are and how relevant and well reviewed your profile is, not only at size.'] },
  'Carmichael': {
    about: 'Carmichael is an established community along the American River, with mature trees, ranch-style homes and many long-time residents. People here tend to stay loyal to a business once they trust it, so the website should help with that first decision.',
    ideas: [['Tree and yard work', 'Large old oaks and generous lots mean steady demand for trimming, irrigation and landscaping.'], ['Easy reading for older customers', 'Larger type, clear phone numbers and no clutter.'], ['Health and wellness', 'Practices along Fair Oaks Boulevard and near the hospital can list insurance, parking and access.']],
    qa: ['Most of my Carmichael work comes from referrals. Why have a website?', 'Because people look you up after they get your name. A clean site with photos and reviews confirms what their friend told them.'] },
  'Fair Oaks': {
    about: 'Fair Oaks Village, with its little shops, theater and famous wandering chickens, gives the area more personality than most suburbs. Businesses do well when their website has some of that character too, not a stock look.',
    ideas: [['Show the place', 'Real photos of your shop, patio or crew in the Village.'], ['Events page', 'Classes, music and seasonal markets that give people a reason to come back.'], ['Hillside homes', 'Decks, drainage and retaining walls for houses near the river bluffs.']],
    qa: ['Can my website match the look of my shop?', 'Yes. We start from your colors, photos and signs, so it feels like the same place.'] },
  'Orangevale': {
    about: 'Orangevale mixes regular neighborhoods with horse property and half-acre lots, right next to Folsom Lake. Owners here often do some of the work themselves and call a professional for the rest, so clear explanations win them over.',
    ideas: [['Property projects', 'Shops, fencing, driveways, tree removal and hauling.'], ['Boat and RV services', 'Being near the lake makes storage, repair and detailing worth their own page.'], ['How it works', 'A step-by-step page for people who like to understand the job before they call.']],
    qa: ['Should I target Folsom or Orangevale?', 'Both, if you serve both. Start with the one where you already have customers and reviews, since that gives you something real to show.'] },
  'Rancho Cordova': {
    about: 'Rancho Cordova has one of the largest office clusters in the region along Highway 50, plus long-standing neighborhoods and newer ones to the south such as Anatolia. Weekday lunch crowds, office managers and new homeowners are all searching here, often for different things.',
    ideas: [['Office accounts', 'Catering, cleaning, IT and print companies should have a page for business customers.'], ['New homeowner services', 'Landscaping, solar, window coverings and patio covers for newer houses.'], ['Weekday specials', 'Restaurants near the offices can feature lunch and group orders.']],
    qa: ['Can one website speak to offices and homeowners?', 'Yes. We split them early, usually with two buttons near the top, so each group sees what applies to them.'] },
  'Elk Grove': {
    about: 'Elk Grove is the second-largest city in Sacramento County, with wide family neighborhoods, a historic Old Town and a very diverse population. There are plenty of customers and plenty of businesses going after them, so being specific matters.',
    ideas: [['Family-focused pages', 'Pediatric care, tutoring, sports and birthday parties all have their own searches.'], ['More than one language', 'If your staff speaks Spanish, Cantonese, Tagalog, Hmong, Punjabi or Vietnamese, put it on the site.'], ['HOA-friendly home services', 'Painters, roofers and landscapers can explain how they handle approvals.']],
    qa: ['Can you build a page in another language?', 'Yes. Send us the translation or have a fluent person check ours, so it reads naturally to your customers.'] },
  'Galt': {
    about: 'Galt is at the south end of the county, halfway to Lodi, and well known for its big outdoor market. Many residents shop and hire locally because Sacramento is a drive away, and a lot of companies in the city do not bother to say they come this far.',
    ideas: [['Say you come to Galt', 'A plain statement with your trip policy already sets you apart.'], ['Farm and ranch work', 'Welding, pumps, equipment repair and hauling for properties outside town.'], ['Market days', 'Vendors can post where to find them and what they bring.']],
    qa: ['Do you work with Galt businesses in person?', 'Most of the work happens by phone, text and email, so distance does not slow anything down.'] },
  'Folsom': {
    about: 'Folsom has Historic Sutter Street, the lake, a large tech workforce and new neighborhoods south of Highway 50. Customers here compare carefully and expect a polished website, so a dated one costs you more than it might elsewhere.',
    ideas: [['A higher-end look', 'Sharp photos, clear pricing tiers and quick booking.'], ['Sutter Street visitors', 'Shops and restaurants should cover parking, events and weekend hours.'], ['New-build services', 'Backyards, window coverings, solar and garage storage south of 50.']],
    qa: ['My current site is only a few years old. Is a redesign worth it?', 'Not always. We look at it first. If the bones are good, new photos, better service pages and a profile cleanup may be all you need.'] },
  'El Dorado Hills': {
    about: 'El Dorado Hills is just over the county line, with hillside homes, gated communities and Town Center as its hub. Projects tend to be larger, and buyers want to see quality before they hand over a gate code.',
    ideas: [['Project stories', 'Show a few complete jobs with photos, scope and timeline.'], ['Fire-safe services', 'Defensible space, ember-resistant vents and roof work matter in the foothills.'], ['Private consultations', 'A calm request form suits designers, builders, med spas and advisors.']],
    qa: ['Does El Dorado Hills count as Sacramento on Google?', 'It is a separate community in a different county, and people search for it by name. If you want work there, it should appear on your site and in your service area.'] },
  'Roseville': {
    about: 'Roseville is the biggest city in Placer County and the region\'s main shopping stop, with the Galleria, the Fountains and several large medical centers. It has its own electric utility and its own building department, and customers often search for Roseville without thinking of Sacramento at all.',
    ideas: [['Medical and dental', 'With hospitals close by, patients have choices. Show insurance, providers and same-week openings.'], ['Local permit knowledge', 'Electricians and HVAC companies can explain how jobs work with the city and Roseville Electric.'], ['Retail with pickup', 'Let shoppers check stock or reserve before they drive over.']],
    qa: ['Should a Roseville business target Sacramento as well?', 'Start with Roseville. It is a large market by itself, and your address and reviews already point there. Add Sacramento later if you want to travel.'] },
  'Rocklin': {
    about: 'Rocklin was built on granite quarries and is now a family city with Sierra College and well-regarded schools. Parents run a lot of the searches, so convenience and clear schedules matter as much as price.',
    ideas: [['Kids and teens', 'Orthodontists, tutors, coaches and dance studios should show ages, times and a trial class.'], ['Digging in rock', 'Pool, fence and landscape contractors can explain how they deal with granite.'], ['Student-friendly offers', 'Food, fitness and repair shops near the college.']],
    qa: ['Can parents sign up for classes on the site?', 'Yes. We can link to your class software or use a simple request form if you do not have one.'] },
  'Lincoln': {
    about: 'Lincoln has a charming old downtown with the Gladding, McBean clay works, newer subdivisions and Sun City Lincoln Hills, a large community for people 55 and over. A lot of businesses here serve older homeowners, and the website should be comfortable for them to use.',
    ideas: [['Senior-friendly design', 'Large text, a visible phone number and no tricky menus.'], ['Services for retirees', 'Home care, handyman work, golf carts, hearing, vision and estate planning.'], ['Downtown shops', 'Hours, events and a photo of the storefront so visitors recognize it.']],
    qa: ['Do older customers really use business websites?', 'Yes. Many look you up on a tablet before calling. They will leave if the text is small or the number is hard to find.'] },
  'Granite Bay': {
    about: 'Granite Bay sits between Roseville and Folsom Lake, with custom homes on large lots. There is not much commercial space, so most businesses that serve it come from somewhere else. A page that shows you know the area helps you get past the gate.',
    ideas: [['Large-home services', 'Pools, custom lighting, wine rooms, landscaping and whole-house painting.'], ['Discretion', 'A short note on privacy, background checks and gate access.'], ['Portfolio first', 'Lead with your best two or three projects, not a long list.']],
    qa: ['I am not located in Granite Bay. Can I still have a page for it?', 'Yes, if you truly work there. We say where you are based and what you do in Granite Bay, and never pretend you have an office there.'] },
  'Loomis': {
    about: 'Loomis has held on to its small-town feel, with old fruit sheds, acreage and a well-loved eggplant festival. Big-agency marketing talk does not go over well. Plain words and real photos do.',
    ideas: [['Acreage services', 'Wells, septic, tractor work, fencing and fire clearance.'], ['Farm stands and makers', 'What is in season, where to park and when you are open.'], ['Family story', 'Who runs the business and how long you have been around.']],
    qa: ['We are a tiny business. Is a website too much?', 'A one to four page site is enough for many small shops, and it gives people something better to find than an old directory listing.'] },
  'Auburn': {
    about: 'Auburn is the Placer County seat, a Gold Rush town with a domed courthouse, Old Town shops and trails down to the American River canyon. It draws lawyers, tourists, trail runners and foothill homeowners, and each one needs something different from your website.',
    ideas: [['Visitors and locals', 'Lodging, food and shops should help day-trippers plan and still speak to regulars.'], ['Professional offices', 'Attorneys, bail bonds and accountants near the courthouse benefit from directions and parking notes.'], ['Foothill home services', 'Propane, generators, tree clearing, wells and snow-load roofs further up the hill.']],
    qa: ['Should I target Auburn, CA or just Auburn?', 'We write Auburn, CA in the key places, because there are well-known Auburns in Alabama and Washington too.'] },
  'Placerville': {
    about: 'Placerville is the El Dorado County seat, with a historic Main Street and Apple Hill just up the road. Business can swing with the seasons: packed in the fall, slower in winter. A good website helps you plan for both.',
    ideas: [['Seasonal hours', 'Farms, wineries and shops need dates people can trust, updated before the rush.'], ['Weddings and events', 'Venues and vendors around Apple Hill should show capacity, dates and a request form.'], ['Rural home services', 'Chimneys, generators, tree work, snow and long driveways.']],
    qa: ['Can you update our hours when the season changes?', 'Yes. Small edits are part of the monthly plan. Text us the dates and we make the change on the site.'] },
  'Davis': {
    about: 'Davis runs on UC Davis, bicycles and a farmers market that locals plan their Saturdays around. Customers are well read, care about the environment and ask good questions, and thousands of new students arrive every fall needing everything at once.',
    ideas: [['Move-in and move-out', 'Cleaning, storage, hauling and bike repair peak with the school calendar.'], ['Your practices', 'If you recycle, source locally or use electric equipment, explain how.'], ['Bike-friendly details', 'Racks, routes and whether you deliver.']],
    qa: ['When should a Davis business update its website?', 'Before late summer. Students and parents start searching well ahead of fall move-in.'] },
  'Woodland': {
    about: 'Woodland is the Yolo County seat, with a historic Main Street, an opera house and a working farm economy of seed companies, food processing and trucking. It is less crowded online than Sacramento, so a solid website can stand out sooner.',
    ideas: [['Agriculture and trucking', 'Parts, repair, storage and supply companies need clear product lists and early-morning phone hours.'], ['Spanish pages', 'Many families and crews here speak Spanish, and a proper translation welcomes them.'], ['Main Street restaurants', 'Menus as text, not a PDF, with private dining and catering.']],
    qa: ['My customers are other businesses, not walk-ins. What should my site do?', 'Show what you supply, who you serve, your hours and a direct contact. A buyer should be able to decide in a minute whether you are worth a call.'] },
};
