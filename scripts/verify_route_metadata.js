const assert = require("assert/strict");
const fs = require("fs");
const path = require("path");
const {
  renderRouteMetadata, readRouteRules, loadStandaloneModule,
} = require("./generate_route_aliases");

const root = path.join(__dirname, "..");
const source = path.join(root, "src");
const decode = (text) => text
  .replace(/&quot;/g, '"')
  .replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">")
  .replace(/&amp;/g, "&");
const attr = (tag, name) => {
  const match = tag.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  return match ? decode(match[1] ?? match[2] ?? match[3]) : undefined;
};
const getTag = (html, type, identity) => {
  const found = Array.from(html.matchAll(new RegExp(`<${type}\\b[^>]*>`, "gi")), ([tag]) => tag)
    .filter((tag) => Object.entries(identity).every(([key, val]) => attr(tag, key) === val));
  assert.equal(found.length, 1, `Expected exactly one ${type} tag for ${JSON.stringify(identity)}`);
  return found[0];
};

const verify = (html, meta, api) => {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
  assert.ok(head, "Missing head");
  assert.equal(attr(html.match(/<html\b[^>]*>/i)?.[0] ?? "", "lang"), meta.htmlLang);
  assert.equal(decode(head.match(/<title(?:\s[^>]*)?>([\s\S]*?)<\/title>/i)?.[1] ?? ""), meta.title);
  for (const [key, value] of [
    ["description", meta.description],
    ["twitter:title", meta.title],
    ["twitter:description", meta.description],
    ["twitter:image:alt", api.getImageAlt(meta.htmlLang)],
  ]) {
    assert.equal(attr(getTag(head, "meta", { name: key }), "content"), value);
  }
  for (const [key, value] of [
    ["og:title", meta.title], ["og:description", meta.description],
    ["og:url", api.getPageUrl(meta.path)], ["og:locale", meta.locale],
    ["og:locale:alternate", meta.locale === "en_US" ? "ko_KR" : "en_US"],
  ]) {
    assert.equal(attr(getTag(head, "meta", { property: key }), "content"), value);
  }
  assert.equal(attr(getTag(head, "link", { rel: "canonical" }), "href"), api.getPageUrl(meta.path));
  for (const [language, route] of Object.entries(api.getAlternatePaths(meta))) {
    assert.equal(attr(getTag(head, "link", { rel: "alternate", hreflang: language }), "href"), api.getPageUrl(route));
  }
};

const run = async () => {
  const [{ portfolioProjects }, base, seo] = await Promise.all([
    loadStandaloneModule(path.join(source, "content", "projects", "data.js")),
    loadStandaloneModule(path.join(source, "metadata.js")),
    loadStandaloneModule(path.join(source, "utils", "seoModel.js")),
  ]);
  const api = { ...base, ...seo };
  // Exercise HTML escaping and replacement independent of actual project strings.
  const fixture = '<html lang=ko><head><title>old</title><meta content="old" name="description"><link rel="canonical" href="old"></head><body><script src="/static/main.js"></script></body></html>';
  const example = { ...base.pageMetadata.en, title: 'Quote & <tag> $& "test"', description: 'A & B <test> "quote"' };
  const escaped = renderRouteMetadata(fixture, example, api);
  verify(escaped, example, api);
  assert.ok(escaped.includes('<body><script src="/static/main.js"></script></body>'));

  const { hidden, redirects } = readRouteRules();
  const bySlug = new Map(portfolioProjects.map((p) => [p.slug, p]));
  let checked = 0;
  for (const lang of ["ko", "en"]) {
    const prefix = lang === "en" ? ["en"] : [];
    verify(fs.readFileSync(path.join(root, "build", ...prefix, "index.html"), "utf8"), base.pageMetadata[lang], api);
    checked += 1;
    for (const slug of new Set([...bySlug.keys(), ...redirects.keys()])) {
      if (hidden.has(slug) || (redirects.get(slug) ?? slug) === "supporty") continue;
      const expectedProject = bySlug.get(redirects.get(slug) ?? slug);
      const html = fs.readFileSync(path.join(root, "build", ...prefix, "projects", slug, "index.html"), "utf8");
      verify(html, seo.buildSeoMetadata(lang, expectedProject, base.pageMetadata[lang]), api);
      checked += 1;
    }
  }
  console.log(`Validated ${checked} static localized metadata pages (excluded legacy route preserved).`);
};

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
