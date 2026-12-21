# BELRWACAM Ltd technical SEO report

## Scope and baseline

The audit compared local production builds of the existing Next.js site. The baseline is commit `b5092ff`, which captures the approved Rwanda and Belgium coverage, KKOG client logo and header changes. The SEO implementation is on `feat/technical-seo` at `11977d7cf001b9f0904f954a572abd8337e2ef32`. Public host configuration, account ownership and search performance were outside the local audit.

| Area | Baseline finding | Implementation |
| --- | --- | --- |
| Metadata | Six unique titles and descriptions. The homepage omitted the company name from its HTML title. Several titles were generic. Twitter title and description were inherited. | Supplied explicit, page-specific titles, descriptions and social fields through the Next.js Metadata API. |
| Canonical and indexability | All six pages had one correct canonical URL, but production and non-production had the same crawl policy, with no explicit robots meta or preview noindex header. | Kept the centralized canonical origin and no-trailing-slash paths. Added deployment-aware robots meta, preview HTTP headers and sitemap handling. |
| Sitemap | Already returned HTTP 200 with all six primary URLs and no artificial dates. | Preserved the route model, filtered out projects flagged as nonindexable, and added support for real modification dates when supplied. |
| Headings and HTML | Each route had one H1 and prerendered page content. Pages had semantic sections and accessible breadcrumbs. | Kept the existing hierarchy, routes and layouts. Added JSON-LD breadcrumbs using the same entries as the visible navigation. |
| Internal links | No broken internal URLs in the baseline link crawl. Four homepage service links had visible text of “Learn more,” and Lighthouse scored the homepage SEO category 92. | Added descriptive service link text and reciprocal links between relevant service sections and the KKOG project scope. |
| Structured data | A single Organization object on each page, without a stable entity ID, WebSite, breadcrumb or project nodes. | Added a stable business and website graph, visible breadcrumb markup, and a KKOG WebPage. Service nodes are conditional on service approval. |
| Images and social sharing | Responsive image delivery was already configured. Some social assets lacked dimensions, and the KKOG card used the standalone client logo. The homepage also requested the second slide image before a slide change. | Added 1200 × 630 share cards, optimized the CIO portrait, delayed subsequent slide requests, and limited full lightbox image loading to when opened. |
| Mobile and accessibility | At 375 px, six pages displayed within the viewport with zero broken displayed images and zero axe results in the checked WCAG A/AA rules. | Preserved the layouts, motion preferences and accessible controls. See the verification results below. |
| Analytics | No analytics implementation. | Added an optional consent-based GA4 integration for the canonical production site. It tracks contact link and project interactions without sending enquiry form content. |

## Metadata and keyword intent

All canonicals and Open Graph URLs use `https://www.belrwacam.com`. Next.js may serialize the homepage canonical without the root slash. Both forms resolve to the same URL. Internal pages use the existing routes without a trailing slash. Twitter uses a large-image card with the same title, description and sharing asset as Open Graph. These keyword targets are editorial intent. Search volume, keyword difficulty and rankings were not measured. [Next.js Metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)

| Canonical path | HTML title | Meta description | Keyword intent |
| --- | --- | --- | --- |
| `/` | BELRWACAM Ltd \| Construction Company in Rwanda | BELRWACAM Ltd is a construction company based in Kigali, Rwanda. Explore our approach to construction and our warehouse project for KKOG Rwanda. | Construction company in Rwanda, BELRWACAM Ltd |
| `/about` | About BELRWACAM Ltd \| Construction Company in Kigali | Learn about BELRWACAM Ltd, a construction company based in Kicukiro, Kigali, and explore our company values, approach to quality and technology. | Construction company in Kigali, BELRWACAM Rwanda |
| `/services` | Construction Services in Rwanda \| BELRWACAM Ltd | Explore proposed construction service areas at BELRWACAM Ltd in Rwanda and discuss the scope and requirements of your project. | Construction services in Rwanda and project requirements |
| `/projects` | Construction Projects in Rwanda \| BELRWACAM Ltd | Explore BELRWACAM Ltd’s construction portfolio in Rwanda, including the KKOG warehouse project in Kinigi, Musanze District. | Construction projects in Rwanda and commercial or industrial project experience |
| `/projects/kkog-rwanda` | KKOG Warehouse Construction in Musanze \| BELRWACAM | Discover BELRWACAM’s KKOG Rwanda warehouse construction project in Kinigi, Musanze, including roofing, external works, installations and building finishes. | Warehouse construction in Musanze, KKOG Rwanda warehouse construction |
| `/contact` | Contact BELRWACAM Ltd \| Construction Company in Kigali | Contact BELRWACAM Ltd in Kicukiro, Kigali, Rwanda, to discuss construction requirements, project enquiries and quotation requests. | Construction company in Kicukiro and BELRWACAM contact |

