import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

// The repo is `moniruzjaman/portfolio`, a project site, so the deploy root is
// `/portfolio/`. Override with BASE_PATH (e.g. "/" for a user site or custom
// domain). The router, 404.html shim, sitemap and canonical URL all derive from it.
const BASE = process.env.BASE_PATH || "/portfolio/";
// Absolute public URL (canonical, og:image, JSON-LD). Keep defaults identical to
// scripts/gen-static.mjs; override both with SITE_ORIGIN / BASE_PATH.
const SITE_URL = `${process.env.SITE_ORIGIN || "https://moniruzjaman.github.io"}${BASE}`;

// Content-Security-Policy as defence in depth (GitHub Pages cannot set headers).
// Deliberately minimal: no runtime network calls exist; images may come from any
// https host because app icons/brand images point at the apps' own domains; the
// Drive library preview is the only embedded frame. Dev is exempt — HMR needs
// the inline eval this policy forbids.
const CSP =
  "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; " +
  "img-src 'self' data: https:; font-src 'self'; connect-src 'self'; " +
  "frame-src https://drive.google.com https://docs.google.com; " +
  "object-src 'none'; base-uri 'self'; form-action 'none'";

/**
 * `virtual:library-summary` — the document count and the three newest documents.
 * The home page shows only those, and importing the whole index for them put every
 * document title into the first download of every page. Derived at build time from
 * the same file, so the two cannot disagree.
 */
const LIBRARY = resolve(import.meta.dirname, "src/data/library.generated.json");
const SUMMARY_ID = "virtual:library-summary";
const librarySummary = {
  name: "library-summary",
  resolveId: (id: string) => (id === SUMMARY_ID ? `\0${SUMMARY_ID}` : undefined),
  load(id: string) {
    if (id !== `\0${SUMMARY_ID}`) return;
    type Item = { id: string; title: string; kind: string; modified: string | null };
    const { collections } = JSON.parse(readFileSync(LIBRARY, "utf8")) as {
      collections: { items: Item[] }[];
    };
    const items = collections.flatMap((c) => c.items);
    const latest = [...items]
      .sort((a, b) => (b.modified ?? "").localeCompare(a.modified ?? ""))
      .slice(0, 3)
      .map(({ id, title, kind, modified }) => ({ id, title, kind, modified }));
    return `export const libraryCount = ${items.length};
export const latestDocuments = ${JSON.stringify(latest)};`;
  },
};

export default defineConfig({
  base: BASE,
  plugins: [
    react(),
    tailwindcss(),
    librarySummary,
    // index.html carries __SITE_URL__ so canonical/OG URLs match the real deployment.
    {
      name: "site-url",
      transformIndexHtml: {
        handler(html, ctx) {
          const withUrl = html.replaceAll("__SITE_URL__", SITE_URL);
          if (ctx.server) return withUrl;
          return withUrl.replace(
            "</head>",
            `    <meta http-equiv="Content-Security-Policy" content="${CSP}" />\n  </head>`,
          );
        },
      },
    },
  ],
  resolve: {
    alias: { "@": resolve(import.meta.dirname, "src") },
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    // Read by scripts/prerender.mjs to preload each page's own chunk, then deleted.
    manifest: true,
    rollupOptions: {
      output: {
        // Every page needs the catalogue and the note list, and both change more often
        // than the code: separate chunks keep the rest cached across the daily sync.
        // Anything else stays with the page that imports it (see src/routes.tsx).
        manualChunks(id) {
          if (/\/src\/content\/(notes\.ts|notes\/)/.test(id)) return "content";
          if (id.includes("/src/data/repos.generated")) return "data";
        },
      },
    },
  },
});
