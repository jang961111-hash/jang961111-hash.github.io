import { getPageUrl, pageMetadata } from "../metadata";
import { buildSeoMetadata, getAlternatePaths, getImageAlt } from "./seoModel";
import { updateMetaTag } from "./dom";

const updateLinkTag = (selector, attributes, href) => {
  let element = document.querySelector(selector);

  if (!element) {
    element = document.createElement("link");
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
};

export const applyPageMetadata = (metadata) => {
  const currentUrl = getPageUrl(metadata.path);
  const alternatePaths = getAlternatePaths(metadata);

  document.documentElement.lang = metadata.htmlLang;
  document.title = metadata.title;

  updateMetaTag('meta[name="description"]', metadata.description);
  updateMetaTag('meta[name="keywords"]', metadata.keywords ?? "");
  updateMetaTag('meta[property="og:title"]', metadata.title);
  updateMetaTag('meta[property="og:description"]', metadata.description);
  updateMetaTag('meta[property="og:locale"]', metadata.locale);
  updateMetaTag('meta[property="og:locale:alternate"]', metadata.locale === "en_US" ? "ko_KR" : "en_US");
  updateMetaTag('meta[property="og:image:alt"]', getImageAlt(metadata.htmlLang));
  updateMetaTag('meta[name="twitter:image:alt"]', getImageAlt(metadata.htmlLang));
  updateMetaTag('meta[property="og:url"]', currentUrl);
  updateMetaTag('meta[name="twitter:title"]', metadata.title);
  updateMetaTag('meta[name="twitter:description"]', metadata.description);

  updateLinkTag("link[rel=\"canonical\"]", { rel: "canonical" }, currentUrl);
  updateLinkTag(
    'link[rel="alternate"][hreflang="ko"]',
    { rel: "alternate", hreflang: "ko" },
    getPageUrl(alternatePaths.ko)
  );
  updateLinkTag(
    'link[rel="alternate"][hreflang="en"]',
    { rel: "alternate", hreflang: "en" },
    getPageUrl(alternatePaths.en)
  );
  updateLinkTag(
    'link[rel="alternate"][hreflang="x-default"]',
    { rel: "alternate", hreflang: "x-default" },
    getPageUrl(alternatePaths["x-default"])
  );
};

export const buildProjectMetadata = (lang, project) =>
  buildSeoMetadata(lang, project, pageMetadata[lang] ?? pageMetadata.ko);