Building construction, civil engineering and project management are labeled as proposed on the Services page. Their service-specific keywords and Service schema are held until the relevant offerings are confirmed. The KKOG case study describes supplied warehouse work in Kinigi, Musanze, and the company’s stated Rwanda and Belgium service areas are preserved.

## Structured data and internal navigation

- The root graph uses `https://www.belrwacam.com/#organization` for the same legal business as both Organization and HomeAndConstructionBusiness. It includes the company’s supplied logo and phones, Kicukiro and Kigali address information, and Rwanda and Belgium as areas served. WebSite uses `/#website` and references that organization as publisher. The exact street address, unverified email and profiles, detailed opening hours and approved business photos are omitted until supplied. [Schema.org construction business type](https://schema.org/HomeAndConstructionBusiness)
- All five interior routes render BreadcrumbList using the labels and positions in the visible breadcrumb. A project page uses a WebPage node with stable IDs, matching location and outbound references to the site, business and breadcrumb. Only project images marked as company photography are eligible for project JSON-LD. This project has no supplied photographs of the actual site. [Google structured data guidance](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- Homepage service links now identify the service, and the feature links to the KKOG case study. Building construction and civil engineering sections link to the corresponding case study, which links back to those sections without asserting that the proposed services are approved. The page banners, footer and contact links retain crawlable anchors.
- The `test:seo` run parses each JSON-LD block and checks its identifiers and breadcrumbs. Google Rich Results Test and Schema.org URL validation require a publicly accessible deployment for end-to-end checks. The launch checklist records those follow-ups.

## Image delivery and social assets

The original supplied assets are retained. The CIO portrait copy at `/images/about/clement-kanyemera-belrwacam-cio.webp` preserves the 498 × 1080 orientation and dimensions. It is 25,150 bytes compared with 42,752 bytes for the original JPEG. Photo descriptions are descriptive and informative gallery images expose their own alt text. Decorative hero and banner photos keep empty alt attributes.

The default share card uses the actual BELRWACAM logo and the existing licensed homepage worksite photo. KKOG’s branded card uses the supplied BELRWACAM and KKOG logos because no genuine warehouse project photograph was provided. Both cards have explicit 1200 × 630 dimensions, absolute URLs and descriptive alt text. Existing warehouse stock imagery remains labeled as other sites and excluded from project schema. Source credits are in the [README](../README.md#temporary-photograph-credits).

The first hero image is the only preloaded slide. Other slides are requested when selected, and the previous image stays visible until the selected image loads. The full-size lightbox image mounts only when opened. Motion features load asynchronously while content is already present in HTML. The existing self-hosted Inter font output, responsive AVIF/WebP delivery, static rendering and reduced-motion controls are retained. Waiting for a second slide can briefly show the previous photograph on a slow connection.

## Sitemap, robots and verification

| Environment | Public page indexability | Sitemap | Robots file |
| --- | --- | --- | --- |
| Vercel production build | `index, follow`, no noindex response header | Homepage and five interior pages, with automatic eligible project entries | Allowed; canonical sitemap reference present |
| Vercel preview build | `noindex, nofollow` in metadata and HTTP header | Valid empty sitemap | Allowed; no sitemap reference |
| Local and undesignated builds | Same opt-out as preview | Valid empty sitemap | Allowed; no sitemap reference |

Local and preview crawling remains allowed so crawlers can read noindex. No content modification dates were supplied. Optional `lastModified` in project data can carry a known date. Vercel is responsible for apex-to-www and HTTPS redirects after setup. The app enforces trailing-slash normalization without redirecting local hosts to the canonical domain. [Google noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing) · [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

`npm run test:seo` checks sitemap XML and canonical URLs, social response types, robots policy, unique metadata, H1s, graph identifiers, HTTP 404, permanent slash normalization and quote URL canonicalization. For an equivalent local run, build and start with `VERCEL_ENV=production` on port 4201, use `SEO_TEST_BASE_URL` for another port, and set `SEO_TEST_INDEXABLE=false` for a preview build. See the README for the production environment and optional verification variables.

## Lighthouse before and after

One run per route and device preset on each local production build, using Lighthouse 13.9.1 and the same Windows Headless Chrome 161, default simulated mobile and Lighthouse desktop configuration. Four category scores are ordered **Performance / Accessibility / Best Practices / SEO**. LCP is in seconds and TBT is in milliseconds. These lab readings can vary between runs. TBT is a lab measure of blocking time. INP is a field metric and was not measured here. [Core Web Vitals guidance](https://web.dev/articles/vitals)

| Route | Preset | Before scores | After scores | LCP before ? after | TBT before ? after | CLS after |
| --- | --- | --- | --- | --- | --- | --- |
| Home | mobile | 93 / 100 / 100 / 92 | 100 / 100 / 100 / 100 | 2.77 s ? 1.58 s | 179.5 ms ? 3 ms | 0.000 |
| About | mobile | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 1.53 s ? 1.66 s | 175.5 ms ? 1.5 ms | 0.000 |
| Services | mobile | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 1.36 s ? 1.36 s | 37.5 ms ? 22 ms | 0.000 |
| Projects | mobile | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 2.16 s ? 1.58 s | 27.5 ms ? 2 ms | 0.000 |
| KKOG | mobile | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 2.24 s ? 1.21 s | 74 ms ? 5.5 ms | 0.000 |
| Contact | mobile | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 1.06 s ? 1.43 s | 32 ms ? 6 ms | 0.000 |
| Home | desktop | 100 / 100 / 100 / 92 | 100 / 100 / 100 / 100 | 0.56 s ? 0.61 s | 11.5 ms ? 0 ms | 0.000 |
| About | desktop | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 0.56 s ? 0.53 s | 0 ms ? 0 ms | 0.000 |
| Services | desktop | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 0.44 s ? 0.43 s | 0 ms ? 0 ms | 0.000 |
| Projects | desktop | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 0.50 s ? 0.51 s | 5.5 ms ? 0 ms | 0.000 |
| KKOG | desktop | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 0.46 s ? 0.45 s | 0 ms ? 0 ms | 0.000 |
| Contact | desktop | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 0.53 s ? 0.51 s | 0 ms ? 0 ms | 0.000 |

All final runs met the Lighthouse score targets and had lab LCP below 2.5 seconds. Mobile homepage LCP went from 2.77 s to 1.58 s in these runs. The mobile homepage trace transferred 43,125 fewer image bytes and did not request the second slide during the audit. Script transfer rose by 4,146 bytes in that trace. Mobile About and Contact LCP and desktop Home LCP were slightly higher in the final runs, with all remaining below the target.

The baseline Contact mobile CLS was approximately 0.000005 and the other baseline CLS readings were zero. The final runs measured zero CLS on all six pages in both presets. The application has no field INP measurements. PageSpeed Insights and Search Console can provide field data after deployment once sufficient usage is available.

Local evidence is saved in the ignored `review/seo/baseline/` and `review/seo/final/` directories. The technical browser audits are in `review/seo/baseline-technical.json` and `review/seo/production-technical.json`.

## Test results

- `npm run lint`, `npm run build`, and `npm run typecheck` passed. Next.js produced static HTML for the five primary routes and a statically generated KKOG case study.
- `npm run test:seo` passed all three groups against the production-mode build and a separate preview build. The preview had `VERCEL_ENV=preview` and an explicit self-hosting index opt-in for the test; the preview still emitted noindex and an empty sitemap. Production emitted no noindex header. There was no pre-existing automated test script in the package.
- The browser audit found zero broken internal HTTP links, zero broken displayed images, and zero axe violations for the checked rules on all six routes at 375 px. Browser interaction checks passed at 375, 768, 1024 and 1440 px for navigation, the carousel, the gallery and the quote preset, with no page errors or console errors.
- A separate production fixture verified that a test verification token appears only in production. A browser-intercepted Google tag verified canonical-origin gating, opt-in consent, one page view per navigation, query-free analytics payloads, contact and project events, exclusion of form values, and withdrawal. The preview fixture loaded no analytics. No fixture measurement ID, verification token or Google tag request left the local test setup.
- Compared with the baseline, the production crawl had the same six HTTP 200 routes and working 404, with one absolute canonical per route and no duplicate titles, descriptions or conflicting robots tags.

## Follow-ups and outstanding company information

- Approve genuine KKOG, company, and worksite images. Supply the KKOG status and dates only if cleared for publication.
- Confirm the exact office address and map pin, company email, business hours and any official social profiles. The website uses the supplied telephone numbers and treats Kicukiro as the office area.
- Confirm service offerings and company copy before expanding the service keyword strategy. Obtain approval for the CIO statement before enabling it publicly.
- Confirm the canonical hostname and production DNS and HTTPS setup. Verify Search Console and Bing after launch, validate the public URLs with external tools, and monitor actual PageSpeed field data when available.
- GA4 is optional. Set a genuine measurement ID and complete consent, stream and privacy setup before enabling it. A local simulated tag can verify the application event flow. Delivery to a live GA4 property remains a post-launch check. There is no enquiry submission backend or conversion event.

Follow the [SEO launch checklist](SEO-LAUNCH-CHECKLIST.md) for deployment and verification.
