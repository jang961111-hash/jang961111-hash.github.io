import { stripEmphasis } from "./emphasis";
import { getPageUrl, pageMetadata } from "../metadata";
import { getProjectPath } from "./localeRouting";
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

  document.documentElement.lang = metadata.htmlLang;
  document.title = metadata.title;

  updateMetaTag('meta[name="description"]', metadata.description);
  updateMetaTag('meta[name="keywords"]', metadata.keywords ?? "");
  updateMetaTag('meta[property="og:title"]', metadata.title);
  updateMetaTag('meta[property="og:description"]', metadata.description);
  updateMetaTag('meta[property="og:locale"]', metadata.locale);
  updateMetaTag('meta[property="og:url"]', currentUrl);
  updateMetaTag('meta[name="twitter:title"]', metadata.title);
  updateMetaTag('meta[name="twitter:description"]', metadata.description);

  updateLinkTag("link[rel=\"canonical\"]", { rel: "canonical" }, currentUrl);
  updateLinkTag(
    'link[rel="alternate"][hreflang="ko"]',
    { rel: "alternate", hreflang: "ko" },
    getPageUrl(pageMetadata.ko.path)
  );
  updateLinkTag(
    'link[rel="alternate"][hreflang="en"]',
    { rel: "alternate", hreflang: "en" },
    getPageUrl(pageMetadata.en.path)
  );
  updateLinkTag(
    'link[rel="alternate"][hreflang="x-default"]',
    { rel: "alternate", hreflang: "x-default" },
    getPageUrl(pageMetadata.ko.path)
  );
};

export const buildProjectMetadata = (lang, project) => {
  const baseMetadata = pageMetadata[lang] ?? pageMetadata.ko;

  return {
    htmlLang: baseMetadata.htmlLang,
    locale: baseMetadata.locale,
    path: getProjectPath(lang, project.slug),
    // 탭과 메신저 미리보기에서 잘리지 않게 부제는 빼고 이름만 둔다(꼬투리 1회차 V07).
    title:
      project.seo?.title ??
      `${stripEmphasis(project.title).split(" | ")[0]} | ${
        lang === "en" ? "Jang Byeong Heon" : "장병헌 포트폴리오"
      }`,
    description: project.seo?.description ?? stripEmphasis(project.summary),
    keywords: project.seo?.keywords ?? baseMetadata.keywords,
  };
};
