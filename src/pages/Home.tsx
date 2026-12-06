import { useState } from "react";
import { Link } from "wouter";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Phone,
  Radio,
  FileText,
  Play,
  Presentation,
} from "lucide-react";
import { YoutubeMark } from "@/components/icons";
import { socials } from "@/components/Socials";
import { expertiseGraphs, KnowledgeGraph } from "@/components/KnowledgeGraph";
import { repos, stats, byCreation } from "@/lib/data";
import { flagshipRepos } from "@/lib/curation";
import { AppCard } from "@/components/AppCard";
import { PlatformTiles } from "@/components/PlatformTiles";
import { VideoHero } from "@/components/VideoHero";
import { VideoShelf } from "@/components/VideoShelf";
import { StackSlider } from "@/components/StackSlider";
import { libraryItems, KIND_LABEL } from "@/lib/library";
import { asset } from "@/lib/site";
import { notes } from "@/content/notes";
import { videosByDate, latestVideo, CHANNEL, VIDEOS } from "@/content/videos";
import { author, figures } from "@/lib/author";
import { useI18n } from "@/lib/i18n";
import { SectionHeading } from "@/components/Section";
import { ConnectSection } from "@/components/ConnectSection";

/**
 * v2.0 "Cinema" home — video-first, per the YouTuber theme brief:
 * hero = latest upload on a 16:9 stage, then the channel library with
 * filter-shuffle, the written companions, the drive shelves, and the
 * recommendation slider. Everything the old home showed (featured apps,
 * expertise graphs, journey, contact) survives — reordered, not deleted.
 *
 * Claims discipline (design-system.md §7) still rules: counts are computed
 * from the generated data and the video registry, never typed by hand.
 */
const LATEST = [...repos].sort(byCreation)[0];
const FEATURED = flagshipRepos().filter((r) => r.name !== LATEST?.name);
const VIDEOS_SORTED = videosByDate();
const LATEST_VIDEO = latestVideo();

/** Drive shelf counts — computed from the generated library data. */
const SHELF_COUNTS = {
  pdf: libraryItems.filter((i) => i.kind === "pdf").length,
  slides: libraryItems.filter((i) => i.kind === "slides").length,
  video: libraryItems.filter((i) => i.kind === "video").length,
};

