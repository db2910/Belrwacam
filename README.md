# BELRWACAM Ltd

A corporate website for a construction company based in Andrimont, Belgium, and operating in Belgium and Rwanda. The five primary pages and the KKOG Rwanda case study are prerendered by Next.js. Vercel can serve the site and optimize its local images using the standard Next.js integration.

## Development

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The Next.js build and development server fetch Inter through `next/font/google` when compiling. The deployed site serves the font locally.

```sh
npm run lint
npm run build
npm run typecheck
npm start
```

Run the type check after a build or development run to include the generated Next.js route types.

## Update company content

- Edit `src/data/company.ts` for the company name, descriptions, navigation, logo, office details, contact information, social links, canonical domain and site imagery.
- The two telephone numbers are taken from the supplied BELRWACAM logo. To update them, set `contact.phone` and `contact.alternatePhone` with a display label and an international number. A configured email uses `mailto:` and WhatsApp uses the international digits. Enter WhatsApp only once that channel is confirmed. Add a verified Google Maps place link in `location.mapUrl` and hours in `contact.hours` if available.
- Replace the proposed mission, vision and approach copy, then set `directionStatus` and `approachStatus` to `"confirmed"` as each is approved.
- Edit `company.approach`, `company.constructionSteps`, `company.values` and `company.qualityAndSafety` for the homepage and About Us. Set `valuesStatus` to `"confirmed"` after the values are approved.
- Edit `company.heroSlides` for up to three homepage slides, `company.sectors` for sectors supported by confirmed work, and `company.faqs` for homepage questions and answers.
- Edit `src/data/services.ts` to manage service summaries, detailed overviews and activities. Use unique IDs because the homepage links to the service sections by ID. Set the service content to `"confirmed"` after it has been approved.
- Clement Kanyemera’s portrait, designation and proposed statement are in `company.cio`. Development shows the draft for review. Production displays the portrait and designation and withholds the statement while `messageStatus` is `"pending-approval"`. Set it to `"approved"` once cleared. For an isolated local production preview, build with `SHOW_DRAFT_CIO=true` and unset the variable afterward.
- Structured data is assembled in `src/lib/structured-data.ts` from the company, service and project configuration. Leave unverified addresses, identifiers, hours and social profiles out of the configuration.

## Enquiry form preview

The contact form validates required fields and email format in the browser. After validation it keeps the entries visible and explains that the enquiry has not been sent. It makes no submission request and does not persist field values. Enquiry options are configured in `enquiryTypes` in `src/data/company.ts`. The **Request a Quote** links open the form with **Request a quotation** selected. Without JavaScript, visitors can use the office location link and listed telephone numbers.

Email service integration is future work. The client-side handler in `src/components/sections/enquiry-form.tsx` is the entry point for adding an approved submission flow. The map link searches for the full postal address in Andrimont until a verified Google Maps listing is available.

## Motion and gallery

Motion for React adds short hero and scroll entrances through `src/components/ui/reveal.tsx`. The homepage carousel includes manual controls and a pause control. Automatic cycling stops for reduced-motion users. Page content is visible in the prerendered HTML. CSS handles image and link hover effects, the sticky header, the animated FAQ, the mobile menu and the gallery dialog.

Add approved photographs and optional captions to a project’s `gallery` array. The first item is featured above the grid. The full-screen lightbox supports previous and next controls, left and right arrow keys, a position indicator, Escape to close and focus restoration to the selected image.

## Replace photographs and branding

Save replacement files under `public/images`. The web path starts at `/images/`, without the `public` prefix. Update the relevant `src` and `alt` values in the data files. Use a concise description of what the photograph shows. The optional `position` field sets the CSS crop position, for example `"center 35%"`. The files already have locally hosted previews. The following locations keep replacements organized.

