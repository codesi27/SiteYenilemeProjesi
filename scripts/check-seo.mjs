import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import ts from "typescript";

const source = await readFile("src/seo.ts", "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
const { isValidContactPhone, pages } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);
for (const phone of ["0532 386 00 57", "+90 532 386 00 57", "0090 532 386 00 57", "5323860057", "0282 123 45 67"]) {
  assert.equal(isValidContactPhone(phone), true, `Valid phone: ${phone}`);
}
for (const phone of ["", "123", "abc05323860057", "0532386005", "053238600577", "+44 1234 567890", "0005323860057"]) {
  assert.equal(isValidContactPhone(phone), false, `Invalid phone: ${phone}`);
}
console.log("PASS contact validation: local, +90, 0090 and invalid phone cases");

// Run after pnpm build. Checks actual deployable HTML, not just client metadata.
const origin = "https://www.asyapii.com";
const sitemap = await readFile("dist/sitemap.xml", "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]));
const paths = sitemapUrls.map((url) => url.pathname);
for (const url of sitemapUrls) assert.equal(url.href, `${origin}${url.pathname}`, `${url}: canonical sitemap origin and URL`);
assert.equal(paths.length, 17, "Expected 17 indexable routes");
assert.equal(new Set(paths).size, paths.length, "Duplicate sitemap route");
const htmlByPath = new Map();
const titles = new Set();
const descriptions = new Set();
const decodeAttribute = (value) => value.replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("&#39;", "'").replaceAll("&quot;", '"');
const apacheRules = [...(await readFile("dist/.htaccess", "utf8")).matchAll(/^RewriteRule (\S+) (\S+) \[([^\]]+)\]$/gm)]
  .map(([, pattern, target, flags]) => ({ pattern: new RegExp(pattern), target, flags: flags.split(",") }));
