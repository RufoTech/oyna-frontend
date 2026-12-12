import type { Block, Lang } from "./privacyContent.ts";
import type { LegalDocText } from "./legalDocs.ts";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Renders **bold**, {email} and [text](url) inline markup to an HTML string. */
export function inlineHtml(text: string, email: string): string {
  const re = /\*\*(.+?)\*\*|\{email\}|\[([^\]]+)\]\(([^)]+)\)/g;
  let out = "";
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    out += esc(text.slice(last, m.index));
    if (m[1] !== undefined) out += "<strong>" + inlineHtml(m[1], email) + "</strong>";
    else if (m[2] !== undefined)
      out += '<a href="' + esc(m[3]) + '" rel="noopener noreferrer">' + esc(m[2]) + "</a>";
    else out += '<a href="mailto:' + email + '"><strong>' + email + "</strong></a>";
    last = re.lastIndex;
  }
  return out + esc(text.slice(last));
}

export function renderBlocksHtml(blocks: Block[], email: string): string {
  return blocks
    .map((b) => {
      if ("h2" in b) return "<h2>" + esc(b.h2) + "</h2>";
      if ("h3" in b) return "<h3>" + esc(b.h3) + "</h3>";
      if ("p" in b) return "<p>" + inlineHtml(b.p, email) + "</p>";
      if ("ul" in b) return "<ul>" + b.ul.map((li) => "<li>" + inlineHtml(li, email) + "</li>").join("") + "</ul>";
      return "";
    })
    .join("");
}

/** Full static page markup (same structure as LegalDocPage) used for build-time prerender. */
export function renderLegalStatic(path: string, text: Record<Lang, LegalDocText>, lang: Lang, email: string): string {
  const t = text[lang];
  const href = (l: Lang) => (l === "az" ? path : path + "?lang=" + l);
  const langs = (["az", "en", "ru"] as Lang[])
    .map(
      (l) =>
        '<a href="' + href(l) + '" hreflang="' + l + '" lang="' + l + '"' +
        (l === lang ? ' aria-current="true"' : "") + ">" + l.toUpperCase() + "</a>",
    )
    .join("");
  return (
    '<div class="legal-page"><header class="legal-topbar"><div class="wrap legal-topbar-inner">' +
    '<a href="/" class="legal-brand" aria-label="' + esc(t.homeAria) + '"><img src="/logo.png" alt="' + esc(t.logoAlt) +
    '" /><span class="legal-brand-word">Oyna</span></a><div class="legal-topbar-actions">' +
    '<nav class="legal-lang" aria-label="Language">' + langs + "</nav>" +
    '<a href="/" class="legal-back">' + esc(t.back) + "</a></div></div></header>" +
    '<main class="wrap legal-wrap" lang="' + t.htmlLang + '"><p class="eyebrow">' + esc(t.eyebrow) + "</p>" +
    '<h1 class="legal-title">' + esc(t.title) + '</h1><p class="legal-meta">' + esc(t.meta) + "</p>" +
    '<div class="legal-body"><p class="legal-controller"><strong>' + esc(t.controllerLabel) + "</strong> " + esc(t.controllerValue) +
    "<br /><strong>" + esc(t.contactLabel) + '</strong> <a href="mailto:' + email + '">' + email + "</a></p><div>" +
    renderBlocksHtml(t.blocks, email) +
    '</div></div></main><footer class="legal-footer"><div class="wrap legal-footer-inner"><small>' + esc(t.footer) +
    '</small><a href="/">oyna.site</a></div></footer></div>'
  );
}
