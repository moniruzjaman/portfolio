import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { flagshipRepos } from "@/lib/curation";
import { primaryEndpoint } from "@/lib/data";
import { FREE_LINE, STACK_LINES, STACK_RANGE, type StackLine } from "@/content/recommendations";

type Row =
  | { kind: "app"; id: string; title: string; url: string | null; price: 0; line: { en: string; bn: string } }
  | { kind: "line"; row: StackLine };

/**
 * "What the stack costs at $X" — the theme's recommendation slider, adapted
 * honestly: the budget moves and the rows re-sort in real time between what
 * fits now and what unlocks next. Apps are free (they are live public sites);
 * the three priced rows are vendor list prices transcribed in
 * src/content/recommendations.ts. The re-sort is direct and real-time; rows
 * cross-fade via CSS opacity so the swap stays legible.
 */
export function StackSlider() {
  const { t, lang } = useI18n();
  const [budget, setBudget] = useState(0);

  const apps = flagshipRepos()
    .slice(0, 3)
    .map((r) => ({
      kind: "app" as const,
      id: r.name,
      title: r.title,
      url: primaryEndpoint(r)?.url ?? null,
      price: 0 as const,
      line: FREE_LINE,
    }));

  const rows: Row[] = [
    ...apps,
    ...STACK_LINES.map((row) => ({ kind: "line" as const, row })),
  ];

  const fits = (r: Row) => (r.kind === "app" ? 0 : r.row.priceUsd) <= budget + 1e-9;
  const priceOf = (r: Row) => (r.kind === "app" ? 0 : r.row.priceUsd);
  const titleOf = (r: Row) => (r.kind === "app" ? r.title : r.row.title);
  const sorted = [...rows].sort((a, b) => {
    const fa = fits(a) ? 0 : 1;
    const fb = fits(b) ? 0 : 1;
    if (fa !== fb) return fa - fb;
    // within a group: the strongest fit first — highest price that fits, then
    // the cheapest unlock; ties resolve alphabetically for stable prerender.
    return fits(a) && fits(b)
      ? priceOf(b) - priceOf(a) || titleOf(a).localeCompare(titleOf(b))
      : priceOf(a) - priceOf(b) || titleOf(a).localeCompare(titleOf(b));
  });

  const onSlide = (value: number) => {
    // Real-time re-sort: the state change is never gated behind an animation
    // API (a backgrounded document can swallow view-transition callbacks).
    // Rows glide via the CSS opacity transition below; the reorder itself is
    // instant — honest on every platform, reduced-motion included.
    setBudget(value);
  };

  return (
    <div>
      {/* Budget rail */}
      <div className="mb-8 rounded-2xl border border-cream-300 bg-cream-50 p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <label htmlFor="stack-budget" className="u-eyebrow text-neon-400">
            {t("Monthly budget", "মাসিক বাজেট")}
          </label>
          <output
            htmlFor="stack-budget"
            className="font-mono text-2xl font-bold text-signal-400"
            aria-live="polite"
          >
            ${budget % 1 === 0 ? budget.toFixed(0) : budget.toFixed(2)}
            <span className="text-sm text-moss-400"> {t("/ month", "/ মাস")}</span>
          </output>
        </div>
        <input
          id="stack-budget"
          type="range"
          min={STACK_RANGE.min}
          max={STACK_RANGE.max}
          step={STACK_RANGE.step}
          value={budget}
          onChange={(e) => onSlide(Number(e.target.value))}
          className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-cream-300 accent-signal-500"
          style={{ accentColor: "var(--color-signal-500)" }}
        />
        <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-moss-400">
          <span>$0 · {t("free tier", "ফ্রি টিয়ার")}</span>
          <span>$25</span>
        </div>
      </div>

      <ul className="grid gap-4 md:grid-cols-2">
        {sorted.map((r) => {
          const fitsNow = fits(r);
          const common = `flex h-full flex-col rounded-2xl border p-5 transition-opacity duration-300 ${
            fitsNow
              ? "border-cream-300 bg-cream-50 opacity-100"
              : "border-cream-300 bg-cream-50 opacity-45"
          }`;
          return (
            <li key={r.kind === "app" ? r.id : r.row.id}>
              {r.kind === "app" ? (
                <div className={common}>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-neon-400 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-black">
                      $0 · {t("free", "ফ্রি")}
                    </span>
                    <span className="u-eyebrow text-moss-400">{t("Published app", "প্রকাশিত অ্যাপ")}</span>
                  </div>
                  <h3 className="text-base font-black leading-snug text-forest-900">{r.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-moss-400">{r.line[lang]}</p>
                  {r.url && (
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-volt-400 hover:underline"
                    >
                      {t("Open the app", "অ্যাপটি খুলুন")} <ArrowUpRight size={13} />
                      <span className="sr-only">({t("opens in a new tab", "নতুন ট্যাবে খুলবে")})</span>
                    </a>
                  )}
                </div>
              ) : (
                <div className={common}>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-signal-500 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                      ${r.row.priceUsd % 1 === 0 ? r.row.priceUsd : r.row.priceUsd.toFixed(2)}
                      {t("/mo", "/মাস")}
                    </span>
                    <span className="u-eyebrow text-moss-400">
                      {fitsNow ? t("fits this budget", "বাজেটের ভেতরে") : t("unlocks later", "পরে খুলবে")}
                    </span>
                  </div>
                  <h3 className="text-base font-black leading-snug text-forest-900">
                    {lang === "bn" ? r.row.titleBn : r.row.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-moss-400">
                    {lang === "bn" ? r.row.whyBn : r.row.why}
                  </p>
                  {!fitsNow && (
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-signal-400">
                      {t(
                        `unlocks at $${r.row.priceUsd % 1 === 0 ? r.row.priceUsd : r.row.priceUsd.toFixed(2)}/mo`,
                        `$${r.row.priceUsd % 1 === 0 ? r.row.priceUsd : r.row.priceUsd.toFixed(2)}/মাসে খুলবে`,
                      )}
                    </p>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <p className="mt-6 text-xs leading-relaxed text-moss-400">
        {t(
          "Prices are vendor list prices transcribed in src/content/recommendations.ts — re-verify before a purchase decision. Every published app stays free.",
          "মূল্যগুলো ভেন্ডরের প্রকাশিত তালিকা মূল্য (src/content/recommendations.ts) — কেনার সিদ্ধান্তের আগে যাচাই করুন। প্রতিটি প্রকাশিত অ্যাপ বিনামূল্যেই থাকবে।",
        )}
      </p>
    </div>
  );
}
