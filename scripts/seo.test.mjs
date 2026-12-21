import assert from "node:assert/strict";
import { test } from "node:test";

const base = new URL(process.env.SEO_TEST_BASE_URL || "http://127.0.0.1:4201");
const canonicalOrigin = new URL(process.env.SEO_TEST_CANONICAL_ORIGIN || "https://www.belrwacam.com").origin;
const indexable = process.env.SEO_TEST_INDEXABLE !== "false";
const requiredPaths = ["/", "/about", "/services", "/projects", "/contact", "/projects/kkog-rwanda"];
const headers = { "User-Agent": "Twitterbot" };

function fetchRoute(path) {
  return fetch(new URL(path, base), { headers, redirect: "manual" });
}

function attribute(tag, name) {
  return tag.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`, "i"))?.[1];
}

function meta(html, key) {
  return [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map(([tag]) => tag)
    .filter(tag => [attribute(tag, "name"), attribute(tag, "property")].includes(key))
    .map(tag => attribute(tag, "content"));
}

function ldNodes(html) {
  return [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
    .flatMap(([, body]) => {
      const parsed = JSON.parse(body);
      assert.equal(parsed["@context"], "https://schema.org");
      return parsed["@graph"] ?? [parsed];
    });
}

function single(list, label) {
  assert.equal(list.length, 1, label);
  assert.ok(list[0]?.trim(), label);
  return list[0];
}

test("canonical sitemap and crawler instructions", async () => {
  const sitemap = await fetchRoute("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.headers.get("content-type"), /xml/);
  const xml = await sitemap.text();
  assert.match(xml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.match(xml, /<\/urlset>\s*$/);
  assert.doesNotMatch(xml, /<(priority|changefreq)>/);
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, location]) => new URL(location));
  const paths = urls.map(url => url.pathname);
  assert.equal(new Set(paths).size, paths.length);
  if (indexable) {
    assert.ok(requiredPaths.every(path => paths.includes(path)));
    for (const url of urls) {
      assert.equal(url.origin, canonicalOrigin);
      assert.equal(url.search, "");
      assert.equal(url.hash, "");
      assert.ok(url.pathname === "/" || !url.pathname.endsWith("/"));
      assert.equal((await fetchRoute(url.pathname)).status, 200);
    }
  } else {
    assert.deepEqual(urls, []);
  }

  const robots = await fetchRoute("/robots.txt");
  assert.equal(robots.status, 200);
  const instructions = await robots.text();
  assert.match(instructions, /Allow: \//);
  assert.doesNotMatch(instructions, /Disallow: \//);
  if (indexable) assert.ok(instructions.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`));
  else assert.doesNotMatch(instructions, /Sitemap:/i);
});