| Asset | Suggested location | Configuration |
| --- | --- | --- |
| BELRWACAM logo | `public/images/logo.jpeg` (original), `public/images/branding/belrwacam-logo.webp` (web copy) | `company.brand.logo` |
| Homepage and interior banners | `public/images/home/hero.jpg` | `company.imagery` |
| Company photography | `public/images/about/company.jpg` | `company.imagery.company` |
| Site coordination photography | `public/images/about/site-coordination.jpg` | `company.imagery.coordination` |
| CIO portrait | `public/images/clement.jpeg` (original), `public/images/about/clement-kanyemera-belrwacam-cio.webp` (web copy) | `company.cio.portrait` |
| Service photography | `public/images/services/` | Each service’s `image` |
| Approved KKOG cover | `public/images/projects/kkog/cover.jpg` | `featuredProject.cover` |
| Approved KKOG gallery | `public/images/projects/kkog/gallery-01.jpg`, `gallery-02.jpg`, and so on | `featuredProject.gallery` |
| KKOG client logo | `public/images/projects/kkog/KKOG logo.png` | `featuredProject.clientLogo` |
| Approved favicon | `src/app/icon.png` | Next.js file convention |

The favicon and cropped web copy use the supplied monochrome BELRWACAM logo. The original stays in place. The charcoal and silver palette is defined by `--brand`, `--brand-deep`, `--brand-muted` and the accent tokens in `src/app/globals.css`. When replacing a licensed stock photo with a company photograph, update its `provenance` from `"stock"` to `"company"` and update the captions or credits.

## Add a project

Add a typed entry to `projects` in `src/data/projects.ts` with a unique slug, title, client, description, overview, grouped scope, cover and gallery. Contractor, project type, category, location and status appear when supplied. The portfolio, case study route and sitemap update on the next build. KKOG’s project facts and scope are supplied by the company. The current cover and gallery show other warehouse sites. Replace them with approved KKOG originals when available, write captions describing each image, and set their `provenance` to `"company"`.

## Deploy to Vercel and connect the domain

