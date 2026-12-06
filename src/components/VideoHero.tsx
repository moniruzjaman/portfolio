import { useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { previewEmbedUrl, thumbUrl, watchUrl, type ChannelVideo } from "@/content/videos";
/**
 * The hero's cinematic 16:9 block — the latest upload. Hover plays a silent
 * muted preview (frame mounted on hover only); the whole block links to the
 * watch page so keyboard and touch visitors get the same destination.
 */
export function VideoHero({ video }: { video: ChannelVideo }) {
  const { t } = useI18n();
  const [previewing, setPreviewing] = useState(false);

  const start = () => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPreviewing(true);
  };
  const stop = () => setPreviewing(false);

  return (
    <figure
      className="group relative"
      onMouseEnter={start}
      onMouseLeave={stop}
    >
      {/* Neon corner ticks — the studio framing */}
      <span
        aria-hidden="true"
        className="absolute -left-2 -top-2 z-30 h-5 w-5 border-l-2 border-t-2 border-neon-400"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-2 -right-2 z-30 h-5 w-5 border-b-2 border-r-2 border-neon-400"
      />

      <div className="u-cinema paper-noise relative overflow-hidden rounded-2xl border border-cream-300 bg-black shadow-[0_30px_80px_rgba(0,0,0,0.7)]">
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
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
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

        {/* cinematic gradient leg for the overlay text */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/10 to-transparent"
        />

        <span className="pointer-events-none absolute left-4 top-4 z-30 inline-flex items-center gap-2 rounded-full bg-signal-500 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white">
          <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
          {t("Latest upload", "সর্বশেষ আপলোড")}
        </span>
      </div>

      {/* figcaption is a direct child of figure, positioned over the frame */}
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-4 p-5 sm:p-6">
        <div className="min-w-0">
          <p className="u-eyebrow mb-2 text-neon-400">AgriWisdomBd</p>
          <p className="line-clamp-2 max-w-lg text-lg font-black leading-tight text-white sm:text-xl">
            {video.title}
          </p>
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-black sm:inline-flex">
          <Play size={13} fill="currentColor" />
          {t("Watch", "দেখুন")}
          <ArrowUpRight size={13} />
        </span>
      </figcaption>
    </figure>
  );
}
