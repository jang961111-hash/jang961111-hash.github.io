import { applyPageMetadata, buildProjectMetadata } from "./pageMetadata";
import { pageMetadata } from "../metadata";

const testProject = {
  slug: "test-project",
  title: { ko: "서비스 | 설명", en: "Service | Subtitle" },
  summary: { ko: "서비스의 대상과 목적입니다.", en: "This project serves a clear purpose. More details." },
};

const readHref = (selector) => document.querySelector(selector)?.getAttribute("href");

beforeEach(() => {
  document.head.innerHTML = '<title></title><meta name="description"><meta property="og:title"><meta property="og:url"><meta property="og:locale:alternate">';
});

test("localized details alternate between equivalent project routes", () => {
  applyPageMetadata(buildProjectMetadata("en", testProject));
  expect(document.documentElement.lang).toBe("en");
  expect(document.title).toBe("Service | Jang Byeong Heon");
  expect(readHref('link[rel="canonical"]')).toMatch(/\/en\/projects\/test-project\/$/);
  expect(readHref('link[hreflang="ko"]')).toMatch(/\/projects\/test-project\/$/);
  expect(readHref('link[hreflang="en"]')).toMatch(/\/en\/projects\/test-project\/$/);
  expect(readHref('link[hreflang="x-default"]')).toMatch(/\/projects\/test-project\/$/);
  expect(document.querySelector('meta[property="og:url"]').content).toBe(readHref('link[rel="canonical"]'));

  applyPageMetadata(buildProjectMetadata("ko", testProject));
  expect(document.title).toBe("서비스 | 장병헌 포트폴리오");
  expect(readHref('link[rel="canonical"]')).toBe(readHref('link[hreflang="ko"]'));
  expect(document.querySelectorAll('link[hreflang="en"]')).toHaveLength(1);

  applyPageMetadata(pageMetadata.en);
  expect(readHref('link[rel="canonical"]')).toBe("https://jang961111-hash.github.io/en/");
  expect(readHref('link[hreflang="ko"]')).toBe("https://jang961111-hash.github.io/");
});
