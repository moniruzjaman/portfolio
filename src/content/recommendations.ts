/**
 * "What the stack costs" — the price-slider registry.
 *
 * The YouTuber theme calls this section 'Recommendations: What I'd Buy at $X'.
 * Adapted honestly for this site: the slider moves a monthly budget (USD) and
 * the cards re-sort in real time between what fits now and what unlocks next.
 *
 * Claims discipline (design-system.md §7):
 *  - The published apps are FREE to use — they are public sites anyone can open
 *    today. That is the only claim made about them.
 *  - The three paid lines below are vendor LIST prices, stable and public:
 *    Cloudflare Workers Paid $5/mo, Vercel Pro $20/mo (per user), Google One
 *    100 GB $1.99/mo. Transcribed from the vendors' pricing pages; re-verify
 *    before relying on them for a purchase decision. No price is invented.
 *
 * To add a line: append an object with the real list price. The slider range
 * (0–25) covers every entry; add `over: true` if a future entry should sit
 * above the range as a stretch goal.
 */

export type StackLine = {
  id: string;
  title: string;
  titleBn: string;
  why: string;
  whyBn: string;
  /** Vendor list price, USD per month. 0 = free tier. */
  priceUsd: number;
  kind: "app" | "infra";
};

export const STACK_LINES: StackLine[] = [
  {
    id: "workers-paid",
    title: "Cloudflare Workers — Paid plan",
    titleBn: "ক্লাউডফ্লেয়ার ওয়ার্কার্স — পেইড প্ল্যান",
    why: "List price $5/mo. The tier where a Workers/API deployment stops counting requests — the next step when an extension service outgrows the free edge tier.",
    whyBn: "তালিকা মূল্য $৫/মাস। ফ্রি এজ টিয়ারের বাইরে গেলে সার্ভারলেস এপিআইয়ের পরবর্তী ধাপ।",
    priceUsd: 5,
    kind: "infra",
  },
  {
    id: "google-one-100",
    title: "Google One — 100 GB",
    titleBn: "গুগল ওয়ান — ১০০ জিবি",
    why: "List price $1.99/mo. The Drive library on this site is a real folder; past 15 GB a plan like this is what keeps research PDFs, slide decks and videos indexable.",
    whyBn: "তালিকা মূল্য $১.৯৯/মাস। এই সাইটের ড্রাইভ লাইব্রেরি একটি বাস্তব ফোল্ডার; ১৫ জিবির পরে গবেষণা পিডিএফ, স্লাইড ও ভিডিও সংরক্ষণের সহজ ধাপ।",
    priceUsd: 1.99,
    kind: "infra",
  },
  {
    id: "vercel-pro",
    title: "Vercel Pro",
    titleBn: "ভার্সেল প্রো",
    why: "List price $20/mo (per user). When a farmer-facing app gets real traffic, Pro removes the hobby-tier limits. Everything here runs free today; this is the honest first upgrade.",
    whyBn: "তালিকা মূল্য $২০/মাস (প্রতি ব্যবহারকারী)। ব্যবহার বাড়লে হবি-টিয়ারের সীমা কাটে। এখানকার সবকিছু আজও ফ্রি — এটিই প্রথম বাস্তব আপগ্রেড।",
    priceUsd: 20,
    kind: "infra",
  },
];

/** Bilingual notes for the free lines rendered from the live catalogue. */
export const FREE_LINE: { en: string; bn: string } = {
  en: "Free to use — open the app and it works; the source code is public.",
  bn: "ব্যবহার সম্পূর্ণ বিনামূল্যে — অ্যাপটি খুললেই চলে; সোর্স কোড উন্মুক্ত।",
};

export const STACK_RANGE = { min: 0, max: 25, step: 0.5 } as const;
