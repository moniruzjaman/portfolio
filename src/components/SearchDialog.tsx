import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "wouter";
import { Search, CornerDownLeft } from "lucide-react";
import { repos, meta } from "@/lib/data";
import { summaryFor, titleFor } from "@/lib/curation";
import { libraryItems, KIND_LABEL } from "@/lib/library";
import { notes } from "@/content/notes";
import { videos, CATEGORY_LABEL } from "@/content/videos";
import { useI18n } from "@/lib/i18n";

/**
 * A small hand-rolled scorer rather than a search dependency.
 *
 * Why: the corpus is ~50 records with short, well-known names. Orama would add a
 * WASM bundle and a lazy-load hop to save an afternoon of ranking work. Prefix
 * match > word-start match > substring, with a mild recency tiebreak — that
 * ordering matches how people actually type repo names.
 *
 * The dialog renders OUTSIDE <main> (see App.tsx), so the legacy-surface token
 * remap never reaches it — left on the v1 palette it would show a light panel
 * on a permanently dark site. It therefore carries ink tokens directly, and it
 * indexes all four registries: on a video-first site, a search that cannot
 * find a video is broken.
 */
type Hit = {
  kind: "repo" | "note" | "doc" | "video";
  title: string;
  subtitle: string;
  href: string;
  score: number;
};

function score(query: string, ...fields: string[]): number {
  const q = query.toLowerCase().trim();
  if (!q) return 0;
  let best = 0;
  for (const raw of fields) {
    const f = (raw ?? "").toLowerCase();
    if (!f) continue;
    if (f === q) best = Math.max(best, 100);
    else if (f.startsWith(q)) best = Math.max(best, 80);
    else if (f.split(/[\s\-_/.]+/).some((w) => w.startsWith(q))) best = Math.max(best, 60);
    else if (f.includes(q)) best = Math.max(best, 40);
  }
  return best;
}

/**
 * Interaction #5 — the rotating search prompt. Every prompt resolves to real
 * registry content (the fertilizer-handbook video, the GreenLoop explainers,
 * the family-card video), so a visitor can type what they just read and land
 * somewhere. English and Bangla carry equal prompts.
 *
 * The animation walks GRAPHEMES, not code points: Bangla conjuncts and vowel
 * signs span several code points, and a naive slice renders a half-formed
 * glyph for a frame. Intl.Segmenter when the browser has it, code points
 * otherwise. prefers-reduced-motion removes the animation rather than
 * shortening it (design-system §6): the first prompt renders whole and static.
 */
const PROMPTS_EN = [
  "Search videos, works, notes and library…",
  "Try “fertilizer handbook”…",
  "Try “GreenLoop”…",
  "Try “family card”…",
];

const PROMPTS_BN = [
  "ভিডিও, কাজ, নোট ও লাইব্রেরি খুঁজুন…",
  "লিখুন “সার হাতবই”…",
  "লিখুন “GreenLoop”…",
  "লিখুন “ফ্যামিলি কার্ড”…",
];

function graphemes(s: string): string[] {
  const Seg = (
    Intl as unknown as {
      Segmenter?: new (
        locale?: string,
        options?: { granularity?: "grapheme" | "word" | "sentence" },
      ) => { segment(input: string): Iterable<{ segment: string }> };
    }
  ).Segmenter;
  if (Seg) {
    return Array.from(new Seg(undefined, { granularity: "grapheme" }).segment(s), (g) => g.segment);
  }
  return Array.from(s);
}