1. Push `main` to the company’s GitHub repository once approved. In Vercel choose **Add New → Project**, import the repository, select the Next.js preset and deploy. The project uses standard Next.js defaults and needs no application environment variables. Review the preview before making the site public. [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs)
2. Confirm the preferred public hostname and update `company.siteUrl` if needed. It currently uses `https://www.belrwacam.com`. This value drives canonical URLs, Open Graph URLs, the sitemap and robots.txt.
3. In Vercel open **Settings → Domains**. Add `belrwacam.com` and `www.belrwacam.com`, then configure the alternate hostname to redirect to the canonical one. Copy the DNS records Vercel shows for this project. [Vercel custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
4. If Namecheap manages the DNS, open **Domain List → Manage → Advanced DNS → Host Records**. Configure the apex `@` and `www` with the records and exact targets provided by Vercel. Keep existing email and verification records in place. If the domain uses another DNS provider, edit the records at that provider. [Namecheap DNS records](https://www.namecheap.com/support/knowledgebase/article.aspx/319/2237/how-can-i-set-up-an-a-address-record-for-my-domain/)
5. Wait for Vercel to verify DNS and issue HTTPS certificates. Check both hostnames, the redirect and the canonical URL.

## Search, sharing and analytics

- Keep the preferred HTTPS origin in `company.siteUrl`. Primary page titles and descriptions are in `src/data/seo.ts`, and project-specific metadata lives in the project record. Update share cards and their dimensions together. The KKOG social card uses supplied logos until there is an approved photograph of the actual warehouse.
- Verify that Vercel exposes `VERCEL_ENV` to builds. Vercel production emits indexable pages and the canonical sitemap. Previews and local builds emit noindex metadata and an HTTP `X-Robots-Tag`, and their sitemap is empty. For non-Vercel production, set `SEO_INDEXABLE=true` at build and start time. A Vercel preview value takes precedence over that flag. [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables)
- Use DNS TXT verification for the Search Console Domain property. `GOOGLE_SITE_VERIFICATION` is optional for URL-prefix HTML verification. See the [SEO launch checklist](docs/SEO-LAUNCH-CHECKLIST.md) for verification, submission, local listings and monitoring.
- To enable GA4, set `NEXT_PUBLIC_GA_MEASUREMENT_ID` in the indexable production build. The tag starts only on the canonical browser origin after a visitor chooses **Allow analytics**. Use **Analytics preferences** to change the choice. Turn off Enhanced Measurement on the dedicated GA4 stream. The app records page views, project detail views and contact link clicks with a query-free page URL. It sends no contact form values or lead conversion from local form validation. See [.env.example](.env.example) and the [launch checklist](docs/SEO-LAUNCH-CHECKLIST.md).
- Run `npm run test:seo` against an indexable production-mode server at `http://127.0.0.1:4201`, or set `SEO_TEST_BASE_URL` for a different host. Use `SEO_TEST_INDEXABLE=false` for a preview run. `SEO_TEST_CANONICAL_ORIGIN` defaults to `https://www.belrwacam.com`. In PowerShell, use `npm.cmd` for these commands when needed.
- If you publish a new project, its canonical route enters the sitemap automatically. Set `indexable: false` to exclude a project, or provide an actual content modification date in `lastModified` when known.

## Content awaiting confirmation

- Genuine company and KKOG construction photography.
- Official email and verified Google Maps listing, plus WhatsApp, hours and social links if applicable.
- Company overview, mission, vision, approach and service descriptions.
- Approval of the CIO statement about technology, innovation, operational efficiency, construction quality and future direction.
- KKOG project status if cleared for publication.
- Preferred canonical hostname.

### Temporary photograph credits

The local preview photos are available under the [Pexels license](https://www.pexels.com/license/).

| File under `public/images` | Photographer and source |
| --- | --- |
| `home/hero.jpg` | [Mike van Schoonderwalt](https://www.pexels.com/photo/construction-crane-on-a-building-site-5505125/) |
| `about/company.jpg` | [Harrun Muhammad](https://www.pexels.com/fr-fr/photo/une-equipe-d-ingenieurs-examine-les-plans-de-construction-37198880/) |
| `about/site-coordination.jpg` | [Boris Hamer](https://www.pexels.com/photo/two-workers-at-a-construction-site-14367425/) |
| `services/building.jpg` | [Mike van Schoonderwalt](https://www.pexels.com/photo/construction-site-with-cranes-5505119/) |
| `services/civil.jpg` | [Soft__Work__](https://www.pexels.com/photo/construction-workers-at-roadwork-site-with-machinery-31674013/) |
| `services/renovation.jpg` | [Ksenia Chernaya](https://www.pexels.com/photo/handyman-installing-window-frame-with-drill-in-house-5691544/) |
| `services/management.jpg` | [Mikael Blomkvist](https://www.pexels.com/photo/man-and-woman-working-in-a-construction-site-8961026/) |
| `projects/kkog/warehouse-interior.webp` | [Andrea Piacquadio](https://www.pexels.com/photo/modern-interior-of-spacious-empty-warehouse-3831826/) |
| `projects/kkog/steel-framework.webp` | [Stacey Koenitz](https://www.pexels.com/photo/photo-of-a-metal-construction-in-an-industrial-building-8377792/) |
| `projects/kkog/metal-frame.webp` | [Phát Võ](https://www.pexels.com/photo/large-metal-canopy-13261149/) |
| `projects/kkog/unfinished-structure.webp` | [Strange Happenings](https://www.pexels.com/photo/interior-view-of-construction-site-building-35496413/) |
| `projects/kkog/industrial-floor.webp` | [Pixabay on Pexels](https://www.pexels.com/photo/empty-concrete-building-236705/) |
| `projects/kkog/illustrative-cover.jpg` (retired) | [Sergei Skrynnik](https://www.pexels.com/photo/a-group-of-people-with-hard-hats-working-on-a-structure-with-wooden-fence-12032980/) |
