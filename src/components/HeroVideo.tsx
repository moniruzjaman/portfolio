import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import {
  embedUrl,
  thumbUrl,
  watchUrl,
  type ChannelVideo,
} from "@/content/videos";
import { author } from "@/lib/author";

/**
 * The 16:9 cinema stage for the hero: the latest video.
 *
 * At rest it is a poster frame with REC branding. Hover (or keyboard focus)
 * mounts the youtube-nocookie iframe with muted autoplay — the "hover to
 * preview" behaviour from the brief. Click mounts the full player with sound
 * (a user gesture, so browsers permit it; if policy still blocks autoplay the
 * native play button is right there).
 *
 * The panel is deliberately server-renderable: nothing mounts an iframe until
 * an interaction happens, so the prerendered HTML stays credential-free and
 * light, and the first paint downloads one image, not a player.
 */
export function HeroVideo({ video }: { video: ChannelVideo }) {
  const { t, lang } = useI18n();
  const [stage, setStage] = useState<"poster" | "preview" | "play">("poster");
  const hold = useRef<ReturnType<typeof setTimeout> | null>(null);
  const box = useRef<HTMLDivElement | null>(null);

  useEffect(() => () => { if (hold.current) clearTimeout(hold.current); }, []);

  const startPreview = () => {
    if (stage === "play") return;
    if (hold.current) clearTimeout(hold.current);
    hold.current = setTimeout(() => setStage("preview"), 300);
  };
  const stopPreview = () => {
    if (hold.current) clearTimeout(hold.current);
    if (stage === "preview") setStage("poster");
  };
  const play = () => {
    if (hold.current) clearTimeout(hold.current);
    setStage("play");
    box.current?.focus();
  };

  return (
    <figure className="relative">
      {/* cinema frame */}
      <div
        ref={box}
        tabIndex={-1}
        className="grain-strong surface-grid relative aspect-video overflow-hidden rounded-2xl border border-ink-600 bg-ink-900 shadow-[0_40px_90px_rgba(0,0,0,0.65)] outline-none"
        onMouseEnter={startPreview}
        onMouseLeave={stopPreview}
      >
        {/* corner brackets */}
        <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 z-20 h-5 w-5 border-l-2 border-t-2 border-signal-400/80" />
        <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 z-20 h-5 w-5 border-r-2 border-t-2 border-signal-400/80" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 z-20 h-5 w-5 border-b-2 border-l-2 border-signal-400/80" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 z-20 h-5 w-5 border-b-2 border-r-2 border-signal-400/80" />

        {/* REC chip */}
        <div aria-hidden="true" className="absolute left-6 top-6 z-20 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 backdrop-blur-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-signal-500" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/90">
            REC · {author.channel.handle}
          </span>
        </div>

        {stage === "poster" && (
          <img
            src={thumbUrl(video)}
            alt={video.title}
            width={1280}
            height={720}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {stage === "preview" && (
          <iframe
            src={embedUrl(video, { autoplay: true, controls: false })}
            title={video.title}
            allow="autoplay; encrypted-media"
            className="absolute inset-0 h-full w-full"
          />
        )}

        {stage === "play" && (
          <iframe
            src={embedUrl(video, { autoplay: true })}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        )}

        {/* poster overlay: headline + play button (poster & preview states) */}
        {stage !== "play" && (
          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
            <div className="max-w-xl">
              <p className="u-eyebrow mb-2 text-accent-live">
                {t("Latest video", "সর্বশেষ ভিডিও")} ·{" "}
                {new Date(video.publishedAt).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
              <h2 className="font-display text-xl font-black leading-tight text-white sm:text-2xl">
                {video.title}
              </h2>
            </div>
            <button
              onClick={play}
              className="group/play inline-flex min-h-11 items-center gap-3 self-start rounded-full bg-signal-500 px-6 py-3 font-bold text-white transition-transform hover:-translate-y-0.5 sm:self-auto"
            >
              <Play size={16} aria-hidden="true" className="transition-transform group-hover/play:scale-110" />
              {t("Play", "চালান")}
            </button>
          </div>
        )}
      </div>

      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-300">
          {t(
            "Hover to preview — click to play with sound.",
            "প্রিভিউ দেখতে মাউস রাখুন — শব্দসহ চালাতে ক্লিক করুন।",
          )}
        </p>
        <a
          href={watchUrl(video)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink-300 transition-colors hover:text-signal-400"
        >
          {t("Open on YouTube", "ইউটিউবে খুলুন")} <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  );
}