const vercel = JSON.parse(await readFile("vercel.json", "utf8"));
assert.equal(vercel.outputDirectory, "dist");
assert.equal(vercel.buildCommand, "pnpm build");
assert.equal(vercel.cleanUrls, undefined, "Keep explicit 301s ahead of clean URL normalization");
assert.equal(vercel.trailingSlash, undefined, "Keep explicit 301s instead of automatic 308s");
const vercelRules = vercel.routes.map((route) => ({ ...route, pattern: new RegExp(route.src) }));
function vercelRoute(path) {
  const route = vercelRules.find(({ pattern }) => pattern.test(path));
  if (!route) return undefined;
  const target = route.headers?.Location ?? route.dest;
  return { status: route.status, target: path.replace(route.pattern, target) };
}
assert.deepEqual(vercelRoute("/index.html"), { status: 301, target: "/" });
for (const passthrough of ["/", "/sitemap.xml", "/robots.txt", "/404.html", "/assets/example.js", "/rehber/bilinmeyen.html", "/rehber/bilinmeyen/"]) {
  assert.equal(vercelRoute(passthrough), undefined, `${passthrough}: native filesystem or 404 handling`);
}
for (const path of paths) {
  const html = await readFile(join("dist", path === "/" ? "index.html" : `${path.slice(1)}.html`), "utf8");
  htmlByPath.set(path, html);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${path}: one H1`);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), `${path}: unique title`);
  assert.ok(description && !descriptions.has(description), `${path}: unique description`);
  titles.add(title);
  descriptions.add(description);
  assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), `${path}: canonical`);
  assert.ok(!html.includes("noindex"), `${path}: indexable`);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)?.[1] || "null");
  assert.ok(Array.isArray(graph), `${path}: JSON-LD`);
  const business = graph.find((node) => node["@id"] === `${origin}/#business`);
  assert.equal(business.name, "AS YAPI PVC & Cam Kapı ve Pencere Sistemleri");
  assert.deepEqual(business.telephone, ["+905323860057", "+905322713059"]);
  assert.ok(business["@type"].includes("Organization"));
  assert.equal(business.openingHoursSpecification.opens, "07:00");
  assert.equal(business.openingHoursSpecification.closes, "00:00");
  assert.equal(business.openingHoursSpecification.dayOfWeek.length, 7);
  assert.ok(html.includes("07.00 – 24.00") && !/22[:.]00/.test(html), `${path}: current visible hours`);
  assert.equal(business.address.streetAddress, "Reşadiye Mah. Fevzi Çakmak Cad. Avcı Apt. No:71/7");
  assert.equal(business.address.addressLocality, "Çorlu");
  assert.equal((html.match(/<title>/g) || []).length, 1);
  assert.equal((html.match(/<link rel="canonical"/g) || []).length, 1);
  assert.equal((html.match(/<meta name="description"/g) || []).length, 1);
  assert.ok(html.includes('lang="tr"'), `${path}: Turkish document`);
  assert.ok(html.includes('aria-label="Hızlı iletişim"'), `${path}: mobile contact actions`);
  assert.ok(html.indexOf('href="tel:+905323860057"') < html.indexOf('href="tel:+905322713059"'), `${path}: primary first`);
  let headingLevel = 0;
  for (const heading of html.matchAll(/<h([1-6])\b/g)) {
    const next = Number(heading[1]);
    assert.ok(next <= headingLevel + 1, `${path}: heading hierarchy H${headingLevel} to H${next}`);
    headingLevel = next;
  }
  assert.ok(html.includes(`property="og:url" content="${origin}${path}"`));
  assert.equal(decodeAttribute(html.match(/property="og:title" content="([^"]+)"/)?.[1] || ""), decodeAttribute(title));
  assert.ok(html.includes(`property="og:type" content="${path.startsWith("/rehber/") ? "article" : "website"}"`));
  assert.ok(!html.includes('"aggregateRating"') && !html.includes('"@type":"Review"'), "No invented ratings");
  for (const match of html.matchAll(/href="tel:([^"]+)"/g)) {
    assert.ok(["+905323860057", "+905322713059"].includes(match[1]), `${path}: phone`);
  }
  assert.ok(html.includes('href="tel:+905323860057"') && html.includes('href="tel:+905322713059"'), `${path}: both phones`);
  const whatsappLinks = [...html.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)];
  assert.ok(whatsappLinks.length > 0, `${path}: WhatsApp link exists`);
  for (const match of whatsappLinks) {
    const url = new URL(decodeAttribute(match[1]));
    assert.equal(url.pathname, "/905323860057");
    assert.equal(url.searchParams.get("text"), "Merhaba, AS YAPI'dan hizmetleriniz hakkında bilgi ve fiyat almak istiyorum.", `${path}: WhatsApp message`);
  }
  for (const image of html.matchAll(/<img\b[^>]*>/g)) {
    assert.ok(/alt="[^"]+"/.test(image[0]), `${path}: image alt`);
    assert.ok(/width="\d+"/.test(image[0]) && /height="\d+"/.test(image[0]), `${path}: image dimensions`);
    const src = image[0].match(/src="([^"]+)"/)?.[1];
    assert.ok(src?.startsWith("/images/uygulamalar/") && src.endsWith(".webp"), `${path}: real WebP asset`);
    assert.ok((await stat(join("dist", src))).isFile(), `${path}: image exists`);
  }
  if (path !== "/") {
    assert.deepEqual(vercelRoute(path), { status: undefined, target: `${path}.html` }, `${path}: Vercel rewrite to the built file`);
    for (const variant of [`${path}.html`, `${path}/`]) {
      assert.deepEqual(vercelRoute(variant), { status: 301, target: path }, `${variant}: Vercel 301`);
    }
    const matchRule = (request, flag) => apacheRules.find(({ pattern, flags, target }) =>
      flags.includes(flag) && (flag !== "R=301" || target.startsWith("/")) && pattern.test(request),
    );
    const slug = path.slice(1);
    const internal = matchRule(slug, "END");
    assert.ok(internal, `${path}: packaged Apache internal rewrite`);
    assert.equal(slug.replace(internal.pattern, internal.target), `${slug}.html`, `${path}: rewrite destination`);
    for (const variant of [`${slug}/`, `${slug}.html`]) {
      const redirect = matchRule(variant, "R=301");
      assert.ok(redirect, `${variant}: packaged permanent redirect`);
      assert.equal(variant.replace(redirect.pattern, redirect.target), path);
    }
    assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList"), `${path}: breadcrumbs`);
    assert.ok(graph.some((node) => node["@type"] === (path.startsWith("/rehber/") ? "Article" : "Service")), `${path}: page schema`);
  }
  console.log(`PASS ${path}: metadata, H1–H3, schema, contact, hours, images`);
}
for (const [path, html] of htmlByPath) {
  for (const link of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    if (!link[1].startsWith("/") && !link[1].startsWith("#")) continue;
    const url = new URL(decodeAttribute(link[1]), `${origin}${path}`);
    assert.ok(htmlByPath.has(url.pathname), `${path}: unknown route ${url.pathname}`);
    if (url.hash) {
      assert.ok(htmlByPath.get(url.pathname).includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${path}: broken anchor ${url.hash}`);
    }
  }
}
const photos = {
  "corlu-siyah-profilli-cam-bolme.webp": ["/cam-kapi", "/aluminyum-sistemleri"],
  "corlu-yesil-cephe-pvc-pencereler.webp": ["/pvc-kapi-pencere"],
  "corlu-desenli-cam-surgulu-dusakabin.webp": ["/dusakabin"],
  "corlu-is-yeri-cam-giris-kapisi.webp": ["/cam-kapi", "/aluminyum-sistemleri"],
  "corlu-siyah-profilli-pvc-cam-kapi.webp": ["/pvc-kapi-pencere", "/cam-kapi"],
};
for (const [file, services] of Object.entries(photos)) {
  for (const [path, html] of htmlByPath) {
    const tag = [...html.matchAll(/<img\b[^>]*>/g)].find(([img]) => img.includes(`/${file}"`))?.[0];
    assert.equal(Boolean(tag), path === "/" || services.includes(path), `${file}: gallery assignment on ${path}`);
    if (tag) assert.ok(tag.includes('loading="lazy"'), `${file}: lazy image`);
  }
}
for (const page of pages) {
  assert.ok(htmlByPath.get(page.path).includes(`href="/?hizmet=${page.path.slice(1)}#iletisim"`), `${page.path}: service-aware quote form`);
}
assert.ok(htmlByPath.get("/").includes("https://www.google.com/maps/search/?api=1&amp;query=Re%C5%9Fadiye+Mahallesi+Fevzi+%C3%87akmak+Caddesi+Avc%C4%B1+Apt+No+71%2F7+%C3%87orlu+Tekirda%C4%9F"), "Original Google Maps URL preserved");
const notFound = await readFile("dist/404.html", "utf8");
assert.ok(notFound.includes('content="noindex, follow"') && !notFound.includes('rel="canonical"'));
const robots = await readFile("dist/robots.txt", "utf8");
assert.ok(robots.includes(`${origin}/sitemap.xml`) && robots.includes("Allow: /") && !robots.includes("Disallow: /"));
for (const file of ["src/App.tsx", "src/seo.ts", "SEO-DEPLOYMENT.md"]) {
  assert.ok(!/22[:.]00/.test(await readFile(file, "utf8")), `${file}: no old hours`);
}
console.log("SEO checks passed: 17 routes, canonical URLs, static Vercel and Apache rule coverage, metadata, schema, map, contact links and forms, photo placement, internal links, 404 and robots.");
