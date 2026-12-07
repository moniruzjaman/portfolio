/**
 * Sync public posts from the author's WordPress.com blog into a static JSON index.
 * The checked-in empty index is a safe fallback; a transient API outage never
 * blocks the portfolio build or removes the last generated index.
 */
import { readFileSync, writeFileSync } from "node:fs";

const SITE = "techcorrior.wordpress.com";
const ENDPOINT = `https://public-api.wordpress.com/wp/v2/sites/${SITE}/posts?per_page=30&orderby=date&order=desc&status=publish&_embed=1`;
const OUTPUT = "src/data/blog.generated.json";

const stripHtml = (value = "") =>
  value
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&#8217;|&#x2019;/gi, "’")
    .replace(/&#8216;|&#x2018;/gi, "‘")
    .replace(/&#8220;|&#x201c;/gi, "“")
    .replace(/&#8221;|&#x201d;/gi, "”")
    .replace(/&#8230;/gi, "…")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/\s+/g, " ")
    .trim();

const readFallback = () => {
  try {
    const value = JSON.parse(readFileSync(OUTPUT, "utf8"));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

try {
  const response = await fetch(ENDPOINT, {
    headers: { Accept: "application/json", "User-Agent": "MoniruzjamanPortfolio/1.0 (+https://moniruzjaman.github.io/portfolio/)" },
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`WordPress API returned HTTP ${response.status}`);
  const raw = await response.json();
  if (!Array.isArray(raw)) throw new Error("WordPress API response was not a posts array");

  const posts = raw
    .filter((post) => post?.status === "publish" && post?.link && post?.title?.rendered)
    .map((post) => {
      const terms = post?._embedded?.["wp:term"]?.flat?.() ?? [];
      const categories = terms
        .filter((term) => term?.taxonomy === "category" && term?.name)
        .map((term) => stripHtml(term.name))
        .filter(Boolean);
      const media = post?._embedded?.["wp:featuredmedia"]?.[0];
      const image =
        media?.media_details?.sizes?.medium_large?.source_url ??
        media?.media_details?.sizes?.large?.source_url ??
        media?.source_url ??
        null;
      return {
        id: Number(post.id),
        slug: String(post.slug ?? post.id),
        title: stripHtml(post.title.rendered),
        excerpt: stripHtml(post.excerpt?.rendered ?? "").slice(0, 360),
        url: String(post.link),
        date: String(post.date ?? ""),
        image: typeof image === "string" && /^https:\/\//.test(image) ? image : null,
        categories: [...new Set(categories)].slice(0, 4),
      };
    })
    .filter((post) => Number.isFinite(post.id) && post.id > 0 && /^https:\/\//.test(post.url));

  writeFileSync(OUTPUT, `${JSON.stringify(posts, null, 2)}\n`);
  console.log(`blog sync: ${posts.length} published posts indexed from ${SITE}`);
} catch (error) {
  const fallback = readFallback();
  console.warn(`blog sync: using last-known index (${fallback.length} posts): ${error.message}`);
}
