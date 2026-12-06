import { Link, useRoute } from "wouter";
import { useState } from "react";
import { ArrowLeft, MonitorPlay, X } from "lucide-react";
import { noteBySlug, notes, NOTE_TYPE_LABEL } from "@/content/notes";
import { embedUrl, videoBySlug } from "@/content/videos";
import { graphById } from "@/components/KnowledgeGraph";
import { Chip } from "@/components/Section";
import { useI18n } from "@/lib/i18n";
import { NotFound } from "./NotFound";

/**
 * Minimal, safe markdown renderer.
 *
 * Deliberately not a full markdown library: this content is authored in-repo by
 * one person, so a ~60-line renderer covering the subset actually used (headings,
 * paragraphs, lists, bold, italics, inline code, fenced code, blockquote, hr)
 * is a better trade than a parser dependency plus a sanitiser. Anything not
 * matched here renders as plain text — no raw HTML is ever injected.
 */
function renderInline(text: string, keyPrefix: string) {
  const out: React.ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    const key = `${keyPrefix}-${i++}`;
    if (tok.startsWith("**"))
      out.push(
        <strong key={key} className="font-bold text-ink-50">
          {tok.slice(2, -2)}
        </strong>,
      );
    else if (tok.startsWith("`"))
      out.push(
        <code
          key={key}
          className="rounded bg-ink-800/60 px-1.5 py-0.5 font-mono text-[0.85em] text-ink-200"
        >
          {tok.slice(1, -1)}
        </code>,
      );
    else out.push(<em key={key}>{tok.slice(1, -1)}</em>);
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function renderMarkdown(body: string) {
  const lines = body.split("\n");
  type Section = { heading: string | null; blocks: React.ReactNode[] };
  const sections: Section[] = [{ heading: null, blocks: [] }];
  let list: string[] = [];
  let para: string[] = [];
  let key = 0;

  const flushList = () => {
    if (!list.length) return;
    sections[sections.length - 1].blocks.push(
      <ul key={`ul-${key++}`} className="my-5 list-disc space-y-2 pl-6 text-ink-300">
        {list.map((li, i) => (
          <li key={i}>{renderInline(li, `li-${key}-${i}`)}</li>
        ))}
      </ul>,
    );
    list = [];
  };

  /**
   * Markdown paragraphs are soft-wrapped: one sentence spans several source
   * lines. Rendering each line as its own <p> shatters sentences into fragments
   * with paragraph gaps between them, so consecutive plain lines are buffered
   * and joined before being emitted.
   */
  const flushPara = () => {
    if (!para.length) return;
    sections[sections.length - 1].blocks.push(
      <p key={key++} className="my-4 text-[1.05rem] leading-[1.8] text-ink-300">
        {renderInline(para.join(" "), `p-${key}`)}
      </p>,
    );
    para = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith("```")) {
      flushPara();
      flushList();
      const lang = trimmed.slice(3).trim();
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) buf.push(lines[i++]);
      sections[sections.length - 1].blocks.push(
        <pre
          key={`pre-${key++}`}
          className="my-6 overflow-x-auto rounded-xl border border-ink-600 bg-ink-900 p-5 text-sm text-ink-50"
        >
          {lang && (
            <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400">
              {lang}
            </span>
          )}
          <code>{buf.join("\n")}</code>
        </pre>,
      );
      continue;
    }

    if (!trimmed) {
      flushPara();
      flushList();
      continue;
    }

    // H2 opens a new collapsible section (the review format: the piece folds
    // open section by section — brief block 3).
    if (trimmed.startsWith("## ")) {
      flushPara();
      flushList();
      sections.push({ heading: trimmed.slice(3), blocks: [] });
      continue;
    }
    if (trimmed.startsWith("### ")) {
      flushPara();
      flushList();
      sections[sections.length - 1].blocks.push(
        <h3 key={key++} className="mt-8 font-display text-xl font-bold text-ink-200">
          {renderInline(trimmed.slice(4), `h-${key}`)}
        </h3>,
      );
      continue;
    }
    if (/^[-*]\s+/.test(trimmed)) {
      flushPara();
      list.push(trimmed.replace(/^[-*]\s+/, ""));
      continue;
    }
    if (/^\d+\.\s+/.test(trimmed)) {
      flushPara();
      list.push(trimmed.replace(/^\d+\.\s+/, ""));
      continue;
    }
    if (trimmed.startsWith("> ")) {
      flushPara();
      flushList();
      sections[sections.length - 1].blocks.push(
        <blockquote
          key={key++}
          className="my-6 border-l-2 border-volt-400 pl-5 font-display text-lg italic text-signal-400"
        >
          {renderInline(trimmed.slice(2), `q-${key}`)}
        </blockquote>,
      );
      continue;
    }
    if (trimmed === "---") {
      flushPara();
      flushList();
      sections[sections.length - 1].blocks.push(<hr key={key++} className="my-10 border-ink-600" />);
      continue;
    }

    para.push(trimmed);
  }
  flushPara();
  flushList();
  return sections;
}

/**
 * The collapsible long-form renderer (review format): the intro renders open,
 * every H2 becomes a <details> section the reader folds at will. Print opens
 * everything (index.css print block).
 */
