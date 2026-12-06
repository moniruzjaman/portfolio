import { useMemo, useRef, useState } from "react";
import { Link } from "wouter";
import { AlertTriangle, ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { PageHeader } from "@/components/Section";
import { useI18n } from "@/lib/i18n";
import {
  PICK_CATEGORIES,
  PICK_CATEGORY_LABEL,
  picksByPrice,
  type Pick,
  type PickCategory,
} from "@/content/picks";

/**
 * Block 4 — "What I'd Buy at $X".
 *
 * The slider is the page: drag the budget and the list re-sorts in place —
 * in-budget picks (best at the top of the budget first), the stretch tier
 * (just past it), and the rest. Sorting is pure math on last-noted street
 * prices; nothing is re-priced and no live quote is claimed (design-system §7).
 * Every card carries its `watchOut` — the failure mode travels with the pick.
 */

const MAX = 2000;

type Tier = "in" | "stretch" | "beyond";

const classify = (p: Pick, x: number): Tier =>
  p.priceUSD <= x ? "in" : p.priceUSD <= x * 1.5 ? "stretch" : "beyond";

export default function BuyGuide() {
  const { t, lang } = useI18n();
  const [budget, setBudget] = useState(250);
  const [cat, setCat] = useState<PickCategory | "all">("all");
  const gridKey = useRef(0);

  const tiered = useMemo(() => {
    const base = cat === "all" ? picksByPrice() : picksByPrice().filter((p) => p.category === cat);
    const groups: Record<Tier, Pick[]> = { in: [], stretch: [], beyond: [] };
    for (const p of base) groups[classify(p, budget)].push(p);
    // In-budget: best-first = highest price that still fits the budget.
    groups.in.sort((a, b) => b.priceUSD - a.priceUSD);
    groups.stretch.sort((a, b) => a.priceUSD - b.priceUSD);
    groups.beyond.sort((a, b) => a.priceUSD - b.priceUSD);
    return groups;
  }, [budget, cat]);

  const tierClass: Record<Tier, string> = {
    in: "text-signal-400",
    stretch: "text-volt-400",
    beyond: "text-ink-300",
  };

  const section = (tier: Tier, titleEn: string, titleBn: string, blurbEn: string, blurbBn: string) =>
    tiered[tier].length > 0 && (
      <div key={tier} className="mt-10 first:mt-0">
        <div className="mb-4 flex items-baseline gap-3">
          <h2 className={`font-display text-xl font-black uppercase tracking-tight ${tierClass[tier]}`}>
            {lang === "bn" ? titleBn : titleEn}
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400">
            {tiered[tier].length}
          </span>
        </div>
        <p className="mb-5 text-sm leading-relaxed text-ink-300">{lang === "bn" ? blurbBn : blurbEn}</p>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {tiered[tier].map((p, i) => (
            <article
              key={`${budget}-${cat}-${gridKey.current}-${p.slug}`}
              className="video-shuffle u-reveal u-reveal-visible u-card-lift flex flex-col rounded-2xl border border-ink-600 bg-ink-900 p-6"
              style={{ transitionDelay: `${Math.min(i * 40, 240)}ms` }}
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="rounded-full border border-ink-500 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-300">
                  {lang === "bn" ? PICK_CATEGORY_LABEL[p.category].bn : PICK_CATEGORY_LABEL[p.category].en}
                </span>
                <span className="font-display text-2xl font-black text-ink-50">
                  ${p.priceUSD}
                </span>
              </div>
              <h3 className="font-display text-lg font-black leading-snug text-ink-50">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-300">{p.oneLiner}</p>
              <p className="mt-4 flex gap-2 rounded-xl border border-ink-700 bg-ink-950 p-3 text-xs leading-relaxed text-ink-200">
                <AlertTriangle size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-signal-400" />
                <span>
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-signal-400">
                    {t("Watch out", "সতর্ক")}{" "}
                  </span>
                  {p.watchOut}
                </span>
              </p>
              {p.videoSlug && (
                <Link
                  href={`/videos/${p.videoSlug}`}
                  className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-azure-400 hover:text-azure-300"
                >
                  {t("Watch the field test", "মাঠ পরীক্ষা দেখুন")} <ArrowUpRight size={12} aria-hidden="true" />
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    );

  return (
    <>
      <PageHeader
        eyebrowEn="Gear · the standing list"
        eyebrowBn="গিয়ার · স্থায়ী লিস্ট"
        titleEn="What I'd buy at $X"
        titleBn="$X-এ আমি কী কিনতাম"
        ledeEn="Drag the budget. The list re-sorts: what earns a slot at fifty dollars is not what earns one at a thousand. Every pick ships with its failure mode — a recommendation without one is a liability."
        ledeBn="বাজেট টানুন। লিস্ট নতুন করে সাজবে — পঞ্চাশ ডলারে যা জায়গা পায়, হাজার ডলারে তা নয়। প্রতিটি পছন্দের সাথে তার দুর্বলতাও — দুর্বলতা ছাড়া সুপারিশ দায়।"
        lang={lang}
      />

      {/* the slider */}
      <section
        aria-label={t("Budget slider", "বাজেট স্লাইডার")}
        className="sticky top-16 z-30 border-b border-ink-700 bg-ink-950/90 px-5 py-5 backdrop-blur-xl sm:px-8 lg:px-12"
      >
        <div className="u-container">
          <div className="flex flex-wrap items-center gap-5">
            <SlidersHorizontal size={18} aria-hidden="true" className="text-signal-400" />
            <label htmlFor="budget" className="u-eyebrow text-ink-300">
              {t("Budget", "বাজেট")}
            </label>
            <input
              id="budget"
              type="range"
              min={0}
              max={MAX}
              step={10}
              value={budget}
              onChange={(e) => {
                setBudget(Number(e.target.value));
                gridKey.current += 1;
              }}
              className="h-2 min-w-40 flex-1 cursor-pointer appearance-none rounded-full bg-ink-700 accent-signal-500"
            />
            <output
              htmlFor="budget"
              className="rounded-full bg-signal-500 px-4 py-1.5 font-display text-lg font-black text-white"
            >
              ${budget}
            </output>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {[0, 50, 100, 250, 500, 1000, 2000].map((stop) => (
              <button
                key={stop}
                onClick={() => {
                  setBudget(stop);
                  gridKey.current += 1;
                }}
                className={`min-h-11 rounded-full border px-3 font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition-colors ${
                  budget === stop
                    ? "border-volt-400 bg-volt-400 text-ink-950"
                    : "border-ink-600 text-ink-300 hover:border-volt-400 hover:text-volt-400"
                }`}
              >
                ${stop}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* category filter */}
      <section aria-label={t("Filter by category", "বিষয় অনুযায়ী ফিল্টার")} className="border-b border-ink-700 px-5 py-6 sm:px-8 lg:px-12">
        <div className="u-container flex flex-wrap gap-2">
          <button
            onClick={() => setCat("all")}
            aria-pressed={cat === "all"}
            className={`inline-flex min-h-11 items-center rounded-full border px-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
              cat === "all"
                ? "border-signal-400 bg-signal-500 text-white"
                : "border-ink-500 bg-ink-900 text-ink-300 hover:border-signal-400 hover:text-signal-400"
            }`}
          >
            {t("All", "সব")}
          </button>
          {PICK_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                cat === c
                  ? "border-signal-400 bg-signal-500 text-white"
                  : "border-ink-500 bg-ink-900 text-ink-300 hover:border-signal-400 hover:text-signal-400"
              }`}
            >
              {t(PICK_CATEGORY_LABEL[c].en, PICK_CATEGORY_LABEL[c].bn)}
            </button>
          ))}
        </div>
      </section>

      {/* the tiers */}
      <section aria-label={t("The picks", "পছন্দগুলো")} className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="u-container">
          {section(
            "in",
            `In budget at $${budget}`,
            `$${budget}-এ বাজেটের মধ্যে`,
            "What this budget buys today — best value first.",
            "এই বাজেট আজ যা কেনে — সেরা মূল্য আগে।",
          )}
          {section(
            "stretch",
            "The stretch tier",
            "স্ট্রেচ টিয়ার",
            "Just past the budget — worth knowing what a little more buys.",
            "বাজেটের ঠিক বাইরে — একটু বেশি টাকায় কী আসে তা জেনে রাখা ভালো।",
          )}
          {section(
            "beyond",
            "A different bracket",
            "ভিন্ন ব্র্যাকেট",
            "Far past the budget — listed so the gap is visible, not mysterious.",
            "বাজেট থেকে অনেক দূরে — ফারাকটা যেন অজানা না থাকে, তাই তালিকায় আছে।",
          )}
        </div>
      </section>
    </>
  );
}
