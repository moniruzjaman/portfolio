import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { NotFound } from "@/pages/NotFound";
import { useI18n } from "@/lib/i18n";
import {
  CATEGORY_LABEL,
  driveOriginals,
  embedUrl,
  thumbUrl,
  videoBySlug,
  videosByNewest,
  watchUrl,
} from "@/content/videos";
import { formatDuration } from "@/lib/library";

/**
 * A single video: the full embed (privacy-preserving youtube-nocookie), the
 * authored summary, and its Drive original when one exists. Kept deliberately
 * light — the page is a waypoint to YouTube, not a rival player.
 */
export default function VideoDetail() {
  const { slug } = useParams();
  const { t, lang } = useI18n();
  const video = slug ? videoBySlug(slug) : undefined;

  if (!video) return <NotFound />;

  const related = videosByNewest().filter((v) => v.slug !== video.slug && v.categories.some((c) => video.categories.includes(c))).slice(0, 3);
  const drive = driveOriginals.find((d) => d.relatesTo === video.slug);

  return (
    <article className="px-5 pb-24 pt-32 sm:px-8 lg:px-12 lg:pt-36">
      <div className="u-container max-w-5xl">
        <Link
          href="/videos"
          className="mb-6 inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink-300 transition-colors hover:text-signal-400"
        >
          <ArrowLeft size={14} aria-hidden="true" /> {t("All videos", "সব ভিডিও")}
        </Link>

        <div className="relative aspect-video overflow-hidden rounded-2xl border border-ink-600 bg-ink-900 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
          <iframe
            src={embedUrl(video, { autoplay: true })}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <p className="u-eyebrow mb-3 text-signal-400">
              {video.categories
                .map((c) => (lang === "bn" ? CATEGORY_LABEL[c].bn : CATEGORY_LABEL[c].en))
                .join(" · ")}
            </p>
            <h1 tabIndex={-1} className="u-display text-3xl uppercase leading-[1.05] text-ink-50 outline-none sm:text-4xl">
              {video.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-300">
              {lang === "bn" ? video.summaryBn : video.summary}
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-400">
              {new Date(video.publishedAt).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <a
              href={watchUrl(video)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-signal-500 px-6 font-bold text-white transition-transform hover:-translate-y-0.5"
            >
              {t("Watch on YouTube", "ইউটিউবে দেখুন")} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <aside className="space-y-6">
            {drive && (
              <div className="rounded-2xl border border-ink-600 bg-ink-900 p-5">
                <p className="u-eyebrow mb-2 text-azure-400">{t("Drive original", "ড্রাইভ ওরিজিনাল")}</p>
                <p className="font-bold leading-snug text-ink-50">{drive.title}</p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400">
                  MP4 · {formatDuration(drive.durationMs)}
                </p>
                <a
                  href={`https://drive.google.com/file/d/${drive.fileId}/view`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-azure-400 hover:text-azure-300"
                >
                  {t("Open in Drive", "ড্রাইভে খুলুন")} <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>
            )}

            {related.length > 0 && (
              <div className="rounded-2xl border border-ink-600 bg-ink-900 p-5">
                <p className="u-eyebrow mb-4 text-ink-400">{t("More in this lane", "একই ঘরানায়")}</p>
                <ul className="space-y-4">
                  {related.map((v) => (
                    <li key={v.slug}>
                      <Link href={`/videos/${v.slug}`} className="group flex gap-3">
                        <img
                          src={thumbUrl(v)}
                          alt=""
                          width={120}
                          height={68}
                          loading="lazy"
                          className="h-14 w-24 shrink-0 rounded-lg border border-ink-700 object-cover"
                        />
                        <span className="min-w-0">
                          <span className="line-clamp-2 text-sm font-bold leading-snug text-ink-50 group-hover:text-signal-400">
                            {v.title}
                          </span>
                          <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400">
                            {v.publishedAt}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </article>
  );
}