function ReviewSections({ body }: { body: string }) {
  const sections = renderMarkdown(body);
  return (
    <>
      {sections.map((s, i) =>
        s.heading === null ? (
          <div key={`intro-${i}`}>{s.blocks}</div>
        ) : (
          <details key={`sec-${i}`} className="rv-sec group my-6 rounded-xl border border-ink-700" open={i <= 2}>
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-xl bg-ink-900 px-5 py-3 transition-colors hover:bg-ink-850">
              <span className="font-display text-lg font-black text-ink-50 group-hover:text-signal-400">
                {s.heading}
              </span>
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-xs text-ink-400 transition-transform duration-200 group-open:rotate-45"
              >
                ＋
              </span>
            </summary>
            <div className="px-5 pb-4 pt-2">{s.blocks}</div>
          </details>
        ),
      )}
    </>
  );
}

export default function NoteDetail() {
  const { t, lang } = useI18n();
  // The route is mirrored under /bn (see App.tsx) — match the prefix the URL
  // actually carries, otherwise a bn URL would resolve to Not Found.
  const [, params] = useRoute(`/${lang === "bn" ? "bn/" : ""}notes/:slug`);
  const note = params ? noteBySlug(params.slug) : undefined;
  // Read-while-watch: the reviewed video floats beside the text once opened.
  const [watching, setWatching] = useState(false);
  const video = note?.videoSlug ? videoBySlug(note.videoSlug) : undefined;

  if (!note) return <NotFound />;

  const related = notes
    .filter((n) => n.slug !== note.slug && n.tags.some((t) => note.tags.includes(t)))
    .slice(0, 3);

  return (
    <>
      <article>
        <header className="border-b border-ink-600 px-5 pb-12 pt-36 sm:px-8 lg:px-12">
          <div className="u-container max-w-3xl">
            <Link
              href="/notes"
              className="mb-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-300 transition-colors hover:text-ink-50"
            >
              <ArrowLeft size={13} /> {t("All reviews", "সব রিভিউ")}
            </Link>

            <div className="mb-5 flex flex-wrap items-center gap-3">
              <Chip>{NOTE_TYPE_LABEL[note.type][lang]}</Chip>
              <span className="font-mono text-xs text-ink-400">{note.year}</span>
              <span className="font-mono text-xs text-ink-400">· {note.readingTime} min</span>
              {video && !watching && (
                <button
                  onClick={() => setWatching(true)}
                  className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-signal-500 px-4 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-transform hover:-translate-y-0.5"
                >
                  <MonitorPlay size={14} aria-hidden="true" />
                  {t("Watch while reading", "পড়তে পড়তে দেখুন")}
                </button>
              )}
            </div>

            <h1 className="font-display text-4xl font-black leading-[1.08] tracking-[-0.02em] text-ink-50 outline-none sm:text-5xl">
              {lang === "bn" && note.titleBn ? note.titleBn : note.title}
            </h1>

            {lang === "en" && note.titleBn && (
              <p className="mt-3 font-display text-xl text-ink-400">{note.titleBn}</p>
            )}

            <p className="mt-6 border-l-2 border-volt-400 pl-5 text-lg leading-relaxed text-ink-300">
              {note.summary}
            </p>

            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-400">
              {note.org}
            </p>
          </div>
        </header>

        <div className="px-5 py-14 sm:px-8 lg:px-12">
          <div className="u-container max-w-3xl">
            <div className="prose-none">
              <ReviewSections body={note.body} />
            </div>

            {/* expertise links */}
            <div className="mt-14 flex flex-wrap gap-2 border-t border-ink-600 pt-8">
              {note.expertise.map((eid) => {
                const g = graphById(eid);
                if (!g) return null;
                return (
                  <Link
                    key={eid}
                    href="/expertise"
                    className="inline-flex items-center gap-2 rounded-full border border-ink-600 bg-white px-4 py-2 text-xs font-bold text-ink-200 transition-colors hover:border-signal-500"
                  >
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: g.color }} />
                    {g.title}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-ink-600 bg-ink-900 px-5 py-16 sm:px-8 lg:px-12">
          <div className="u-container max-w-3xl">
            <p className="u-eyebrow mb-6 text-signal-400">{t("Related", "সম্পর্কিত")}</p>
            <div className="space-y-3">
              {related.map((n) => (
                <Link
                  key={n.slug}
                  href={`/notes/${n.slug}`}
                  className="block rounded-2xl border border-ink-600 bg-white p-5 transition-colors hover:border-ink-600"
                >
                  <h3 className="font-display text-lg font-black text-ink-50">
                    {lang === "bn" && n.titleBn ? n.titleBn : n.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-300">{n.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* floating read-while-watch player — mounts the iframe only when open,
          closes with its own button, and vanishes from print entirely. */}
      {watching && video && (
        <aside
          aria-label={t("Floating video player", "ভাসমান ভিডিও প্লেয়ার")}
          className="print-hide fixed bottom-4 right-4 z-40 w-[min(340px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-ink-600 bg-ink-900 shadow-[0_24px_60px_rgba(0,0,0,0.7)]"
        >
          <div className="flex items-center justify-between gap-2 border-b border-ink-700 px-3 py-2">
            <p className="u-eyebrow truncate text-signal-400">{t("Now watching", "এখন দেখা হচ্ছে")}</p>
            <button
              onClick={() => setWatching(false)}
              aria-label={t("Close player", "প্লেয়ার বন্ধ করুন")}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-600 text-ink-300 hover:bg-ink-850 hover:text-ink-50"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
          <div className="aspect-video bg-black">
            <iframe
              src={embedUrl(video, { autoplay: true })}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              className="h-full w-full"
            />
          </div>
        </aside>
      )}
    </>
  );
}
