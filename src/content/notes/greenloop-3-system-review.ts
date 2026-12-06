import type { Note } from "../notes";

/**
 * The written companion to the real GreenLoop 3.0 explainer video
 * (youtube.com/watch?v=unljb3J3eQw, published 2026-03-26). Written review
 * format: what the system claims, what holds, what does not — and, per
 * design-system §7, a limits section stating where the evidence runs out.
 */
export const greenloopReview: Omit<Note, "readingTime"> = {
  slug: "greenloop-3-system-review",
  title: "GreenLoop 3.0, reviewed: what the closed loop actually closes",
  titleBn: "গ্রিনলুপ ৩.০ রিভিউ: বৃত্তীয় সিস্টেম আসলে কী বন্ধ করে",
  summary:
    "A written review of the channel's GreenLoop 3.0 explainer — the claim, the architecture behind it, and the three places the loop still leaks.",
  type: "review",
  year: 2026,
  org: "Agri Wisdom (AgriWisdomBd)",
  tags: ["greenloop", "smart-agriculture", "circular-economy", "review"],
  expertise: ["ai-tools", "policy"],
  featured: true,
  videoSlug: "greenloop-krishir-bhabishyat",

  body: `The GreenLoop 3.0 explainer makes one large claim: that a farm can run as a closed loop — inputs cycle, decisions come from data, and waste from one stage feeds another. This review is the written companion to that video. Watch it first; read this second. The video carries the energy, this carries the caveats.

## The claim, restated fairly

The video presents GreenLoop 3.0 as three stacked loops:

- A **nutrient loop** — residue and compost returned to soil, with fertilizer decisions corrected by soil data rather than habit.
- A **decision loop** — sensors and AI models turning field observations into specific actions, not dashboards nobody opens.
- A **value loop** — traceability and blockchain claims that make the output provably what it says it is.

That framing is honest about direction, and the video is right about the failure it attacks: fertilizer applied by calendar rather than by need is the single most expensive habit in smallholder farming.

## What holds

The nutrient and decision loops hold together with technology that exists today. Soil-parameter testing, sensor grids and advisory models are deployed at district scale in Bangladesh already — the author's own soil health portal and crop advisory stack are running examples. Nothing in those two loops requires believing in a future product.

## Where the loop leaks

- **Traceability is only as strong as the entry point.** A ledger proves what was *recorded*, not what happened in the field. The video's blockchain framing is the weakest of the three loops; the honest use case is documentation, not proof.
- **The loop assumes the farmer can act on the advice.** A recommendation that requires an input the farmer cannot buy is not a closed loop — it is a better-informed dead end. Input supply chains are the unglamorous half.
- **Cost per hectare is not yet stated.** Until the system publishes per-hectare numbers against yield, the value loop is an argument, not a result.

## What the video does not claim (and should not be pressed to)

Nowhere does the explainer claim yields, savings or adoption numbers. That restraint is correct and should survive edits. Any number added to this system must come from a measured season, not from the design document.

## Limits of this review

This review covers the system as presented in the video and the public write-ups; it does not evaluate the underlying models, and it has no yield or cost data to check the value loop against. The traceability critique is structural, not a test of any specific deployment. Where the evidence runs out — per-hectare economics, real traceability benefit — this review stops rather than extrapolates.`,
};
