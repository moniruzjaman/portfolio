import { useMemo, useState } from "react";
import { Link as RouteLink } from "wouter";
import { Clock, FolderOpen, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/Section";
import { VideoCard } from "@/components/VideoCard";
import { DocPreview } from "@/components/DocPreview";
import { useI18n } from "@/lib/i18n";
import { author } from "@/lib/author";
import { libraryItems } from "@/lib/library";
import {
  CATEGORIES,
  CATEGORY_LABEL,
  driveOriginals,
  videosByNewest,
  videosByOldest,
  type ChannelVideo,
  type VideoCategory,
} from "@/content/videos";
import { formatDuration, type LibItem } from "@/lib/library";

/**
 * Block 2 — the video library.
 *
 * Time-sorted (newest is the default; oldest flips it) and filtered by the
 * channel's four real content categories. Filter changes re-shuffle the grid
 * with a 300ms staggered rise — the "shuffle" the brief asks for is a real
 * animation, not an instant swap, and `prefers-reduced-motion` collapses it.
 *
 * The Drive shelf lists the channel's own Google Drive videos that are
 * permission-checked "anyone/reader" (fail-closed, design-system §7). Preview
 * opens the existing DocPreview dialog — click-to-load, nothing is requested
 * from Google until a visitor asks.
 */

type SortKey = "newest" | "oldest";

/**
 * LibItem shapes for the Drive shelf. Two sources, both fail-closed:
 *  1. The sync's generated index (mode "api-key") — the sync skips every file
 *     that is not publicly readable, so anything listed passed that check.
 *  2. The rebrand-time registry entries below, each permission-checked.
 */
const registryDriveItems = driveOriginals.map<LibItem>((d) => ({
  id: d.fileId,
  ext: "mp4",
  title: d.title,
  kind: "video",
  mime: "video/mp4",
  modified: null,
  size: null,
  durationMs: d.durationMs,
  path: [],
}));

const driveShelf = (): LibItem[] => {
  const synced = libraryItems
    .filter((i) => i.kind === "video")
    .sort((a, b) => (b.modified ?? "").localeCompare(a.modified ?? ""))
    .slice(0, 8);
  const seen = new Set(registryDriveItems.map((i) => i.id));
  return [...registryDriveItems, ...synced.filter((i) => !seen.has(i.id))];
};

export default function Videos() {
  const { t, lang } = useI18n();
  const [sort, setSort] = useState<SortKey>("newest");
  const [cat, setCat] = useState<VideoCategory | "all">("all");
  const [shuffleKey, setShuffleKey] = useState(0);
  const [preview, setPreview] = useState<LibItem | null>(null);

  const counts = useMemo(() => {
    const map = new Map<VideoCategory, number>();
    for (const c of CATEGORIES) {
      map.set(c, videosByNewest().filter((v) => v.categories.includes(c)).length);
    }
    return map;
  }, []);

  const list = useMemo<ChannelVideo[]>(() => {
    const base = sort === "newest" ? videosByNewest() : videosByOldest();
    return cat === "all" ? base : base.filter((v) => v.categories.includes(cat));
  }, [sort, cat]);

  const pickCategory = (next: VideoCategory | "all") => {
    if (next !== cat) {
      setCat(next);
      setShuffleKey((k) => k + 1); // remounts the grid → 300ms staggered reshuffle
    }
  };

  const sortChip = (key: SortKey, label: string) => (
    <button
      key={key}
      onClick={() => setSort(key)}
      aria-pressed={sort === key}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
        sort === key
          ? "border-signal-400 bg-signal-500 text-white"
          : "border-ink-500 bg-ink-900 text-ink-300 hover:border-signal-400 hover:text-signal-400"
      }`}
    >
      <Clock size={12} aria-hidden="true" />
      {label}
    </button>
  );

  return (
    <>
      <PageHeader
        eyebrowEn={`${author.channel.name} · ${author.channel.handle}`}
        eyebrowBn={`${author.channel.name} · ${author.channel.handle}`}
        titleEn="The video library"
        titleBn="ভিডিও লাইব্রেরি"
        ledeEn="Every published video, time-sorted, filtered by the four things the channel actually covers. Hover a card to preview; the Drive shelf holds the channel's own files."
        ledeBn="প্রকাশিত প্রতিটি ভিডিও, সময় অনুযায়ী সাজানো, চ্যানেলের চারটি আসল বিষয়ে ফিল্টার করা। কার্ডে মাউস রাখলে প্রিভিউ; ড্রাইভ শেলফে চ্যানেলের নিজস্ব ফাইল।"
        lang={lang}
      />

      <section aria-label={t("Video filters", "ভিডিও ফিল্টার")} className="border-b border-ink-700 px-5 py-6 sm:px-8 lg:px-12">
        <div className="u-container flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* time sort */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t("Sort by time", "সময় অনুযায়ী সাজান")}>
            {sortChip("newest", t("Newest", "নতুন আগে"))}
            {sortChip("oldest", t("Oldest", "পুরোনো আগে"))}
          </div>

          {/* category filter — aria-pressed chips like the works page */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t("Filter by category", "বিষয় অনুযায়ী ফিল্টার")}>
            <button
              onClick={() => pickCategory("all")}
              aria-pressed={cat === "all"}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                cat === "all"
                  ? "border-volt-400 bg-volt-400 text-ink-950"
                  : "border-ink-500 bg-ink-900 text-ink-300 hover:border-volt-400 hover:text-volt-400"
              }`}
            >
              {t("All", "সব")} · {videosByNewest().length}
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => pickCategory(c)}
                aria-pressed={cat === c}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                  cat === c
                    ? "border-volt-400 bg-volt-400 text-ink-950"
                    : "border-ink-500 bg-ink-900 text-ink-300 hover:border-volt-400 hover:text-volt-400"
                }`}
              >
                {t(CATEGORY_LABEL[c].en, CATEGORY_LABEL[c].bn)} · {counts.get(c) ?? 0}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* the grid — keyed by the filter state so a change replays the shuffle */}
      <section aria-label={t("Videos", "ভিডিও")} className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="u-container">
          <div key={`${sort}-${cat}-${shuffleKey}`} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((v, i) => (
              <div
                key={v.slug}
                className="video-shuffle u-reveal u-reveal-visible"
                style={{ transitionDelay: `${Math.min(i * 30, 300)}ms` }}
              >
                <VideoCard video={v} />
              </div>
            ))}
          </div>
          {list.length === 0 && (
            <p className="py-16 text-center text-ink-300">{t("No videos in this category yet.", "এই বিষয়ে এখনো কোনো ভিডিও নেই।")}</p>
          )}
        </div>
      </section>

      {/* Drive originals — the channel's own files, fail-closed public */}
      {driveShelf().length > 0 && (
        <section aria-labelledby="drive-shelf-title" className="border-t border-ink-700 bg-ink-900 px-5 py-20 sm:px-8 lg:px-12">
          <div className="u-container">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="u-eyebrow mb-3 text-azure-400">{t("Drive originals", "ড্রাইভ ওরিজিনালস")}</p>
                <h2 id="drive-shelf-title" className="font-display text-3xl font-black uppercase text-ink-50 sm:text-4xl">
                  {t("The channel's own files", "চ্যানেলের নিজস্ব ফাইল")}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-300">
                  {t(
                    "Full-length originals hosted on Google Drive — preview in place, download, or open in Drive.",
                    "গুগল ড্রাইভে হোস্ট করা পূর্ণ ওরিজিনাল — এখানেই প্রিভিউ, ডাউনলোড বা ড্রাইভে খুলুন।",
                  )}
                </p>
              </div>
              <RouteLink
                href="/library"
                className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink-300 transition-colors hover:text-azure-400"
              >
                {t("Full library", "পূর্ণ লাইব্রেরি")} <ArrowUpRight size={14} aria-hidden="true" />
              </RouteLink>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {driveShelf().map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => setPreview(item)}
                    className="u-card-lift flex w-full flex-col rounded-2xl border border-ink-600 bg-ink-950 p-6 text-left"
                  >
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-ink-500 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-azure-400">
                      <FolderOpen size={12} aria-hidden="true" /> MP4 · {formatDuration(item.durationMs)}
                    </span>
                    <span className="font-display text-base font-black leading-snug text-ink-50">
                      {item.title}
                    </span>
                    <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400">
                      {t("Preview in place", "এখানেই প্রিভিউ")} →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <DocPreview item={preview} onClose={() => setPreview(null)} />
    </>
  );
}
