import { useMemo, useState } from "react";
import { ArrowUpRight, Search, Rss } from "lucide-react";
import { PageHeader, Chip } from "@/components/Section";
import { useI18n } from "@/lib/i18n";
import posts from "@/data/blog.generated.json";

type BlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  url: string;
  date: string;
  image: string | null;
  categories: string[];
};

const BLOG_URL = "https://techcorrior.wordpress.com/";
const FEED_URL = "https://techcorrior.wordpress.com/feed/";

function formatDate(value: string, lang: "en" | "bn") {
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  if (![year, month, day].every(Number.isFinite) || !year || !month || !day) return "";
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default function Blog() {
  const { t, lang } = useI18n();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const blogPosts = posts as BlogPost[];

  const categories = useMemo(
    () => [...new Set(blogPosts.flatMap((post) => post.categories))].sort((a, b) => a.localeCompare(b)),
    [blogPosts],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return blogPosts.filter((post) => {
      const categoryMatch = category === "all" || post.categories.includes(category);
      const queryMatch =
        !q || [post.title, post.excerpt, ...post.categories].join(" ").toLocaleLowerCase().includes(q);
      return categoryMatch && queryMatch;
    });
  }, [blogPosts, category, query]);

  return (
    <>
      <PageHeader
        lang={lang}
        eyebrowEn={`${blogPosts.length} posts from WordPress`}
        eyebrowBn={`${blogPosts.length}টি প্রকাশিত ব্লগ`}
        titleEn="Ideas from the field."
        titleBn="মাঠের অভিজ্ঞতা থেকে ভাবনা।"
        ledeEn="Agriculture, technology, public policy and practical innovation — articles and reflections published on TechCorrior."
        ledeBn="কৃষি, প্রযুক্তি, জননীতি ও বাস্তব উদ্ভাবন — TechCorrior-এ প্রকাশিত নিবন্ধ ও অভিজ্ঞতা।"
      />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="u-container">
          <div className="mb-9 flex flex-col gap-4 border-b border-forest-300 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCategory("all")}
                aria-pressed={category === "all"}
                className={`min-h-11 rounded-full border px-4 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  category === "all"
                    ? "border-forest-900 bg-forest-900 text-cream-100"
                    : "border-forest-300 text-moss-500 hover:border-forest-500"
                }`}
              >
                {t("All posts", "সব লেখা")}
              </button>
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={`min-h-11 rounded-full border px-4 font-mono text-[10px] tracking-[0.08em] transition-colors ${
                    category === item
                      ? "border-forest-900 bg-forest-900 text-cream-100"
                      : "border-forest-300 text-moss-500 hover:border-forest-500"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <label className="relative block w-full lg:max-w-xs">
              <Search size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-moss-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("Search articles…", "নিবন্ধ খুঁজুন…")}
                aria-label={t("Search articles", "নিবন্ধ খুঁজুন")}
                className="min-h-11 w-full rounded-full border border-forest-300 bg-white pl-10 pr-4 text-sm text-forest-900 outline-none placeholder:text-moss-400"
              />
            </label>
          </div>

          {visible.length === 0 ? (
            <div className="rounded-2xl border border-forest-300 bg-white px-6 py-16 text-center">
              <p className="font-serif text-xl font-bold text-forest-900">
                {blogPosts.length === 0
                  ? t("The latest posts will appear here after the first successful sync.", "প্রথম সফল সিঙ্কের পর এখানে নতুন লেখাগুলো দেখা যাবে।")
                  : t("No posts match this search.", "এই অনুসন্ধানে কোনো লেখা পাওয়া যায়নি।")}
              </p>
              <a
                href={BLOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-forest-900 px-5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-cream-100 transition-transform hover:-translate-y-0.5"
              >
                {t("Visit the original blog", "মূল ব্লগে যান")} <ArrowUpRight size={14} />
              </a>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {visible.map((post) => (
                <article
                  key={post.id}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-forest-300 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-forest-400 hover:shadow-[0_16px_40px_rgba(10,46,26,0.08)]"
                >
                  {post.image ? (
                    <a href={post.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                      <img
                        src={post.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/9] w-full object-cover"
                      />
                    </a>
                  ) : (
                    <div className="flex aspect-[16/9] items-end bg-forest-900 p-5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-400">TechCorrior · Blog</span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-moss-400">
                        {formatDate(post.date, lang)}
                      </span>
                      {post.categories.slice(0, 2).map((item) => <Chip key={item}>{item}</Chip>)}
                    </div>
                    <h2 className="font-serif text-xl font-black leading-snug text-forest-900">
                      <a href={post.url} target="_blank" rel="noopener noreferrer" className="outline-none after:absolute after:inset-0 focus-visible:underline">
                        {post.title}
                      </a>
                    </h2>
                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-moss-600">{post.excerpt}</p>
                    <div className="mt-auto flex items-center justify-between pt-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-moss-400">
                        {t("Read on WordPress", "WordPress-এ পড়ুন")}
                      </span>
                      <ArrowUpRight size={17} className="text-moss-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-forest-300 pt-7 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm leading-relaxed text-moss-500">
              {t("Published articles remain on TechCorrior. This page is a fast, searchable index — the original post opens on WordPress.", "মূল নিবন্ধ TechCorrior-এই থাকবে। এই পৃষ্ঠাটি দ্রুত অনুসন্ধানযোগ্য সূচি; মূল লেখা WordPress-এ খুলবে।")}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={FEED_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-forest-300 px-4 font-mono text-[10px] uppercase tracking-[0.1em] text-forest-700 hover:border-forest-500">
                <Rss size={14} /> RSS
              </a>
              <a href={BLOG_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest-900 px-5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-cream-100 hover:-translate-y-0.5">
                {t("Open TechCorrior", "TechCorrior খুলুন")} <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
