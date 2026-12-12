import type { Plugin } from "vite";
import { siteConfig } from "./src/config.ts";
import { legalDocs } from "./src/legal/legalDocs.ts";
import { renderLegalStatic } from "./src/legal/staticHtml.ts";

const PAGES = [
  { dir: "terms", key: "terms", path: "/terms" },
  { dir: "data-deletion", key: "dataDeletion", path: "/data-deletion" },
] as const;

/** Prerenders the AZ text of /terms and /data-deletion into the static HTML (for crawlers that do not run JS). React replaces it on load. */
export function legalStatic(): Plugin {
  return {
    name: "legal-static-prerender",
    transformIndexHtml(html, ctx) {
      const where = (ctx.filename || ctx.path || "").replace(/\\/g, "/");
      const page = PAGES.find((p) => where.includes("/" + p.dir + "/"));
      if (!page) return html;
      return html.replace(
        '<div id="root"></div>',
        '<div id="root">' + renderLegalStatic(page.path, legalDocs[page.key], "az", siteConfig.supportEmail) + "</div>",
      );
    },
  };
}
