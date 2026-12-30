# NextWave website update — implementation and QA
**Date:** December 29, 2026  
**Scope:** Source-code changes, not deployed. Based on the live audit and source archive supplied by the owner.

## Implemented
- Added verified NextWave GA4 ID G-LRQ3N5GNN6 to the existing shared layout; no Rogue property tag on NextWave, and no second GTM tag. Dedicated click events, safe fixed form types, one successful lead event per confirmed delivery, no form contact details sent as analytics parameters. Production hostname guard prevents local/preview traffic.
- Estimate form now waits for actual Worker delivery on desktop and mobile. Success is shown only after confirmation. If delivery fails, visitors can explicitly open SMS/email fallback or retry online; no forced app launch and no false successful lead event.
- Homepage project planner, software project builder and chatbot callback now check delivery confirmation; added chatbot lead tracking and repeat submission guards. Worker returns explicit delivered status, checks lead Origin and rejects invalid input; honeypot submissions are not counted as successful deliveries.
- Kept all original public page routes. The interactive BioBridge demo is still accessible at /demos/biobridge/, but has noindex meta/header and is removed from the sitemap; a new indexable product overview at /software-development/biobridge-ai/ explains the prototype, limits and demo workflow. Cross-links are added in the existing site. Same-domain sample/demo X-Robots-Tag header added.
- Expanded all 36 industry pages with buying guidance, quote workflows, trust evidence and industry-specific FAQs. Added useful internal links to website design, local SEO and cost guide. No invented projects or keyword stuffing.
- Expanded 12 shorter city pages: Antelope, Davis, El Dorado Hills, Fair Oaks, Galt, Granite Bay, Lincoln, Loomis, Orangevale, Placerville, Rio Linda and Woodland. Added tailored planning information, relevant industries, honest examples and FAQs; no fake offices or local job claims.
- Preserved main Sacramento homepage keyword focus and neighborhood intent of the Sacramento area page. AI business automation title now matches the existing automation service heading; chatbot demo remains distinct.
- Prominent real business case-study links near the featured portfolio, updated case study quote details, project-specific quote buttons and portfolio-event instrumentation. Maintained existing top-six premium demo ordering and authentic status labels. Added eager screenshot fetch priority where appropriate; preserved compressed/responsive WebP/AVIF and deferred video.
- Updated privacy disclosure for configured Analytics, and lastmod dates for substantively revised pages.

## Verified locally
| Check | Result |
|---|---|
| npm ci and Astro production build | Passed; 102 generated Astro pages |
| Sitemap | 97 unique indexable entries; 96 original URLs retained in sitemap; raw BioBridge demo replaced by new landing page |
| Canonical and page H1 checks | 97/97 self-referencing canonical, one H1, one title and one description |
| Titles and descriptions | No duplicates |
| GA4 configuration | Exactly one NextWave ID in 97/97 sitemap HTML pages; zero Rogue IDs |
| Internal page links / linked local media / srcset | No missing targets in sitemap-page inspection |
| Image alt attributes | 460/460 present on sitemap pages (decorative images may be empty) |
| JSON-LD | Parses without syntax errors; rich-result eligibility not verified |
| Content depth | All 36 industry pages: approximately 357–523 main-content words (including page links/CTAs); 12 smaller city pages: 354–416 words |
| Desktop/mobile estimate form | Mocked API failure, fallback retry, success and single generate_lead event pass |
| Homepage planner / software project builder / chatbot lead | Mocked delivery and event tests pass |
| Phone / SMS / email / portfolio demo / estimate clicks | Mocked GA4 dataLayer event tests pass |
| Responsive layout | Six representative pages at 390px and 1440px: no horizontal overflow after correcting BioBridge screenshot sizing |
| Worker lead validation | Mock email delivery, honeypot, missing fields, wrong Origin, email failure and email-only software project pass |

Browser checks used a locally intercepted production hostname, a simulated analytics loader and mocked API responses. No fake leads were sent to the real inbox and no fake events were sent to NextWave GA4. Real inbox delivery, Google Analytics data arrival, ranking changes, public HTTP redirects, Cloudflare deployment and live Core Web Vitals remain unverified until production testing.

## Still requires your accounts or other project repositories
- Enable Cloudflare Always Use HTTPS (no dashboard access). Separate demo site noindex and .test canonicals must be fixed in those projects; their source is not supplied.
- Mark generate_lead as a GA4 key event, test internal traffic exclusion, and verify real Analytics Realtime / Tag Assistant. No actual IP filter is guessed.
- Export NextWave GSC performance and check index status. No query ranking or organic traffic metrics supplied for NextWave; do not use Rogue data.
- Measure mobile/desktop PageSpeed Insights and field Core Web Vitals after deploying; local testing does not measure real-world field data. Performance optimization should follow measured bottlenecks, not indiscriminate redesign.
- Consider additional real case evidence and dated metrics only with owner approval.

See NEXTWAVE-DEPLOYMENT.md for install and account-setting steps.
