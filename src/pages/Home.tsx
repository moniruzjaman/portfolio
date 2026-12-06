import { Link } from "wouter";
import { ArrowRight, ArrowUpRight, Clapperboard, FileText, Wallet } from "lucide-react";
import { HeroVideo } from "@/components/HeroVideo";
import { VideoCard } from "@/components/VideoCard";
import { SubscribePanel } from "@/components/SubscribePanel";
import { useI18n } from "@/lib/i18n";
import { useScrollAccent } from "@/hooks/useScrollAccent";
import { author } from "@/lib/author";
import { stats } from "@/lib/data";
import { notes } from "@/content/notes";
import { latestVideo, videosByNewest } from "@/content/videos";

/**
 * Video-first home (v2.0 "Agri Wisdom" rebrand).
 *
 * The five blocks of the brief live here and on their own routes:
 *  1. Hero — 16:9 cinema stage, latest video, hover-to-preview (component: HeroVideo)
 *  2. Video library — /videos (featured row here)
 *  3. Written reviews — /notes, collapsible long-form with a floating player
 *  4. "What I'd Buy at $X" — /buy (teaser band here)
 *  5. Newsletter & support — /subscribe (panel embedded here)
 *
 * Every number in the stat row is computed from the registries — nothing is
 * hand-typed (design-system §7): videos.length, stats.repos, notes.length.
 * Each section wires its accent into the scroll-driven --color-accent-live
 * switch, so brand colour follows the reader down the page.
 */

const LATEST = latestVideo();
const RECENT = videosByNewest().slice(0, 6);
const FEATURED_NOTES = notes.filter((n) => n.featured).slice(0, 3);
const NOTE_PREVIEW = FEATURED_NOTES.length > 0 ? FEATURED_NOTES : notes.slice(0, 3);

const STATS: { value: number; en: string; bn: string }[] = [
  { value: videosByNewest().length, en: "videos published", bn: "ভিডিও প্রকাশিত" },
  { value: stats.repos, en: "field tools built", bn: "মাঠ টুল নির্মিত" },
  { value: notes.length, en: "long-form reviews", bn: "বিস্তারিত রিভিউ" },
];

