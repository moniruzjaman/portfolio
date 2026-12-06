import { useState } from "react";
import { Play } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import {
  previewEmbedUrl,
  thumbUrl,
  watchUrl,
  VIDEO_CATEGORY_LABEL,
  type ChannelVideo,
} from "@/content/videos";

/**
 * One video card of the library — a 16:9 thumbnail that plays a silent,
 * muted preview while the pointer hovers (the theme's signature behaviour).
 *
 * Discipline borrowed from the Drive preview: the YouTube frame is mounted
 * only while the hover actually happens, so nothing is requested from
 * YouTube for a visitor who never asks — no cookies, no autoplay on load,
 * no network cost. Touch and keyboard visitors go straight to the watch
 * page via the card's link. Honoured for prefers-reduced-motion: no preview,
 * the thumbnail stays.
 */
export function VideoCard({
  video,
  index,
  /** Bump when the shuffle re-orders cards so FLIP can re-measure them. */
  className = "",
}: {
  video: ChannelVideo;
  index?: number;
  className?: string;
}) {
  const { t, lang } = useI18n();
  const [previewing, setPreviewing] = useState(false);

  const start = () => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPreviewing(true);
  };
  const stop = () => setPreviewing(false);

  const cat = VIDEO_CATEGORY_LABEL[video.category][lang];

  return (
    <article
      className={`u-card-lift group relative flex flex-col overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 ${className}`}
      onMouseEnter={start}
      onMouseLeave={stop}
    >
      <div className="u-cinema relative bg-black">
        <a
          href={watchUrl(video.id)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${video.title} — ${t("watch on YouTube", "ইউটিউবে দেখুন")} (${t("opens in a new tab", "নতুন ট্যাবে খুলবে")})`}
          className="absolute inset-0 z-20"
        >
          <span className="sr-only">{video.title}</span>
        </a>

        <img
          src={thumbUrl(video.id)}
          alt=""
          width={480}
          height={360}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-85 transition-opacity duration-200 group-hover:opacity-100"
        />

        {previewing && (
          <iframe
            src={previewEmbedUrl(video.id)}
            title={video.title}
            aria-hidden="true"
            tabIndex={-1}
            allow="autoplay; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          />
        )}

        {/* REC dot + play badge — the studio frame */}
        <span className="pointer-events-none absolute left-3 top-3 z-30 inline-flex items-center gap-1.5 rounded-full bg-signal-500 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
          REC
        </span>
        <span className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-signal-500 text-white shadow-[0_8px_30px_rgba(240,48,40,0.45)] transition-transform duration-200 group-hover:scale-110">
            <Play size={18} className="ml-0.5" fill="currentColor" />
          </span>
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="u-eyebrow text-neon-400">{cat}</span>
          <span className="font-mono text-[10px] text-moss-400">{video.date}</span>
        </div>
        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-forest-900">
          {video.title}
        </h3>
        {video.blurb && (
          <p className="line-clamp-2 text-xs leading-relaxed text-moss-400">{video.blurb}</p>
        )}
        {typeof index === "number" && <span className="sr-only">#{index + 1}</span>}
      </div>
    </article>
  );
}
