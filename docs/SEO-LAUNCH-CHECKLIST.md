# BELRWACAM SEO launch checklist

## 1. Domain and HTTPS

- In Vercel, add `belrwacam.com` and `www.belrwacam.com` to the production project. Keep `https://www.belrwacam.com` as `company.siteUrl` unless the preferred domain changes. Enable Vercel system environment variables so the production build receives `VERCEL_ENV=production`. [Vercel custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain) · [Vercel system variables](https://vercel.com/docs/environment-variables/system-environment-variables)
- Enter the records Vercel assigns at the authoritative DNS provider. Keep mail and existing verification records intact. If Namecheap manages the DNS, use **Domain List → Manage → Advanced DNS → Host Records**. [Namecheap DNS setup](https://www.namecheap.com/support/knowledgebase/article.aspx/319/2237/how-can-i-set-up-an-a-address-record-for-my-domain/)
- Configure Vercel to redirect the apex to the preferred `www` hostname permanently. From a browser or an HTTP client, check that HTTP upgrades to HTTPS and that the apex redirect preserves the path and query. Confirm valid certificates, a final HTTP 200 for the homepage and the case study, and HTTP 404 for an unknown URL.
- Inspect the final homepage and contact quote URL. Both should have one canonical tag pointing at the appropriate HTTPS page on `www`, with the enquiry query omitted. Confirm the public pages emit `index, follow` and have no `X-Robots-Tag: noindex`. Inspect a preview separately for its `noindex` response. [Google guidance on noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

## 2. Google Search Console and sitemap

1. Open Google Search Console, add a **Domain** property for `belrwacam.com`, and copy the TXT record from the ownership flow. [Search Console ownership verification](https://support.google.com/webmasters/answer/9008080)
2. Add the TXT record at the authoritative DNS provider and verify ownership in Search Console once DNS has propagated. Keep the record in place. Optional HTML meta verification with `GOOGLE_SITE_VERIFICATION` is for a URL-prefix property.
3. Confirm `/robots.txt` points to `https://www.belrwacam.com/sitemap.xml` and that the sitemap returns valid XML with the HTTPS canonical routes. Submit `sitemap.xml` in **Sitemaps**. [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
4. Use **URL Inspection → Test live URL** on the homepage, About, Services, Projects, KKOG and Contact. Check that Google can fetch each page, indexing is allowed, and the declared canonical is correct. Use **Request indexing** for key pages when appropriate. [Google URL inspection guidance](https://developers.google.com/search/help/debug)

## 3. Google Business Profile

- Use the verified name **BELRWACAM Ltd**, choose the most accurate construction category, and enter the verified telephone and canonical website.
- Confirm the exact office and whether customers are received there during stated hours. Configure a storefront or service area according to actual operations and profile eligibility. Keep the Kicukiro address and service-area representation consistent across the listing and the site.
- Add confirmed hours, approved photographs, and genuine customer reviews. Make corrections in the central company configuration when the official business information changes. [Google Business Profile setup](https://support.google.com/business/answer/10514137) · [Business Profile representation guidelines](https://support.google.com/business/answer/3038177)

## 4. Optional Google Analytics 4

- Create a dedicated GA4 website data stream for production and set its measurement ID as `NEXT_PUBLIC_GA_MEASUREMENT_ID` for the production environment. Redeploy for the build-time setting. Keep analytics unset if the consent wording, privacy documentation, or stream settings are still under review.
- Turn off the web stream’s Enhanced Measurement for this implementation. The site sends its own page views and contact events, and automatic history and form interactions can duplicate reports or collect fields outside the site’s allowlist. Confirm the property’s data and advertising settings match the intended analytics use. [Google manual page-view guidance](https://developers.google.com/analytics/devguides/collection/ga4/views)
- On the public canonical hostname, verify that no Google tag request occurs before **Allow analytics**. After consent, use DebugView or Tag Assistant to verify one page view per navigation, a project detail event, and events for contact, quote and configured contact links. Check that URLs have no enquiry queries and that form values and validation outcomes are absent. Use **Decline analytics** to check that tracking stops. [Google Analytics privacy guidance](https://support.google.com/analytics/answer/6366371) · [Basic consent mode](https://developers.google.com/tag-platform/security/guides/consent)

## 5. Bing, performance and schema

- Add the canonical site in Bing Webmaster Tools, verify it through the provided DNS or verification method, and submit the same sitemap. Review Bing URL Inspection and Site Scan for the public pages. [Bing site verification](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b)
- Test the public Home, About, Services, Projects, KKOG and Contact pages in PageSpeed Insights on mobile and desktop. Check image delivery and the LCP element. Compare field LCP, INP and CLS once sufficient data is available. [PageSpeed Insights](https://pagespeed.web.dev/) · [Core Web Vitals](https://web.dev/articles/vitals)
- Validate the homepage, an interior page and the KKOG page by public URL in Schema.org Validator. Use Google Rich Results Test for supported types, including breadcrumbs. Review the actual rendered markup and resolve applicable errors. The KKOG case study uses `WebPage` markup. [Schema.org Validator](https://validator.schema.org/) · [Rich Results Test](https://search.google.com/test/rich-results)
- Check social preview rendering for the homepage and KKOG case study. Use the branded KKOG card until an approved photograph of that project is available.

## 6. Initial monitoring

- In the first days and weeks, review Search Console’s **Pages**, **Sitemaps**, and **Performance** reports. Inspect URLs showing an unexpected redirect, exclusion, or canonical selection. Confirm Search Console and Bing show the newly deployed URLs before drawing conclusions about search visibility.
- Watch the reported geography and branded queries as data becomes available. Record actual observations before changing page copy. Recheck canonical tags, noindex status, the sitemap, and links after any URL or deployment change. [Google Search debugging tools](https://developers.google.com/search/help/debug)