export default function Home() {
  const { t, lang } = useI18n();
  const heroRef = useScrollAccent<HTMLElement>("var(--color-signal-400)");
  const videosRef = useScrollAccent<HTMLElement>("var(--color-volt-400)");
  const reviewsRef = useScrollAccent<HTMLElement>("var(--color-azure-400)");
  const buyRef = useScrollAccent<HTMLElement>("var(--color-signal-400)");
  const subRef = useScrollAccent<HTMLElement>("var(--color-volt-400)");

  return (
    <>
      {/* ── 1 · hero: the cinema stage ─────────────────── */}
      <section
        ref={heroRef}
        className="relative isolate overflow-hidden px-5 pb-24 pt-32 sm:px-8 lg:px-12 lg:pt-40"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-32 -z-10 h-[560px] w-[560px] rounded-full bg-signal-500/10 blur-3xl"
        />
        <div className="u-container">
          <div className="mb-10 max-w-4xl">
            <div className="mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-ink-600 bg-ink-900 px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-signal-500" />
              <span className="u-eyebrow text-ink-200">
                {author.channel.name} · {author.channel.handle}
              </span>
            </div>

            <h1
              tabIndex={-1}
              className="u-display text-5xl uppercase leading-[0.95] text-ink-50 outline-none sm:text-7xl"
            >
              {t("Technology,", "প্রযুক্তি,")}{" "}
              <span className="text-signal-400">{t("tested in", "মাঠে")}</span>
              <br />
              {t("the field.", "পরীক্ষিত।")}
            </h1>

            <p className="mt-7 max-w-xl border-l-2 border-signal-400 pl-5 text-lg leading-relaxed text-ink-300 sm:text-xl">
              {lang === "bn"
                ? author.channel.taglineBn
                : `${author.channel.tagline} ${author.role}, ${author.org.split(" (")[0]} — and the builder of ${stats.repos} open tools behind the videos.`}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#latest-videos"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-volt-400 px-7 py-3.5 font-bold text-ink-950 shadow-lg shadow-volt-400/10 transition-transform hover:-translate-y-1"
              >
                <Clapperboard size={16} aria-hidden="true" />
                {t("Watch the library", "ভিডিও লাইব্রেরি")}
              </a>
              <a
                href="#subscribe"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-500 bg-ink-900/60 px-7 py-3.5 font-bold text-ink-50 transition-colors hover:border-signal-400 hover:text-signal-400"
              >
                {t("Subscribe & support", "সাবস্ক্রাইব ও সাপোর্ট")}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>

            {/* computed stat row — never hand-typed */}
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              {STATS.map((s) => (
                <div key={s.en}>
                  <dt className="u-eyebrow text-ink-400">{lang === "bn" ? s.bn : s.en}</dt>
                  <dd className="font-display text-3xl font-black text-ink-50">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {LATEST && <HeroVideo video={LATEST} />}
        </div>
      </section>

      {/* ── 2 · the video library ──────────────────────── */}
      <section
        id="latest-videos"
        ref={videosRef}
        aria-labelledby="home-videos-title"
        className="scroll-mt-20 border-t border-ink-700 bg-ink-950 px-5 py-24 sm:px-8 lg:px-12"
      >
        <div className="u-container">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="u-eyebrow mb-3 text-accent-live">
                {t("The video library", "ভিডিও লাইব্রেরি")}
              </p>
              <h2
                id="home-videos-title"
                className="font-display text-4xl font-black uppercase leading-[1.02] text-ink-50 sm:text-5xl"
              >
                {t("Newest first,", "নতুন আগে,")}{" "}
                <span className="text-accent-live">{t("sorted by time", "সময় অনুযায়ী")}</span>
              </h2>
            </div>
            <Link
              href="/videos"
              className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink-300 transition-colors hover:text-accent-live"
            >
              {t("All videos + filters", "সব ভিডিও + ফিল্টার")} <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RECENT.map((v) => (
              <VideoCard key={v.slug} video={v} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 3 · written reviews ────────────────────── */}
      <section
        ref={reviewsRef}
        aria-labelledby="home-reviews-title"
        className="scroll-mt-20 border-t border-ink-700 px-5 py-24 sm:px-8 lg:px-12"
      >
        <div className="u-container">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="u-eyebrow mb-3 text-accent-live">{t("Written reviews", "লিখিত রিভিউ")}</p>
              <h2
                id="home-reviews-title"
                className="font-display text-4xl font-black uppercase leading-[1.02] text-ink-50 sm:text-5xl"
              >
                {t("Read long.", "লম্বা পড়ুন।")}{" "}
                <span className="text-accent-live">{t("Watch alongside.", "পাশে দেখুন।")}</span>
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-300">
                {t(
                  "Field guides and method notes, written to be read on a train — each one folds open section by section, and the video it reviews floats beside you while you read.",
                  "মাঠ নির্দেশিকা ও পদ্ধতি নোট, ট্রেনে পড়ার মতো করে লেখা — প্রতিটি অংশ ধাপে ধাপে খোলে, আর পড়ার সময় সংশ্লিষ্ট ভিডিও পাশে ভেসে থাকে।",
                )}
              </p>
            </div>
            <Link
              href="/notes"
              className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink-300 transition-colors hover:text-accent-live"
            >
              {t("All reviews", "সব রিভিউ")} <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {NOTE_PREVIEW.map((n) => (
              <Link
                key={n.slug}
                href={`/notes/${n.slug}`}
                className="u-card-lift group flex flex-col rounded-2xl border border-ink-600 bg-ink-900 p-6"
              >
                <p className="u-eyebrow mb-3 text-ink-400">
                  {n.year} · {n.type.replace("-", " ")}
                </p>
                <h3 className="font-display text-xl font-black leading-snug text-ink-50 group-hover:text-accent-live">
                  {lang === "bn" ? n.titleBn || n.title : n.title}
                </h3>
                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-300">
                  {n.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400 group-hover:text-accent-live">
                  <FileText size={12} aria-hidden="true" />
                  {t("Read review", "রিভিউ পড়ুন")} · {n.readingTime} min
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4 · what I'd buy at $X ─────────────────────── */}
      <section
        ref={buyRef}
        id="buy-teaser"
        aria-labelledby="home-buy-title"
        className="scroll-mt-20 border-t border-ink-700 px-5 py-24 sm:px-8 lg:px-12"
      >
        <div className="u-container">
          <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <p className="u-eyebrow mb-3 text-accent-live">{t("The gear list", "গিয়ার লিস্ট")}</p>
              <h2
                id="home-buy-title"
                className="font-display text-4xl font-black uppercase leading-[1.02] text-ink-50 sm:text-5xl"
              >
                {t("What I'd buy", "আমি কী কিনতাম")}{" "}
                <span className="text-accent-live">at $X.</span>
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-300">
                {t(
                  "Drag the budget and the list re-sorts itself — what earns a slot at fifty dollars is not what earns one at a thousand. Every pick carries its failure mode.",
                  "বাজেট টানুন, লিস্ট নিজেই নতুন করে সাজবে — পঞ্চাশ ডলারে যা জায়গা পায়, হাজার ডলারে তা নয়। প্রতিটি পছন্দের সাথে তার দুর্বলতাও লেখা আছে।",
                )}
              </p>
              <Link
                href="/buy"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-signal-500 px-7 py-3.5 font-bold text-white transition-transform hover:-translate-y-1"
              >
                <Wallet size={16} aria-hidden="true" />
                {t("Open the $X list", "$X লিস্ট খুলুন")}
              </Link>
            </div>

            {/* the stops, as a static teaser */}
            <div className="rounded-2xl border border-ink-600 bg-ink-900 p-6 sm:p-8">
              <p className="u-eyebrow mb-6 text-ink-400">{t("Budget stops", "বাজেট স্টপ")}</p>
              <div className="flex flex-wrap gap-3">
                {[50, 100, 250, 500, 1000, 2000].map((stop) => (
                  <span
                    key={stop}
                    className="rounded-full border border-ink-500 bg-ink-950 px-4 py-2 font-mono text-sm font-bold text-ink-50"
                  >
                    ${stop}
                  </span>
                ))}
              </div>
              <p className="mt-6 border-t border-ink-700 pt-5 text-sm leading-relaxed text-ink-300">
                {t(
                  "Prices are last-noted street prices, not live quotes. The full list is a draft the channel verifies before launch.",
                  "দাম শেষ খোঁজা বাজারদর, লাইভ কোট নয়। চ্যানেল চালুর আগে পূর্ণ লিস্ট যাচাই করবে।",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5 · newsletter & support ───────────────────── */}
      <section
        id="subscribe"
        ref={subRef}
        aria-labelledby="home-subscribe-title"
        className="scroll-mt-20 border-t border-ink-700 bg-ink-900 px-5 py-24 sm:px-8 lg:px-12"
      >
        <div className="u-container">
          <h2 id="home-subscribe-title" className="sr-only">
            {t("Newsletter & support", "নিউজলেটার ও সাপোর্ট")}
          </h2>
          <SubscribePanel />
        </div>
      </section>
    </>
  );
}