function useTypewriterPrompt(open: boolean, bn: boolean): string {
  const [text, setText] = useState("");

  useEffect(() => {
    if (!open) return;
    const prompts = bn ? PROMPTS_BN : PROMPTS_EN;
    // Reduced motion: no typing loop at all — a static, complete prompt.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(prompts[0]);
      return;
    }
    const glyphs = prompts.map(graphemes);
    let p = 0;
    let n = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const cur = glyphs[p];
      if (!deleting) {
        n += 1;
        setText(cur.slice(0, n).join(""));
        if (n >= cur.length) {
          deleting = true;
          timer = setTimeout(tick, 2200); // hold the complete prompt
          return;
        }
        timer = setTimeout(tick, 55);
      } else {
        n -= 1;
        setText(cur.slice(0, n).join(""));
        if (n <= 0) {
          deleting = false;
          p = (p + 1) % glyphs.length;
          timer = setTimeout(tick, 420); // a beat between prompts
          return;
        }
        timer = setTimeout(tick, 24);
      }
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [open, bn]);

  return text;
}

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const [, navigate] = useLocation();
  const { t, lang } = useI18n();
  // The prompt types itself while the field is empty; a typed query hides any
  // placeholder natively, so the loop never fights the visitor's input.
  const prompt = useTypewriterPrompt(open, lang === "bn");

  useEffect(() => {
    if (open) {
      // Focus after paint so the dialog is mounted and the caret lands correctly.
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  // The dialog resets itself when it closes rather than when it opens: every
  // close path funnels through here, so no state-reset effect is needed.
  const close = () => {
    setQ("");
    setCursor(0);
    onClose();
  };

  const hits = useMemo<Hit[]>(() => {
    if (q.trim().length < 1) return [];
    const repoHits: Hit[] = repos
      .map((r) => ({
        kind: "repo" as const,
        title: titleFor(r, lang),
        subtitle: summaryFor(r, lang) || r.name,
        href: `/works/${r.slug}`,
        score:
          score(
            q,
            r.name,
            titleFor(r, "en"),
            titleFor(r, "bn"),
            summaryFor(r, "en"),
            summaryFor(r, "bn"),
            ...(r.topics ?? []),
          ) +
          // Recency is measured against the sync timestamp, not the clock: the
          // score is pure (stable across renders and identical on server/client).
          (new Date(r.pushedAt).getTime() - new Date(meta.generatedAt).getTime() < 86_400_000 * 30
            ? 5
            : 0),
      }))
      .filter((h) => h.score > 0);

    // The video registry is indexed like everything else. Titles stay exactly
    // as published — often Bangla already (see content/videos.ts), so there
    // is no alternate title to swap in.
    const videoHits: Hit[] = videos
      .map((v) => ({
        kind: "video" as const,
        title: v.title,
        subtitle: v.categories
          .slice(0, 2)
          .map((c) => (lang === "bn" ? CATEGORY_LABEL[c].bn : CATEGORY_LABEL[c].en))
          .join(" · "),
        href: `/videos/${v.slug}`,
        score: score(q, v.title, v.summary, v.summaryBn, ...v.categories),
      }))
      .filter((h) => h.score > 0);

    const noteHits: Hit[] = notes
      .map((n) => ({
        kind: "note" as const,
        title: lang === "bn" && n.titleBn ? n.titleBn : n.title,
        subtitle: `${n.type} · ${n.year ?? ""}`.trim(),
        href: `/notes/${n.slug}`,
        score: score(q, n.title, n.titleBn ?? "", n.summary ?? "", ...(n.tags ?? [])),
      }))
      .filter((h) => h.score > 0);

    const docHits: Hit[] = libraryItems
      .map((d) => ({
        kind: "doc" as const,
        title: d.title,
        subtitle: `${KIND_LABEL[d.kind].en} · ${d.modified?.slice(0, 4) ?? ""}`.trim(),
        href: "/library",
        score: score(q, d.title, d.path.join(" ")),
      }))
      .filter((h) => h.score > 0);

    return [...repoHits, ...videoHits, ...noteHits, ...docHits]
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
  }, [q, lang]);

  if (!open) return null;

  const go = (h: Hit) => {
    navigate(h.href, { replace: false });
    close();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center p-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label={t("Search", "অনুসন্ধান")}
    >
      {/* The scrim is a real button so pointer users can dismiss; keyboard users
          have Esc in the input. It sits under the panel, which is opaque. */}
      <button
        type="button"
        tabIndex={-1}
        aria-label={t("Close search", "অনুসন্ধান বন্ধ করুন")}
        onClick={close}
        className="absolute inset-0 h-full w-full cursor-default bg-ink-950/80 backdrop-blur-sm"
      />
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-ink-600 bg-ink-900 shadow-[0_30px_80px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-3 border-b border-ink-700 px-4">
          <Search size={17} className="shrink-0 text-ink-300" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setCursor(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setCursor((c) => Math.min(c + 1, hits.length - 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setCursor((c) => Math.max(c - 1, 0));
              }
              if (e.key === "Enter" && hits[cursor]) go(hits[cursor]);
            }}
            placeholder={prompt}
            className="w-full bg-transparent py-4 text-sm text-ink-50 outline-none placeholder:text-ink-300"
            aria-label={t("Search", "অনুসন্ধান")}
          />
          <kbd className="hidden shrink-0 rounded border border-ink-500 px-1.5 py-0.5 font-mono text-[10px] text-ink-400 sm:block">
            ESC
          </kbd>
        </div>

        <div className="max-h-[52vh] overflow-y-auto">
          {q.trim() === "" && (
            <p className="px-4 py-8 text-center text-sm text-ink-300">
              {t("Type to search", "খুঁজতে লিখুন")}
            </p>
          )}
          {q.trim() !== "" && hits.length === 0 && (
            <p className="px-4 py-8 text-center text-sm text-ink-300">
              {t("No matches", "কিছু মেলেনি")}
            </p>
          )}
          {hits.map((h, i) => (
            <button
              key={h.href}
              onMouseEnter={() => setCursor(i)}
              onClick={() => go(h)}
              className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                i === cursor ? "bg-ink-800" : ""
              }`}
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-ink-50">{h.title}</span>
                <span className="mt-0.5 block truncate text-xs text-ink-300">{h.subtitle}</span>
              </span>
              <span className="flex shrink-0 items-center gap-2">
                <span className="u-eyebrow text-ink-400">
                  {h.kind === "repo"
                    ? t("Work", "কাজ")
                    : h.kind === "video"
                      ? t("Video", "ভিডিও")
                      : h.kind === "doc"
                        ? t("Library", "লাইব্রেরি")
                        : t("Note", "নোট")}
                </span>
                {i === cursor && <CornerDownLeft size={13} className="text-signal-400" />}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-ink-700 px-4 py-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400">
            {t(
              `${repos.length} works · ${videos.length} videos · ${notes.length} notes · ${libraryItems.length} docs`,
              `${videos.length} ভিডিও · ${repos.length} কাজ · ${notes.length} নোট · ${libraryItems.length} নথি`,
            )}
          </span>
          <span className="font-mono text-[10px] text-ink-400">↑↓ ↵</span>
        </div>
      </div>
    </div>
  );
}
