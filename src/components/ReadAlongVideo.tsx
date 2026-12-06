import { useState } from "react";
import { Play } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { playerEmbedUrl, thumbUrl, watchUrl, VIDEOS } from "@/content/videos";

/**
 * The "read along while the video plays" panel — a note's channel companion.
 *
 * Click-to-load like every other frame on this site: the note page ships a
 * thumbnail, and the YouTube player is mounted only when the reader asks.
 * On desktop the panel sticks beside the article so the text and the video
 * travel together; on phones it renders above the body, static.
 */
export function ReadAlongVideo({ videoId }: { videoId: string }) {
  const { t } = useI18n();
  const [playing, setPlaying] = useState(false);

  const video = VIDEOS.find((v) => v.id === videoId);
  // A note may reference an id that is no longer in the registry (a deleted
  // upload). Fail closed: no panel, no broken frame.
  if (!video) return null;

  return (
    <aside
      aria-label={t("Watch while you read", "পড়তে পড়তে দেখুন")}
      className="self-start lg:sticky lg:top-24"
    >
      <p className="u-eyebrow mb-3 text-neon-400">{t("Watch while you read", "পড়তে পড়তে দেখুন")}</p>
      <div className="u-cinema relative overflow-hidden rounded-2xl border border-cream-300 bg-black">
        {playing ? (
          <iframe
            src={playerEmbedUrl(video.id)}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <>
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`${t("Play", "চালাও")}: ${video.title}`}
              className="absolute inset-0 z-20"
            />
            <img
              src={thumbUrl(video.id)}
              alt=""
              width={480}
              height={360}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover opacity-80"
            />
            <span className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-signal-500 text-white shadow-[0_8px_30px_rgba(240,48,40,0.45)] transition-transform duration-200 hover:scale-105">
                <Play size={20} className="ml-0.5" fill="currentColor" />
              </span>
            </span>
          </>
        )}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-moss-400">{video.title}</p>
      <a
        href={watchUrl(video.id)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 inline-flex min-h-11 items-center text-xs font-bold text-volt-400 hover:underline"
      >
        {t("Open on YouTube instead", "বদলে ইউটিউবে খুলুন")}
        <span className="sr-only">({t("opens in a new tab", "নতুন ট্যাবে খুলবে")})</span>
      </a>
    </aside>
  );
}
