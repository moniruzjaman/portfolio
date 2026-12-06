import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { CATEGORY_LABEL, thumbUrl, watchUrl, type ChannelVideo } from "@/content/videos";

/**
 * The library card: YouTube thumbnail at rest; on hover (or focus) the
 * privacy-preserving youtube-nocookie iframe is MOUNTED with muted autoplay —
 * nothing is requested from YouTube until the visitor intends to watch.
 * Unmounting on leave stops the request entirely, so there is no orphaned
 * stream and no autoplay anywhere without hover intent or a click.
 */
export function VideoCard({ video, compact = false }: { video: ChannelVideo; compact?: boolean }) {
  const { t, lang } = useI18n();
  const [preview, setPreview] = useState(false);
  const hold = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (hold.current) clearTimeout(hold.current); }, []);

  const start = () => {
    // Small intent delay so a mouse crossing the grid does not spawn streams.
    if (hold.current) clearTimeout(hold.current);
    hold.current = setTimeout(() => setPreview(true), 350);
  };
  const stop = () => {
    if (hold.current) clearTimeout(hold.current);
    setPreview(false);
  };

  return (
    <article
      className="video-shuffle u-card-lift group relative overflow-hidden rounded-2xl border border-ink-600 bg-ink-900"
      onMouseEnter={start}
      onMouseLeave={stop}
    >
      {/* 16:9 stage */}
      <div className="relative aspect-video overflow-hidden bg-ink-950">
        <img
          src={thumbUrl(video)}
          alt=""
          width={480}
          height={270}
          loading="lazy"
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            preview ? "opacity-0" : "opacity-100"
          }`}
        />
        {preview && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&mute=1&controls=0&rel=0&modestbranding=1&playsinline=1`}
            title={video.title}
            allow="autoplay; encrypted-media"
            className="absolute inset-0 h-full w-full"
            tabIndex={-1}
          />
        )}
        {/* play affordance */}
        <a
          href={watchUrl(video)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t("Watch", "দেখুন")}: ${video.title} (${t("opens YouTube", "ইউটিউবে খুলবে")})`}
          className="absolute inset-0 flex items-end justify-start p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-signal-500 px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-lg">
            {t("Watch", "দেখুন")} <ArrowUpRight size={12} aria-hidden="true" />
          </span>
        </a>
      </div>

      <div className={compact ? "p-4" : "p-5"}>
        <p className="u-eyebrow mb-2 text-ink-400">
          {video.categories
            .slice(0, 2)
            .map((c) => (lang === "bn" ? CATEGORY_LABEL[c].bn : CATEGORY_LABEL[c].en))
            .join(" · ")}
        </p>
        <h3 className="font-display font-black leading-snug text-ink-50 group-hover:text-signal-400">
          <span className={compact ? "line-clamp-2 text-sm" : "line-clamp-2 text-base"}>
            {video.title}
          </span>
        </h3>
        {!compact && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-300">{video.summary}</p>
        )}
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400">
          {new Date(video.publishedAt).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </p>
      </div>

      <Link
        href={`/videos/${video.slug}`}
        aria-label={`${video.title} — ${t("details", "বিস্তারিত")}`}
        className="mx-5 mb-4 inline-flex min-h-11 items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-azure-400 hover:text-azure-300"
      >
        {t("Video details", "ভিডিওর বিস্তারিত")} <ArrowUpRight size={12} aria-hidden="true" />
      </Link>
    </article>
  );
}
