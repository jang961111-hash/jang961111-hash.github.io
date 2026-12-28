const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const buildDir = path.join(root, "build");
const buildIndexPath = path.join(buildDir, "index.html");
const sourceRoot = path.join(root, "src");
const projectsSourcePath = path.join(sourceRoot, "content", "projects", "data.js");
const selectorsSourcePath = path.join(sourceRoot, "content", "projects", "selectors.js");

const ensureFileExists = (filePath) => {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Required file not found: ${filePath}`);
  }
};

// The three repository modules are standalone ES modules; using explicit
// data URLs also works on Node 20 without changing CRA's package type.
const loadStandaloneModule = (filePath) => {
  ensureFileExists(filePath);
  const contents = fs.readFileSync(filePath);
  return import(`data:text/javascript;base64,${contents.toString("base64")}`);
};

const readRouteRules = () => {
  const source = fs.readFileSync(selectorsSourcePath, "utf8");
  const hiddenBlock = source.match(/hiddenSlugs\s*=\s*new Set\(\[([^\]]*)\]/);
  const hidden = new Set(
    hiddenBlock ? Array.from(hiddenBlock[1].matchAll(/"([^"]+)"/g), ([, slug]) => slug) : []
  );
  const redirectBlock = source.match(/slugRedirects\s*=\s*\{([^}]*)\}/);
  const redirects = new Map(
    redirectBlock
      ? Array.from(redirectBlock[1].matchAll(/"([^"]+)"\s*:\s*"([^"]+)"/g), ([, from, to]) => [from, to])
      : []
  );
  return { hidden, redirects };
};

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const readAttr = (tag, name) => {
  const match = tag.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  return match?.[1] ?? match?.[2] ?? match?.[3];
};

const serializeTag = (type, attrs) =>
  `<${type} ${Object.entries(attrs)
    .map(([name, value]) => `${name}="${escapeHtml(value)}"`)
    .join(" ")} />`;

const replaceOrInsert = (head, type, identity, attrs) => {
  const pattern = new RegExp(`<${type}\\b[^>]*>`, "gi");
  let found = false;
  const output = head.replace(pattern, (tag) => {
    if (!Object.entries(identity).every(([key, value]) => readAttr(tag, key) === value)) {
      return tag;
    }
    // A single descriptor per key: remove accidental duplicate matching tags.
    if (found) return "";
    found = true;
    return serializeTag(type, attrs);
  });
  return found ? output : output + serializeTag(type, attrs);
};

const renderRouteMetadata = (template, metadata, api) => {
  const currentUrl = api.getPageUrl(metadata.path);
  const alternatePaths = api.getAlternatePaths(metadata);
  return template
    .replace(/<html\b[^>]*>/i, (tag) => {
      if (readAttr(tag, "lang") !== undefined) {
        return tag.replace(/\blang\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i, `lang="${escapeHtml(metadata.htmlLang)}"`);
      }
      return tag.slice(0, -1) + ` lang="${escapeHtml(metadata.htmlLang)}">`;
    })
    .replace(/(<head\b[^>]*>)([\s\S]*?)(<\/head>)/i, (_, opening, rawHead, closing) => {
      let head = rawHead.replace(/<title(?:\s[^>]*)?>[\s\S]*?<\/title>/i, () => `<title>${escapeHtml(metadata.title)}</title>`);
      const metas = [
        ["name", "description", metadata.description],
        ["name", "keywords", metadata.keywords ?? ""],
        ["property", "og:title", metadata.title],
        ["property", "og:description", metadata.description],
        ["property", "og:locale", metadata.locale],
        ["property", "og:locale:alternate", metadata.locale === "en_US" ? "ko_KR" : "en_US"],
        ["property", "og:url", currentUrl],
        ["property", "og:image:alt", api.getImageAlt(metadata.htmlLang)],
        ["name", "twitter:title", metadata.title],
        ["name", "twitter:description", metadata.description],
        ["name", "twitter:image:alt", api.getImageAlt(metadata.htmlLang)],
      ];
      for (const [attribute, key, value] of metas) {
        const identity = { [attribute]: key };
        head = replaceOrInsert(head, "meta", identity, { ...identity, content: value });
      }
      head = replaceOrInsert(head, "link", { rel: "canonical" }, { rel: "canonical", href: currentUrl });
      for (const [language, target] of Object.entries(alternatePaths)) {
        const identity = { rel: "alternate", hreflang: language };
        head = replaceOrInsert(head, "link", identity, { ...identity, href: api.getPageUrl(target) });
      }
      return opening + head + closing;
    });
};

const writeRoute = (segments, html) => {
  const routeDir = path.join(buildDir, ...segments);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, "index.html"), html, "utf8");
};

const generateRouteAliases = async () => {
  ensureFileExists(buildIndexPath);
  const template = fs.readFileSync(buildIndexPath, "utf8");
  const [{ portfolioProjects }, base, seo] = await Promise.all([
    loadStandaloneModule(projectsSourcePath),
    loadStandaloneModule(path.join(sourceRoot, "metadata.js")),
    loadStandaloneModule(path.join(sourceRoot, "utils", "seoModel.js")),
  ]);
  const api = { ...base, ...seo };
  const { hidden, redirects } = readRouteRules();
  const bySlug = new Map(portfolioProjects.map((project) => [project.slug, project]));
  const allSlugs = [...new Set([...bySlug.keys(), ...redirects.keys()])].filter((slug) => !hidden.has(slug));

  writeRoute([], renderRouteMetadata(template, base.pageMetadata.ko, api));
  writeRoute(["en"], renderRouteMetadata(template, base.pageMetadata.en, api));

  for (const slug of allSlugs) {
    const canonicalSlug = redirects.get(slug) ?? slug;
    const project = bySlug.get(canonicalSlug);
    if (!project || hidden.has(canonicalSlug)) {
      throw new Error(`Route alias ${slug} has no public canonical project.`);
    }
    for (const lang of ["ko", "en"]) {
      const segments = [...(lang === "en" ? ["en"] : []), "projects", slug];
      // Preserve the excluded legacy route exactly as it was before this change.
      const html = canonicalSlug === "supporty"
        ? template
        : renderRouteMetadata(template, seo.buildSeoMetadata(lang, project, base.pageMetadata[lang]), api);
      writeRoute(segments, html);
    }
  }

  console.log(`Generated static route aliases for ${allSlugs.length} project detail routes.`);
};

if (require.main === module) {
  generateRouteAliases().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}

module.exports = { renderRouteMetadata, readRouteRules, loadStandaloneModule };
