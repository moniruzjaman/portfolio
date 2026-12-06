import { useLayoutEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import {
  VIDEO_CATEGORY_LABEL,
  type ChannelVideo,
  type VideoCategory,
} from "@/content/videos";
import { VideoCard } from "@/components/VideoCard";

type Filter = "all" | VideoCategory;

const FILTERS: Filter[] = ["all", "greenloop", "field-guide", "program", "concept"];

/**
 * Chronological video library with category filters. The theme brief asks for
 * a 300ms shuffle when the filter changes: cards FLIP from their previous
 * position to the new one (First-Last-Invert-Play) instead of teleporting.
 *
 * The animation is a pure presentation effect and is skipped entirely for
 * prefers-reduced-motion — the cards just re-arrange, instantly.
 */
export function VideoShelf({ videos, headingId }: { videos: ChannelVideo[]; headingId?: string }) {
  const { t, lang } = useI18n();
  const [filter, setFilter] = useState<Filter>("all");

  const shown = videos.filter((v) => filter === "all" || v.category === filter);

  const gridRef = useRef<HTMLDivElement>(null);
  const prevRects = useRef(new Map<string, DOMRect>());

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ── FIRST (positions from before this render) are in prevRects.
    const next = new Map<string, DOMRect>();
    const deltas: Array<{ el: HTMLElement; dx: number; dy: number }> = [];

    for (const el of Array.from(grid.children)) {
      const key = el.getAttribute("data-video-id");
      if (!key || !(el instanceof HTMLElement)) continue;
      const rect = el.getBoundingClientRect();
      next.set(key, rect);
      const prev = prevRects.current.get(key);
      if (prev) deltas.push({ el, dx: prev.left - rect.left, dy: prev.top - rect.top });
    }

    // ── INVERT + PLAY
    if (!reduce && deltas.some((d) => d.dx || d.dy)) {
      for (const { el, dx, dy } of deltas) {
        el.style.transition = "none";
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      }
      // force reflow so the inverted positions are committed before playing
      void grid.offsetHeight;
      for (const { el } of deltas) {
        el.style.transition = "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)";
        el.style.transform = "";
      }
    }

    // ── LAST: remember positions for the next pass
    prevRects.current = next;
  }, [filter]);

  const count = (f: Filter) =>
    f === "all" ? videos.length : videos.filter((v) => v.category === f).length;

  return (
    <div>
      {/* Filter rail */}
      <div
        role="group"
        aria-label={t("Filter videos by series", "সিরিজ অনুযায়ী ভিডিও ছাঁকুন")}
        className="mb-8 flex flex-wrap gap-2"
      >
        {FILTERS.map((f) => {
          const active = filter === f;
          const label = f === "all" ? t("All", "সব") : VIDEO_CATEGORY_LABEL[f][lang];
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors duration-200 ${
                active
                  ? "border-signal-500 bg-signal-500 text-white"
                  : "border-cream-300 bg-cream-50 text-moss-400 hover:border-forest-400 hover:text-forest-900"
              }`}
            >
              {label}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[9px] ${
                  active ? "bg-white/20" : "bg-cream-200 text-moss-400"
                }`}
              >
                {count(f)}
              </span>
            </button>
          );
        })}
      </div>

      <div
        ref={gridRef}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        aria-labelledby={headingId}
        aria-live="polite"
      >
        {shown.map((v) => (
          <div key={v.id} data-video-id={v.id}>
            <VideoCard video={v} />
          </div>
        ))}
      </div>
    </div>
  );
}