test("prerendered pages, unique metadata, sharing assets and structured data", async () => {
  const titles = new Set();
  const descriptions = new Set();
  const checkedShares = new Set();

  for (const path of requiredPaths) {
    const response = await fetchRoute(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    const expectedUrl = new URL(path, canonicalOrigin).href;
    const title = single([...html.matchAll(/<title>([^<]+)<\/title>/gi)].map(match => match[1]), `${path} title`);
    const description = single(meta(html, "description"), `${path} description`);
    assert.ok(!titles.has(title), `${path} duplicate title`);
    assert.ok(!descriptions.has(description), `${path} duplicate description`);
    titles.add(title);
    descriptions.add(description);

    if (["/", "/about", "/services", "/contact"].includes(path)) {
      assert.match(title, /Belgium/, path);
    }
    if (path !== "/projects/kkog-rwanda") {
      assert.match(description, /Belgium, Rwanda and Cameroon/, path);
    }
    if (path === "/about") {
      assert.match(html, /Our name brings together Belgium, Rwanda and Cameroun/);
    }
    assert.match(html, /href="tel:\+32488360074"/, path);
    assert.match(html, /href="mailto:belrwacam@gmail\.com"/, path);
    assert.doesNotMatch(html, /href="tel:\+250788445473"/, path);
    const floatingChat = html.match(/<a\b[^>]*class="floating-whatsapp"[^>]*>/)?.[0];
    assert.ok(floatingChat, `${path} floating WhatsApp link`);
    const chatUrl = new URL(attribute(floatingChat, "href"));
    assert.equal(chatUrl.origin, "https://wa.me");
    assert.equal(chatUrl.pathname, "/250785359443");
    assert.match(chatUrl.searchParams.get("text"), /^Hello BELRWACAM, I would like to discuss a construction project\./);
    if (path === "/contact") {
      assert.match(description, /Rue sous le Château 49B, 4821 Andrimont, Belgium/);
      assert.match(html, /<address>[^]*?Rue sous le Château 49B[^]*?4821 Andrimont[^]*?Belgique[^]*?<\/address>/);
      const mapLink = html.match(/href="(https:\/\/www\.google\.com\/maps\/search\/[^"<>]+)"/)?.[1];
      assert.ok(mapLink, "office map search link");
      const map = new URL(mapLink.replaceAll("&amp;", "&"));
      assert.equal(map.searchParams.get("api"), "1");
      assert.equal(map.searchParams.get("query"), "Rue sous le Château 49B, 4821 Andrimont, Belgique");
    }

    const canonicals = [...html.matchAll(/<link\b[^>]*>/gi)]
      .map(([tag]) => tag)
      .filter(tag => attribute(tag, "rel") === "canonical")
      .map(tag => attribute(tag, "href"));
    assert.equal(new URL(single(canonicals, path)).href, expectedUrl);
    assert.equal(new URL(single(meta(html, "og:url"), path)).href, expectedUrl);
    assert.equal(single(meta(html, "og:title"), path), title);
    assert.equal(single(meta(html, "og:description"), path), description);
    assert.equal(single(meta(html, "twitter:title"), path), title);
    assert.equal(single(meta(html, "twitter:description"), path), description);
    assert.equal(single(meta(html, "twitter:card"), path), "summary_large_image");
    const share = new URL(single(meta(html, "og:image"), path));
    assert.equal(share.origin, canonicalOrigin);
    assert.equal(single(meta(html, "twitter:image"), path), share.href);
    assert.equal(single(meta(html, "og:image:width"), path), "1200");
    assert.equal(single(meta(html, "og:image:height"), path), "630");
    single(meta(html, "og:image:alt"), path);
    if (!checkedShares.has(share.href)) {
      const image = await fetchRoute(share.pathname);
      assert.equal(image.status, 200, share.pathname);
      assert.match(image.headers.get("content-type"), /image\//);
      await image.body?.cancel();
      checkedShares.add(share.href);
    }
    const robots = single(meta(html, "robots"), path);
    assert.equal(/\bnoindex\b/i.test(robots), !indexable, path);
    assert.equal(/\bnoindex\b/i.test(response.headers.get("x-robots-tag") ?? ""), !indexable, path);
    assert.equal([...html.matchAll(/<h1(?:\s|>)/gi)].length, 1, path);
    assert.match(html, /<main\b[^>]*>[\s\S]*?<h1\b/i);

    const schema = ldNodes(html);
    const org = schema.find(node => Array.isArray(node["@type"]) && node["@type"].includes("Organization"));
    assert.equal(org?.["@id"], `${canonicalOrigin}/#organization`);
    assert.equal(org?.name, "BELRWACAM Ltd");
    assert.deepEqual(org?.address, {
      "@type": "PostalAddress",
      streetAddress: "Rue sous le Château 49B",
      postalCode: "4821",
      addressLocality: "Andrimont",
      addressCountry: "BE",
    });
    assert.deepEqual(org?.areaServed?.map(area => area.name).sort(), ["Belgium", "Cameroon", "Rwanda"]);
    assert.deepEqual(org?.telephone, ["+32488360074", "+250785924550"]);
    assert.equal(org?.email, "belrwacam@gmail.com");
    const site = schema.find(node => node["@type"] === "WebSite");
    assert.equal(site?.publisher?.["@id"], org["@id"]);
    if (path !== "/") {
      const breadcrumb = schema.find(node => node["@type"] === "BreadcrumbList");
      assert.match(html, /aria-label="Breadcrumb"/);
      assert.equal(breadcrumb?.itemListElement?.[0]?.item, `${canonicalOrigin}/`);
      assert.equal(breadcrumb?.itemListElement?.at(-1)?.item, expectedUrl);
    }
    if (path === "/projects/kkog-rwanda") {
      const project = schema.find(node => node["@type"] === "WebPage");
      assert.equal(project?.url, expectedUrl);
      assert.equal(project?.publisher?.["@id"], org["@id"]);
      assert.match(project?.about?.name, /Musanze District, Rwanda$/);
      assert.match(html, /KKOG Rwanda Warehouse Construction/);
    }
  }
});

test("errors, canonical redirects and the enquiry query", async () => {
  const missing = await fetchRoute("/seo-test-nonexistent-url");
  assert.equal(missing.status, 404);
  const html = await missing.text();
  assert.match(html, /Page not found/i);
  assert.match([missing.headers.get("x-robots-tag"), ...meta(html, "robots")].join(" "), /noindex/);
  assert.doesNotMatch(html, /rel="canonical"/);

  const slash = await fetchRoute("/services/");
  assert.equal(slash.status, 308);
  const location = new URL(slash.headers.get("location"), base);
  assert.equal(location.origin, base.origin);
  assert.equal(location.pathname, "/services");
  assert.equal((await fetchRoute(location.pathname)).status, 200);

  const enquiry = await fetchRoute("/contact?enquiry=quotation");
  assert.equal(enquiry.status, 200);
  const enquiryHtml = await enquiry.text();
  assert.ok(enquiryHtml.includes(`rel="canonical" href="${canonicalOrigin}/contact"`));
});