export default function Home() {
  const { t, lang } = useI18n();
  const [selected, setSelected] = useState(0);
  const graph = expertiseGraphs[selected];
  const featuredNotes = notes.filter((n) => n.featured).slice(0, 3);

  // Arrow-key navigation on the graph selector. The previous build shipped a
  // mouse-only selector and flagged keyboard support as an open next step.
  const onGraphKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setSelected((s) => (s + 1) % expertiseGraphs.length);
    }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setSelected((s) => (s - 1 + expertiseGraphs.length) % expertiseGraphs.length);
    }
  };

  return (
    <>
      {/* ── hero: the latest upload is the front page ───────────── */}
      <section
        data-accent="signal"
        className="paper-noise surface-grid relative isolate overflow-hidden px-5 pb-20 pt-36 sm:px-8 lg:px-12"
      >
        <div className="pointer-events-none absolute -right-24 -top-20 -z-10 h-[520px] w-[520px] rounded-full bg-signal-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 left-[-10%] -z-10 h-[540px] w-[540px] rounded-full bg-volt-500/10 blur-3xl" />

        <div className="u-container grid items-center gap-14 lg:grid-cols-[1.04fr_.96fr]">
          <div className="max-w-3xl">
            {/* On a phone the full portrait card sits far below the fold; show who this is immediately. */}
            <div className="mb-6 flex items-center gap-3.5 lg:hidden">
              <img
                src={asset("portrait-320.webp")}
                srcSet={`${asset("portrait-320.webp")} 320w, ${asset("portrait-480.webp")} 480w`}
                sizes="56px"
                alt=""
                width={56}
                height={56}
                className="h-14 w-14 rounded-full border-2 border-signal-500 bg-white object-cover object-top"
              />
              <div>
                <p className="text-lg font-black leading-tight text-forest-900">{author.name}</p>
                <p className="text-xs text-moss-400">{author.role}</p>
              </div>
            </div>

            <div className="mb-8 inline-flex max-w-full items-center gap-2 rounded-full border border-cream-300 bg-cream-50 px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-signal-500" />
              <span className="u-eyebrow text-signal-400">
                {t("On air", "সচল")} · {CHANNEL.handle} · DAE Bangladesh
              </span>
            </div>

            <p className="mb-4 hidden font-mono text-xs font-bold uppercase tracking-[0.25em] text-neon-400 lg:block">
              {author.name}
            </p>

            <p className="u-rule-label u-eyebrow mb-4 text-signal-400 lg:hidden">
              FIELD NOTES · 2026
            </p>
            <h1
              tabIndex={-1}
              className="u-display u-poster max-w-4xl outline-none text-5xl leading-[0.98] text-forest-900 sm:text-7xl"
            >
              {t("Field tools,", "মাঠের টুল,")}{" "}
              <span className="text-signal-400">
                {t("on the record.", "ক্যামেরায় ধরা।")}
              </span>
            </h1>

            <p className="mt-8 max-w-xl border-l-2 border-neon-400 pl-5 text-lg leading-relaxed text-moss-500 sm:text-xl">
              {t(
                `${author.role} at the Department of Agricultural Extension, ${author.location.split(",")[0]} — building ${stats.repos} public tools for smallholder farmers and putting the field work on ${VIDEOS.length > 0 ? "video" : "record"}.`,
                `কৃষি সম্প্রসারণ অধিদপ্তরের অতিরিক্ত উপপরিচালক (উদ্যান), কুড়িগ্রাম — ক্ষুদ্র কৃষক ও মাঠ কর্মকর্তাদের জন্য ${stats.repos}টি উন্মুক্ত টুল, আর মাঠের কাজের ভিডিও রেকর্ড।`,
              )}
            </p>

            <div className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
              <a
                href="#videos"
                className="inline-flex items-center justify-center rounded-full bg-signal-500 px-4 py-3.5 text-center text-sm font-bold text-white shadow-[0_10px_40px_rgba(240,48,40,0.3)] transition-transform hover:-translate-y-1 sm:px-7"
              >
                {t("Watch the latest", "সর্বশেষ দেখুন")} <Play className="ml-2" size={16} fill="currentColor" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center rounded-full border border-cream-300 bg-cream-50 px-4 py-3.5 text-center text-sm font-bold text-forest-900 transition-colors hover:border-neon-400 sm:px-7"
              >
                {t("See my work", "আমার কাজ দেখুন")} <ArrowDown className="ml-2" size={16} />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5">
              <span className="u-eyebrow text-moss-400">{t("Follow:", "অনুসরণ করুন:")}</span>
              {socials.map(({ key, label, href }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className="inline-flex min-h-11 items-center text-sm font-bold text-moss-500 underline-offset-4 transition-colors hover:text-forest-900 hover:underline"
                >
                  {label}
                </a>
              ))}
            </div>

            {/* Live counts — computed from generated data, never hand-typed. */}
            <dl className="mt-12 grid max-w-2xl grid-cols-2 gap-6 border-t border-cream-300 pt-8 sm:grid-cols-4">
              {[
                { n: stats.repos, l: t("published works", "প্রকাশিত কাজ") },
                { n: stats.live, l: t("live deployments", "সরাসরি চালু") },
                { n: VIDEOS.length, l: t("channel videos", "চ্যানেল ভিডিও") },
                { n: figures.yearsField, l: t("years in the field", "বছর মাঠে") },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="u-display text-3xl text-forest-900">{s.n}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-[0.12em] text-moss-400">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* The screen: latest upload, silent preview on hover */}
          <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-signal-500/25 via-transparent to-volt-500/25 blur-2xl" />
            <VideoHero video={LATEST_VIDEO} />
            <p className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-moss-400">
              <span>{t("hover for a silent preview", "হোভারে নীরব প্রিভিউ")}</span>
              <a
                href={CHANNEL.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-neon-400"
              >
                <YoutubeMark size={13} /> {CHANNEL.handle}
                <span className="sr-only">({t("opens in a new tab", "নতুন ট্যাবে খুলবে")})</span>
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ── video library: chronological, filter-shuffled ──────── */}
      <section
        id="videos"
        data-accent="neon"
        className="scroll-mt-20 border-y border-cream-300 bg-cream-100 px-5 py-24 sm:px-8 lg:px-12"
      >
        <div className="u-container">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="u-rule-label u-eyebrow mb-3 text-neon-400">
                {t("Video library", "ভিডিও লাইব্রেরি")}
              </p>
              <h2
                id="video-shelf-heading"
                className="u-display max-w-2xl text-4xl text-forest-900 sm:text-5xl"
              >
                {t("Every upload, newest first.", "প্রতিটি আপলোড, নতুন আগে।")}
              </h2>
            </div>
            <a
              href={CHANNEL.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-volt-400 transition-colors hover:text-forest-900"
            >
              {t(`All ${VIDEOS.length} on YouTube`, `সব ${VIDEOS.length}টি ইউটিউবে`)}{" "}
              <ArrowUpRight size={16} />
              <span className="sr-only">({t("opens in a new tab", "নতুন ট্যাবে খুলবে")})</span>
            </a>
          </div>

          <VideoShelf videos={VIDEOS_SORTED} headingId="video-shelf-heading" />
        </div>
      </section>

      {/* ── featured works ───────────────────────────────────── */}
      <section id="work" data-accent="volt" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:px-12">
        <div className="u-container">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="u-rule-label u-eyebrow mb-3 text-volt-400">
                {t("Selected work", "নির্বাচিত কাজ")}
              </p>
              <h2 className="u-display text-4xl text-forest-900 sm:text-5xl">
                {t(
                  "Built for the field, documented for the future.",
                  "মাঠের জন্য তৈরি, ভবিষ্যতের জন্য নথিভুক্ত।",
                )}
              </h2>
            </div>
            <Link
              href="/works"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-volt-400 transition-colors hover:text-forest-900"
            >
              {t(`All ${stats.repos} works`, `সব ${stats.repos}টি কাজ`)} <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {LATEST && (
              <AppCard
                repo={LATEST}
                className="lg:col-span-2"
                tag={{ en: "Latest build", bn: "সর্বশেষ নির্মাণ" }}
              />
            )}
            {FEATURED.map((repo) => (
              <AppCard key={repo.name} repo={repo} />
            ))}
          </div>

          <div className="mt-14">
            <p className="u-eyebrow mb-4 text-neon-400">
              {t(
                `Where it runs · ${stats.addresses} live addresses`,
                `যেখানে চলে · ${stats.addresses}টি চালু ঠিকানা`,
              )}
            </p>
            <PlatformTiles />
          </div>
        </div>
      </section>

      {/* ── written reviews: the long-form companions ──────────── */}
      <section
        data-accent="signal"
        className="border-y border-cream-300 bg-cream-50 px-5 py-24 sm:px-8 lg:px-12"
      >
        <div className="u-container">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="u-rule-label u-eyebrow mb-3 text-signal-400">
                {t("Written reviews", "লিখিত রিভিউ")}
              </p>
              <h2 className="u-display max-w-2xl text-4xl text-forest-900 sm:text-5xl">
                {t(
                  "The video, then the whole argument.",
                  "ভিডিওর পরে পুরো যুক্তি।",
                )}
              </h2>
            </div>
            <Link
              href="/notes"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-volt-400 transition-colors hover:text-forest-900"
            >
              {t("All writing", "সব লেখা")} <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {featuredNotes.map((n) => (
              <Link
                key={n.slug}
                href={`/notes/${n.slug}`}
                className="u-card-lift group flex flex-col rounded-[1.5rem] border border-cream-300 bg-cream-100 p-6 hover:border-signal-500"
              >
                <div className="mb-4 flex items-center gap-2">
                  <span className="u-eyebrow rounded-full bg-cream-200 px-2.5 py-1 text-forest-700">
                    {n.type}
                  </span>
                  <span className="font-mono text-[10px] text-moss-400">{n.year}</span>
                </div>
                <h3 className="text-xl font-black leading-snug text-forest-900 group-hover:text-signal-400">
                  {lang === "bn" && n.titleBn ? n.titleBn : n.title}
                </h3>
                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-moss-400">
                  {n.summary}
                </p>
                {n.video && (
                  <span className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full bg-signal-500/15 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-signal-400">
                    <Play size={10} fill="currentColor" /> {t("read along · video", "পড়ুন · ভিডিও")}
                  </span>
                )}
                <span className="mt-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-moss-400">
                  {n.readingTime} min {t("read", "পড়ুন")}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── the drive shelves: pdf · slides · video ───────────── */}
      {libraryItems.length > 0 && (
        <section
          id="library-teaser"
          data-accent="neon"
          className="px-5 py-24 sm:px-8 lg:px-12"
        >
          <div className="u-container">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="u-eyebrow mb-3 text-neon-400">{t("The drive", "ড্রাইভ")}</p>
                <h2 className="u-display max-w-2xl text-4xl text-forest-900 sm:text-5xl">
                  {t("PDFs, slide decks and field videos.", "পিডিএফ, স্লাইড ও মাঠের ভিডিও।")}
                </h2>
              </div>
              <Link
                href="/library"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-volt-400 transition-colors hover:text-forest-900"
              >
                {t(`All ${libraryItems.length} documents`, `সব ${libraryItems.length}টি নথি`)}{" "}
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="mb-8 grid grid-cols-3 gap-4 sm:max-w-xl">
              {(
                [
                  { kind: "pdf" as const, Icon: FileText, n: SHELF_COUNTS.pdf },
                  { kind: "slides" as const, Icon: Presentation, n: SHELF_COUNTS.slides },
                  { kind: "video" as const, Icon: Play, n: SHELF_COUNTS.video },
                ]
              ).map(({ kind, Icon, n }) => (
                <Link
                  key={kind}
                  href="/library"
                  className="rounded-2xl border border-cream-300 bg-cream-50 p-4 transition-colors hover:border-neon-400"
                >
                  <Icon size={18} className="mb-2 text-neon-400" aria-hidden="true" />
                  <p className="u-display text-2xl text-forest-900">{n}</p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-moss-400">
                    {KIND_LABEL[kind][lang]}
                  </p>
                </Link>
              ))}
            </div>

            <ul className="grid gap-4 md:grid-cols-3">
              {[...libraryItems]
                .sort((a, b) => (b.modified ?? "").localeCompare(a.modified ?? ""))
                .slice(0, 3)
                .map((i) => (
                  <li key={i.id}>
                    <Link
                      href="/library"
                      className="u-card-lift flex h-full gap-4 rounded-2xl border border-cream-300 bg-cream-50 p-5"
                    >
                      <FileText
                        size={22}
                        className="mt-1 shrink-0 text-volt-400"
                        aria-hidden="true"
                      />
                      <span>
                        <span className="u-eyebrow block text-moss-400">
                          {KIND_LABEL[i.kind][lang]} · {i.modified?.slice(0, 4)}
                        </span>
                        <span className="mt-1 block text-lg font-black leading-snug text-forest-900">
                          {i.title}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </section>
      )}

      {/* ── recommendations: what the stack costs at $X ───────── */}
      <section
        id="stack"
        data-accent="volt"
        className="border-y border-cream-300 bg-cream-50 px-5 py-24 sm:px-8 lg:px-12"
      >
        <div className="u-container grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeading en="Recommendations" bn="সুপারিশ" className="text-volt-400" />
            <h2 className="u-display max-w-md text-4xl text-forest-900 sm:text-5xl">
              {t(
                "What the stack costs at $X a month.",
                "মাসে $X-এ এই স্ট্যাকের খরচ কত।",
              )}
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-moss-400">
              {t(
                "Move the budget and the list re-sorts in real time: what fits now, what unlocks next. The apps below cost nothing to use; the priced lines are vendor list prices, stated as published.",
                "বাজেট সরালেই তালিকা বাস্তব সময়ে সাজানো হয়: এখন যা যায়, পরে যা খুলবে। নিচের অ্যাপগুলো ব্যবহারে বিনামূল্যে; মূল্যের সারিগুলো ভেন্ডরের প্রকাশিত তালিকা মূল্য।",
              )}
            </p>
          </div>
          <StackSlider />
        </div>
      </section>

      {/* ── journey ──────────────────────────────────────────── */}
      <section data-accent="neon" className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="u-container">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="u-eyebrow mb-3 text-neon-400">{t("Journey", "পথচলা")}</p>
              <h2 className="u-display max-w-2xl text-4xl text-forest-900 sm:text-5xl">
                {t("From the haor to the river delta.", "হাওর থেকে নদীবিধৌত জনপদ।")}
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-volt-400 transition-colors hover:text-forest-900"
            >
              {t("Full career & education", "পূর্ণ কর্মজীবন ও শিক্ষা")} <ArrowUpRight size={16} />
            </Link>
          </div>
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {author.career
              .filter((c) => c.role !== "Instructor, Agriculture Training Institute (ATI)")
              .slice(0, 4)
              .map((c) => (
                <li
                  key={c.from + c.place}
                  className="u-card-lift rounded-[1.5rem] border border-cream-300 bg-cream-50 p-6"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-neon-400">
                    {c.from} — {c.to}
                  </p>
                  <h3 className="mt-3 text-lg font-black leading-snug text-forest-900">{c.role}</h3>
                  <p className="mt-1 text-sm font-medium text-volt-400">
                    {lang === "bn" ? c.placeBn : c.place}
                  </p>
                </li>
              ))}
          </ol>
        </div>
      </section>

      {/* ── expertise graphs ─────────────────────────────────── */}
      <section
        id="graphs"
        data-accent="signal"
        className="surface-grid-dark bg-forest-900 px-5 py-24 text-white sm:px-8 lg:px-12"
      >
        <div className="u-container">
          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="u-rule-label u-eyebrow mb-4 text-neon-400">
                {t("What I work on", "যে ক্ষেত্রে কাজ করি")}
              </p>
              <h2 className="u-display max-w-3xl text-4xl leading-tight sm:text-6xl">
                {t(
                  "An expertise map built from real field systems.",
                  "বাস্তব মাঠ ব্যবস্থা থেকে তৈরি দক্ষতার মানচিত্র।",
                )}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-forest-200">
              {t(
                "Explore each node to see how the published repositories translate agricultural expertise into a working digital workflow.",
                "প্রতিটি নোড দেখুন — প্রকাশিত রিপোজিটরিগুলো কীভাবে কৃষি দক্ষতাকে কার্যকর ডিজিটাল ব্যবস্থায় রূপ দেয়।",
              )}
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
            <div
              role="tablist"
              aria-label={t("Expertise areas", "দক্ষতার ক্ষেত্র")}
              onKeyDown={onGraphKey}
              tabIndex={-1}
              className="flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-2 lg:overflow-visible"
            >
              {expertiseGraphs.map((item, index) => (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={selected === index}
                  tabIndex={selected === index ? 0 : -1}
                  onClick={() => setSelected(index)}
                  className={`group flex min-w-[190px] items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-200 lg:w-full ${
                    selected === index
                      ? "border-forest-200/40 bg-white/10 shadow-lg"
                      : "border-white/10 bg-white/[0.03] hover:bg-white/[0.07]"
                  }`}
                >
                  <span className="font-mono text-xs text-neon-400">
                    {item.eyebrow.split(" /")[0]}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-white">
                      {item.title}
                    </span>
                    <span className="mt-1 block truncate text-[10px] text-forest-200">
                      {item.bangla}
                    </span>
                  </span>
                  <span
                    className={`ml-auto h-2 w-2 shrink-0 rounded-full transition-transform ${
                      selected === index ? "scale-125" : "opacity-50"
                    }`}
                    style={{ backgroundColor: item.color }}
                  />
                </button>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
              <KnowledgeGraph graph={graph} />
              <div className="flex flex-col justify-between rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-6">
                <div>
                  <p className="u-eyebrow text-neon-400">{graph.eyebrow}</p>
                  <h3 className="mt-4 text-3xl font-black leading-tight text-white">
                    {graph.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-forest-200">{graph.bangla}</p>
                  <p className="mt-6 text-sm leading-relaxed text-forest-200">{graph.summary}</p>
                </div>
                <Link
                  href="/expertise"
                  className="mt-8 inline-flex min-h-11 items-center gap-2 border-t border-white/10 pt-3 text-xs font-bold text-neon-400 transition-colors hover:text-white"
                >
                  {t("All expertise", "সব দক্ষতা")} <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── connect, newsletter & follow ─────────────────────── */}
      <ConnectSection />

      {/* ── contact ──────────────────────────────────────────── */}
      <section
        id="contact"
        data-accent="volt"
        className="relative scroll-mt-20 overflow-hidden bg-forest-800 px-5 py-24 text-center sm:px-8 lg:px-12"
      >
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-signal-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <p className="u-eyebrow mb-4 text-neon-300">{t("Contact", "যোগাযোগ")}</p>
          <h2 className="u-display text-5xl leading-tight text-white sm:text-6xl">
            {t("Let's build something useful for farmers.", "কৃষকের কাজে লাগে এমন কিছু গড়ি।")}
          </h2>

          {/* Real contact details, transcribed from the author's own repos.
              The previous build shipped a monir@example.com placeholder here. */}
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${author.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-neon-400 px-6 py-3 text-sm font-bold text-black transition-transform hover:-translate-y-1"
            >
              <Mail size={16} /> {author.email}
            </a>
            {author.showPhone && (
              <a
                href={`tel:+${author.phone.replace(/^\+/, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                <Phone size={16} /> {author.phoneDisplay}
              </a>
            )}
            {socials.map(({ key, label, href, Icon }) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                <Icon size={16} /> {label}
              </a>
            ))}
          </div>

          <p className="mt-10 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-forest-200">
            <Radio size={12} className="text-signal-400" />
            {t("Every project on this site is public", "এই সাইটের প্রতিটি প্রকল্পই উন্মুক্ত")}
          </p>
        </div>
      </section>
    </>
  );
}
