import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { getResumeAsset } from "../../utils/resumeAssets";
import { SectionLabel } from "./SectionShell";
import { revealRef } from "../../hooks/useReveal";
import "./Contact.css";

const EMAIL = "jang961111@gmail.com";

/**
 * 이메일 주소를 클립보드에 복사한다. 연락 카드의 이메일 클릭에서 쓰인다.
 * 왜: mailto 링크는 기본 메일 앱이 없는 윈도우 PC에서 눌러도 아무 일이 없다.
 * 주소를 같이 복사해 두면 어떤 환경에서도 바로 붙여 넣어 연락할 수 있다.
 * 작성: 장병헌(연락 링크 점검, 12/08)
 */
const copyText = async (text) => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (error) {
    // 권한이 막힌 브라우저는 아래 예전 방식으로 한 번 더 시도한다.
  }
  try {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(field);
    return ok;
  } catch (error) {
    return false;
  }
};

const Contact = () => {
  const { t, i18n } = useTranslation();
  const resume = getResumeAsset(i18n.language);
  const [copied, setCopied] = useState(false);
  const copiedTimer = useRef(null);

  useEffect(() => () => clearTimeout(copiedTimer.current), []);

  // 메일 앱 열기는 그대로 두고(기본 동작 유지) 주소 복사만 함께 한다.
  const handleEmailClick = async () => {
    const ok = await copyText(EMAIL);
    if (!ok) return;
    setCopied(true);
    clearTimeout(copiedTimer.current);
    copiedTimer.current = setTimeout(() => setCopied(false), 3000);
  };
  const profileLinks = [
    {
      label: t("contact.email"),
      detail: EMAIL,
      href: `mailto:${EMAIL}`,
    },
    {
      label: t("contact.github"),
      detail: "github.com/jang961111-hash",
      href: "https://github.com/jang961111-hash",
    },
    {
      label: t("contact.linkedin"),
      detail: "linkedin.com/in/byeongheon-jang-ai-pm",
      href: "https://www.linkedin.com/in/byeongheon-jang-ai-pm/",
    },
    {
      label: t("contact.resume"),
      detail: resume.downloadName,
      href: resume.href,
    },
  ];

  return (
    <section id="contact" className="section contact-section">
      <div className="wrap">
        <SectionLabel id="contact" />

        <div className="frame contact-statement" data-reveal ref={revealRef}>
          <p className="kicker">{t("contact.subtitle")}</p>
          <p className="display contact-title">{t("contact.title")}</p>
          <p className="contact-description">{t("contact.description")}</p>
        </div>

        <ul className="contact-links">
          {profileLinks.map((link) => {
            const isEmail = link.href.startsWith("mailto:");
            const isExternal = !isEmail;

            return (
              <li key={link.href} data-reveal ref={revealRef}>
                <a
                  className="contact-link"
                  href={link.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  onClick={isEmail ? handleEmailClick : undefined}
                >
                  <span className="contact-link-detail mono">
                    {link.detail}
                    {isEmail && (
                      <span
                        className={`contact-copy-note${copied ? " is-visible" : ""}`}
                        role="status"
                        aria-live="polite"
                      >
                        {copied ? t("contact.emailCopied") : ""}
                      </span>
                    )}
                  </span>
                  <span className="contact-link-label">{link.label}</span>
                  <span className="contact-link-arrow arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <footer className="site-footer">
          <div className="footer-hatch hatch" aria-hidden="true" />
          <div className="footer-row mono">
            <span>{`© 2026 ${t("hero.name")}`}</span>
            <span>{t("contact.footerBuilt")}</span>
            <span>{t("contact.footerDesigned")}</span>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
