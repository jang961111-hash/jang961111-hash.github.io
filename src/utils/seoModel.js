// Pure metadata model shared by browser routing and the post-build static aliases.
// Keep this module free of DOM and import dependencies so Node can use it at build time.
const plain = (text) =>
  String(text ?? "").replace(/\*\*(.+?)\*\*/g, "$1").replace(/\s+/g, " ").trim();

const localized = (value, lang) =>
  value && typeof value === "object" && !Array.isArray(value)
    ? value[lang] ?? value.ko ?? value.en
    : value;

const projectPath = (lang, slug) =>
  lang === "en" ? `/en/projects/${slug}/` : `/projects/${slug}/`;

const summaryDescription = (value) => {
  const text = plain(value);
  // The public service-purpose opening is sufficient for a share card. An
  // existing explicit SEO description takes precedence in buildSeoMetadata.
  const sentence = text.match(/^.{20,200}?[.!?。](?=\s|$)/u)?.[0];
  return sentence || (text.length > 200 ? `${text.slice(0, 197).trimEnd()}…` : text);
};

export const buildSeoMetadata = (lang, project, baseMetadata) => {
  const title = plain(localized(project.title, lang)).split(" | ")[0];
  const seo = project.seo ?? {};
  const excluded = project.slug === "supporty";
  const ko = projectPath("ko", project.slug);
  const en = projectPath("en", project.slug);
  return {
    htmlLang: baseMetadata.htmlLang,
    locale: baseMetadata.locale,
    path: projectPath(lang, project.slug),
    title:
      localized(seo.title, lang) ??
      `${title} | ${lang === "en" ? "Jang Byeong Heon" : "장병헌 포트폴리오"}`,
    description:
      localized(seo.description, lang) ??
      (excluded
        ? plain(localized(project.summary, lang))
        : summaryDescription(localized(project.summary, lang))),
    keywords: localized(seo.keywords, lang) ?? baseMetadata.keywords,
    // The excluded legacy project retains its previous metadata behavior.
    ...(excluded ? {} : { alternatePaths: { ko, en, "x-default": ko } }),
  };
};

export const getAlternatePaths = (metadata) =>
  metadata.alternatePaths ?? { ko: "/", en: "/en/", "x-default": "/" };

export const getImageAlt = (lang) =>
  lang === "en"
    ? "Jang Byeong Heon portfolio: turning AI into services"
    : "장병헌 포트폴리오: AI를 서비스로 만드는 사람";
