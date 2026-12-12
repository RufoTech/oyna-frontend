import { Fragment, useEffect, useState } from "react";
import { siteConfig } from "../config";
import { inline, renderBlock } from "./PrivacyPage";
import type { Lang } from "./privacyContent";
import { legalDocs, type LegalDocKey } from "./legalDocs";

const LANGS: Lang[] = ["az", "en", "ru"];

function readLang(): Lang {
  const q = new URLSearchParams(window.location.search).get("lang");
  return q === "en" || q === "ru" ? q : "az";
}

export function LegalDocPage({ doc, basePath }: { doc: LegalDocKey; basePath: string }) {
  const email = siteConfig.supportEmail;
  const [lang, setLang] = useState<Lang>(readLang);
  const t = legalDocs[doc][lang];
  const langHref = (l: Lang) => (l === "az" ? basePath : `${basePath}?lang=${l}`);

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.pageTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t.description);
  }, [t]);

  useEffect(() => {
    const onPop = () => setLang(readLang());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const switchTo = (l: Lang) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (l === lang) return;
    window.history.pushState(null, "", langHref(l));
    setLang(l);
    window.scrollTo(0, 0);
  };

  return (
    <div className="legal-page">
      <header className="legal-topbar">
        <div className="wrap legal-topbar-inner">
          <a href="/" className="legal-brand" aria-label={t.homeAria}>
            <img src="/logo.png" alt={t.logoAlt} />
            <span className="legal-brand-word">Oyna</span>
          </a>
          <div className="legal-topbar-actions">
            <nav className="legal-lang" aria-label="Language">
              {LANGS.map((l) => (
                <a
                  key={l}
                  href={langHref(l)}
                  hrefLang={l}
                  lang={l}
                  aria-current={l === lang ? "true" : undefined}
                  onClick={switchTo(l)}
                >
                  {l.toUpperCase()}
                </a>
              ))}
            </nav>
            <a href="/" className="legal-back">
              {t.back}
            </a>
          </div>
        </div>
      </header>

      <main className="wrap legal-wrap" lang={t.htmlLang}>
        <p className="eyebrow">{t.eyebrow}</p>
        <h1 className="legal-title">{t.title}</h1>
        <p className="legal-meta">{t.meta}</p>

        <div className="legal-body">
          {t.blocks.slice(0, 1).map((b, i) => renderBlock(b, i, email))}
          <p className="legal-controller">
            <strong>{t.controllerLabel}</strong> {t.controllerValue}
            <br />
            <strong>{t.contactLabel}</strong>{" "}
            {inline("{email} · [alakbarlirufat@gmail.com](mailto:alakbarlirufat@gmail.com)", email)}
          </p>
          {t.blocks.slice(1).map((b, i) => (
            <Fragment key={i + 1}>{renderBlock(b, i + 1, email)}</Fragment>
          ))}
        </div>
      </main>

      <footer className="legal-footer">
        <div className="wrap legal-footer-inner">
          <small>{t.footer}</small>
          <a href="/">oyna.site</a>
        </div>
      </footer>
    </div>
  );
}
