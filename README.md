# BELRWACAM Ltd

A corporate website for a construction company based in Kicukiro, Kigali, Rwanda. The five primary pages and the KKOG Rwanda case study are prerendered by Next.js. Vercel can serve the site and optimize its local images using the standard Next.js integration.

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
- Set contact numbers with the display label and international number, for example `{ display: "...", international: "+250..." }` with the actual digits substituted. The telephone link uses `tel:`, the email link uses `mailto:` and the WhatsApp link uses the international digits. Enter WhatsApp only once that channel is confirmed. Add a verified Google Maps place link in `location.mapUrl` and hours in `contact.hours` if available.
- Replace the proposed mission, vision and approach copy, then set `directionStatus` and `approachStatus` to `"confirmed"` as each is approved.
- Edit `company.approach`, `company.constructionSteps`, `company.values` and `company.qualityAndSafety` for the homepage and About Us. Set `valuesStatus` to `"confirmed"` after the values are approved.
- Edit `src/data/services.ts` to manage service summaries, detailed overviews and activities. Use unique IDs because the homepage links to the service sections by ID. Set the service content to `"confirmed"` after it has been approved.
- In `company.cio`, add the approved full name, set `portrait` to the approved image with a descriptive alt, and add approved paragraphs to the `message` array. The statement displays once the name and message are populated. The role is already set to Chief Information Officer.
- Organization structured data lives in `src/app/layout.tsx`. Add any approved identifiers and contact fields there through the central company configuration.

## Enquiry form preview

The contact form validates required fields and email format in the browser. After validation it keeps the entries visible and explains that the enquiry has not been sent. It makes no submission request and does not persist field values. Enquiry options are configured in `enquiryTypes` in `src/data/company.ts`. Without JavaScript, visitors can use the office location link and any listed direct contact channels.

Email service integration is future work. The client-side handler in `src/components/sections/enquiry-form.tsx` is the entry point for adding an approved submission flow. The map link opens a search for Kicukiro until an exact office location is confirmed.

## Motion and gallery

Motion for React adds short hero and scroll entrances through `src/components/ui/reveal.tsx`. Page content is visible in the prerendered HTML. CSS handles image and link hover effects, the mobile menu and the gallery dialog. Both layers respect the browser’s reduced-motion setting.

Add approved photographs and optional captions to a project’s `gallery` array to enable thumbnails and the lightbox. The gallery supports previous and next controls, left and right arrow keys, Escape to close and focus restoration to the selected thumbnail.

## Replace photographs and branding

Save replacement files under `public/images`. The web path starts at `/images/`, without the `public` prefix. Update the relevant `src` and `alt` values in the data files. Use a concise description of what the photograph shows. The optional `position` field sets the CSS crop position, for example `"center 35%"`. The files already have locally hosted previews. The following locations keep replacements organized.

| Asset | Suggested location | Configuration |
| --- | --- | --- |
| Approved light and dark background logos | `public/images/branding/logo.png`, `public/images/branding/logo-light.png` | `company.brand.logo`, `company.brand.lightLogo` |
| Homepage and interior banners | `public/images/home/hero.jpg` | `company.imagery` |
| Company photography | `public/images/about/company.jpg` | `company.imagery.company` |
| Site coordination photography | `public/images/about/site-coordination.jpg` | `company.imagery.coordination` |
| CIO portrait, ideally 4:5 | `public/images/about/cio.jpg` | `company.cio.portrait` |
| Service photography | `public/images/services/` | Each service’s `image` |
| Approved KKOG cover | `public/images/projects/kkog/cover.jpg` | `featuredProject.cover` |
| Approved KKOG gallery | `public/images/projects/kkog/gallery-01.jpg`, `gallery-02.jpg`, and so on | `featuredProject.gallery` |
| Approved favicon | `src/app/icon.png` | Next.js file convention |

When replacing the logo, update `--brand`, `--brand-deep`, `--navy-muted` and the accent tokens in `src/app/globals.css` to match the approved palette, then check contrast. Set the corresponding `company.imagery.companyIsIllustrative` or `company.imagery.coordinationIsIllustrative` flag to `false` after replacing each photo.

## Add a project

Add a typed entry to the `projects` array in `src/data/projects.ts` with a unique URL slug, title, client, description, overview, scope, cover and gallery. Optional category, location and status appear once supplied. The portfolio, case study route and sitemap update on the next build. For KKOG, set `coverIsIllustrative` to `false` after replacing the cover with the approved photograph. Use only publication-approved project information and images.

## Deploy to Vercel and connect the domain

1. Push `main` to the company’s GitHub repository once approved. In Vercel choose **Add New → Project**, import the repository, select the Next.js preset and deploy. The project uses standard Next.js defaults and needs no application environment variables. Review the preview before making the site public. [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs)
2. Confirm the preferred public hostname and update `company.siteUrl` if needed. It currently uses `https://www.belrwacam.com`. This value drives canonical URLs, Open Graph URLs, the sitemap and robots.txt.
3. In Vercel open **Settings → Domains**. Add `belrwacam.com` and `www.belrwacam.com`, then configure the alternate hostname to redirect to the canonical one. Copy the DNS records Vercel shows for this project. [Vercel custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
4. If Namecheap manages the DNS, open **Domain List → Manage → Advanced DNS → Host Records**. Configure the apex `@` and `www` with the records and exact targets provided by Vercel. Keep existing email and verification records in place. If the domain uses another DNS provider, edit the records at that provider. [Namecheap DNS records](https://www.namecheap.com/support/knowledgebase/article.aspx/319/2237/how-can-i-set-up-an-a-address-record-for-my-domain/)
5. Wait for Vercel to verify DNS and issue HTTPS certificates. Check both hostnames, the redirect and the canonical URL.

## Content awaiting confirmation

- Approved logo and favicon, brand palette and company photography.
- Official phone and email, exact office location and map link, plus WhatsApp, hours and social links if applicable.
- Company overview, mission, vision, approach and service descriptions.
- CIO portrait, full name and approved statement about technology, innovation, operational efficiency, construction quality and future direction.
- KKOG overview, scope, approved cover and gallery, and any category, location or status cleared for publication.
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
| `projects/kkog/illustrative-cover.jpg` | [Sergei Skrynnik](https://www.pexels.com/photo/a-group-of-people-with-hard-hats-working-on-a-structure-with-wooden-fence-12032980/) |
