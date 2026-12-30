# NextWave Digital Design — SEO and analytics update
Prepared December 29, 2026 from your supplied NextWave website repository.

## Install (one deployment)
1. Back up your current GitHub project or create a separate branch.
2. Extract this ZIP into the existing **nextwave-web-design** repository root (the folder containing `package.json`, `astro.config.mjs`, `worker.js`, `src/` and `public/`). Merge folders and overwrite matching files. Do not delete other files.
3. Run `npm ci` and `npm run build`. Commit all changes together and deploy using your existing Cloudflare/GitHub workflow. The estimate UI and Worker API must be deployed together: the frontend now counts a lead only when the Worker confirms `delivered: true`. Do not upload a generated dist folder over your repository.
4. Once Cloudflare deployment completes, check that the production domain shows the new version.

No source credentials, Git history, node_modules, backups, or compiled output are included. Existing page paths and design have been retained. The only sitemap change is the BioBridge demo/product distinction described below.

## Google Analytics 4
Confirmed NextWave web stream: `https://nextwavedigitaldesign.com`.
Measurement ID: **G-LRQ3N5GNN6** (not Rogue Junk Removal's separate property).

The source uses this ID in the shared Astro layout. The tag runs only on the canonical production hostname and on indexable layout pages. An optional `PUBLIC_GA4_ID` build environment variable can override the setting; do not set it to the Rogue property ID. Do not install the separately suggested GTM container or a second GA4 tag.

In GA4:
- Leave Enhanced measurement off for now (confirmed in your screenshot). Page views still occur through the single GA4 config call; the custom code records click and confirmed submission events. Do not enable automatic outbound/form tracking without reviewing duplication and possible collection of sensitive link values.
- In **Admin → Events / Key events**, mark **generate_lead** as a key event. This is a single confirmed online lead event across estimate/contact forms, homepage planner, software project builder and chatbot callback. Register an event-scoped custom dimension `form_type` if you want per-form reporting.
- Other events: `phone_click`, `sms_click`, `email_click`, `estimate_click`, `portfolio_demo_click`, `demo_request_click`, `consultation_click`, `planner_start`. These are intent/interaction events, not completed calls, sent texts, or completed purchases. Do not add them all as lead key events.
- Data redaction: keep email redaction enabled. The custom implementation strips the page URL query string/hash from the page location and does not send free-text fields or contact details to GA4. Review consent, retention and any additional privacy obligations before production use. Stripping URL queries deliberately limits some campaign attribution detail.
- Internal traffic: in the NextWave stream's **Configure tag settings → Show all → Define internal traffic**, add the actual static public IP or CIDR of your office/test network if appropriate; use traffic_type `internal`. In **Admin → Data filters**, create or edit an Internal traffic exclusion; leave it in **Testing** until you confirm expected behavior, then activate. Do not guess your IP or exclude broad shared/dynamic ranges.
- Check GA4 Realtime and Tag Assistant after deployment. Use one deliberately labeled real test estimate only if you are ready to receive it in your email, confirm the lead arrived, and verify a single `generate_lead` with the correct form_type. Verify failure paths do not count as conversions, and test phone/SMS buttons as clicks, not calls or texts.

Official help: https://support.google.com/analytics/answer/10104470 (internal traffic); https://support.google.com/analytics/answer/9267568 (events).

## Cloudflare — HTTPS (requires dashboard access)
The public audit saw an HTTP homepage response of 200 rather than a redirect. Do not add a path-only redirect that can loop on HTTPS or move all static asset requests into the Worker unnecessarily.

In Cloudflare select the **nextwavedigitaldesign.com** zone, open **SSL/TLS → Edge Certificates**, enable **Always Use HTTPS**. If a redirect rule already covers this, inspect the rule instead; ensure the original paths and required query strings are retained. Keep the existing HTTPS apex/www redirect. Verify:
- http://nextwavedigitaldesign.com/ → 301/308 → https://nextwavedigitaldesign.com/
- HTTP deep URLs → the same HTTPS deep URLs
- https://www.nextwavedigitaldesign.com/ → canonical HTTPS apex
- A nonexistent URL returns 404, and /gallery/ redirects to /portfolio/.
Dashboard settings are not included in the source patch and have not been changed.
Official Cloudflare guide: https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/

## Other portfolio repositories — demo indexing (requires their own source or hosting access)
The public audit found these concept homepages without a noindex meta tag: NEXOBIO Systems, Blorp Boba, Solvane Optometry, Ondelle, Aurelle Estates, Crownhold Tree Co., Arcelle Dental, Blackstone & Vale and Kinarc Physical Therapy. Our NextWave source does not include their separately deployed workers.dev repositories. Keep all demos accessible through the portfolio, but add the following to each fictional project's own HTML head (all routes), or equivalent response header on the host:
`<meta name="robots" content="noindex, follow">`
Do not block crawling through robots.txt, because Google has to retrieve the noindex directive. Remove demo URLs from those projects' own sitemaps. Already-noindex demos should stay that way.
- Diamond Hands Cleaning preview: while a staging/preview project, use noindex and correct/remove the invalid .test canonical; when ready for the real domain, use its final canonical and release noindex only after approval.
- Gianna Photography: real client project; confirm the intended final production hostname. If it is still a preview, noindex it and remove the invalid .test canonical. If launched, set the real production canonical. Do not suppress a live client site without checking.
- Never add noindex to Rogue Junk Removal or other genuine live businesses merely because they appear in the portfolio.

The source patch fixes **same-domain** /samples/* and /demos/* headers and raw BioBridge HTML. External repos are not in the ZIP and were not edited.

## Search Console and monitoring
Submit https://nextwavedigitaldesign.com/sitemap-index.xml to the NextWave Search Console property after deployment. Keep existing healthy URLs. Request inspection for the homepage, primary service pages, changed city/industry pages and the BioBridge landing page. Check Google-selected canonical, current index status, and any discovered not-indexed or duplicate reports.

Save a Search Console Performance export for the last 28 days before or as close to deployment as possible. Track the same date range, country, device and search type after 7, 14, 30, 60 and 90 days. If using December 29, 2026 as the reference, checkpoints are January 5, January 12, January 28, February 27 and March 29, 2027. Measure clicks, impressions, CTR, average position, indexed pages, event counts and actual qualified leads. Rankings, backlink changes and projected leads are not invented.

Focus on Sacramento web design (home), small business website design (primary service), website pricing (cost guide/pricing), Sacramento local SEO (SEO service), AI business automation (automation service), custom software (development hub), website design by industry (36 separate pages), and verified served cities (23). Sacramento's separate city page retains neighborhood intent. The AI chatbot demo serves try-before-buy intent. BioBridge brand/product intent now has its own landing page.
