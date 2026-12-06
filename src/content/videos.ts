import { author } from "@/lib/author";

/**
 * Video registry — the channel's published catalogue.
 *
 * Sources of truth:
 *  - `youtubeId` / `publishedAt` / `title` come from the channel RSS feed
 *    (https://www.youtube.com/feeds/videos.xml?channel_id=UCZcIJqCkODVGBuVh6a0QTFw),
 *    read at rebrand time (2026-12-07). Titles are reproduced exactly as
 *    published — many are Bangla, and that is the channel's real voice.
 *  - `summary` lines are authored copy describing the video, not claims about
 *    its reach. View counts are deliberately absent: they change hourly and
 *    the claims-discipline rule (design-system §7) forbids hand-typed drift.
 *  - `driveOriginals` lists the channel's own Google Drive video files that
 *    are shared "Anyone with the link → Viewer" (fail-closed, §7). Each entry
 *    was permission-checked at rebrand time.
 *
 * To refresh: re-read the RSS and append/adjust entries. New videos appear in
 * the library page automatically once registered here.
 */

export type VideoCategory = "smart-ag" | "digital-tools" | "soil-fertility" | "field-essays";

export type ChannelVideo = {
  slug: string;
  youtubeId: string;
  /** The title exactly as published (often Bangla — that is the channel's voice). */
  title: string;
  summary: string;
  summaryBn: string;
  categories: VideoCategory[];
  /** ISO date from the channel RSS feed at generation time. */
  publishedAt: string;
  /** Hero/homepage candidates, curated by hand. */
  featured?: boolean;
};

export const CATEGORY_LABEL: Record<VideoCategory, { en: string; bn: string }> = {
  "smart-ag": { en: "Smart ag & AI", bn: "স্মার্ট কৃষি ও এআই" },
  "digital-tools": { en: "Digital tools", bn: "ডিজিটাল টুলস" },
  "soil-fertility": { en: "Soil & fertilizer", bn: "মাটি ও সার" },
  "field-essays": { en: "Field essays", bn: "মাঠ প্রবন্ধ" },
};

export const CATEGORIES: VideoCategory[] = [
  "smart-ag",
  "digital-tools",
  "soil-fertility",
  "field-essays",
];

export const videos: ChannelVideo[] = [
  {
    slug: "fertilizer-handbook-2024",
    youtubeId: "7kTBmAMClus",
    title: "সার সুপারিশমালা হাতবই'২০২৪",
    summary:
      "Walkthrough of the 2024 Fertilizer Recommendation Handbook — dose tables turned into a video a farmer can pause and follow.",
    summaryBn:
      "২০২৪ সালের সার সুপারিশমালা হাতবইয়ের আলোচনা — ডোজ টেবিল এমন ভিডিওতে, যা কৃষক থামিয়ে দেখে অনুসরণ করতে পারেন।",
    categories: ["soil-fertility", "field-essays"],
    publishedAt: "2026-11-15",
    featured: true,
  },
  {
    slug: "greenloop-global-blueprint",
    youtubeId: "8DtY_77eatw",
    title: "Greenloop 3.0 — Global Blueprint",
    summary:
      "The blueprint cut of the Greenloop 3.0 system: what the circular model claims, stage by stage.",
    summaryBn:
      "গ্রিনলুপ ৩.০ সিস্টেমের ব্লুপ্রিন্ট অংশ — বৃত্তীয় মডেল পর্যায়ে পর্যায়ে কী দাবি করে।",
    categories: ["smart-ag"],
    publishedAt: "2026-03-27",
  },
  {
    slug: "family-card",
    youtubeId: "297uZ-vZQGc",
    title: "Family card",
    summary: "The farmer family card — what it stores, what it unlocks, where it fails.",
    summaryBn: "কৃষক পরিবার কার্ড — কী সংরক্ষণ করে, কী সুবিধা দেয়, কোথায় ব্যর্থ হয়।",
    categories: ["digital-tools"],
    publishedAt: "2026-03-27",
  },
  {
    slug: "greenloop-krishir-bhabishyat",
    youtubeId: "unljb3J3eQw",
    title: "GreenLoop 3.0: কৃষির ভবিষ্যৎ নতুন করে লেখা | স্মার্ট কৃষি প্রযুক্তি ২০২৬",
    summary:
      "The flagship explainer: rewriting agriculture's future with the smart-farming stack behind GreenLoop 3.0.",
    summaryBn:
      "মূল ব্যাখ্যা-ভিডিও: গ্রিনলুপ ৩.০-এর স্মার্ট কৃষি স্ট্যাক দিয়ে কৃষির ভবিষ্যৎ নতুন করে লেখা।",
    categories: ["smart-ag"],
    publishedAt: "2026-03-26",
    featured: true,
  },
  {
    slug: "greenloop-total-system",
    youtubeId: "Bbe8QEzr1V0",
    title: "Greenloop 3.0: A Total system",
    summary: "The full-system view — sensors, decisions and the loop that closes them.",
    summaryBn: "পূর্ণ সিস্টেম দৃশ্য — সেন্সর, সিদ্ধান্ত এবং সেগুলো বন্ধ করে এমন লুপ।",
    categories: ["smart-ag"],
    publishedAt: "2026-03-25",
  },
  {
    slug: "greenloop-15-nations",
    youtubeId: "lPe7Oe1H-nE",
    title: "Greenloop 3.0: Tech-Driven Agriculture for 15 Nations",
    summary:
      "Blockchain and drones for rural farms — the fifteen-nation framing of the Greenloop model, and what travels.",
    summaryBn:
      "গ্রামীণ খামারে ব্লকচেইন ও ড্রোন — পনেরো দেশের গ্রিনলুপ মডেল এবং কোনটা কোথায় খাটে।",
    categories: ["smart-ag"],
    publishedAt: "2026-03-25",
  },
  {
    slug: "greenloop-cyber-organic",
    youtubeId: "WW7olZ1YALs",
    title: "Greenloop 3.0: Cyber-Organic Agriculture Revolution",
    summary: "The cyber-organic framing: AI farming systems meeting organic practice.",
    summaryBn: "সাইবার-জৈব কৃষি বিপ্লবের ব্যাখ্যা: এআই চাষাবাদ আর জৈব পদ্ধতির সংযোগ।",
    categories: ["smart-ag"],
    publishedAt: "2026-03-22",
  },
  {
    slug: "agriculture-digital-ai",
    youtubeId: "32383_SHL1k",
    title: "Agriculture with digital AI technology",
    summary: "A short tour of digital AI tools entering everyday farm decisions.",
    summaryBn: "প্রতিদিনের খামার সিদ্ধান্তে ঢুকছে এমন ডিজিটাল এআই টুলের সংক্ষিপ্ত ভ্রমণ।",
    categories: ["smart-ag"],
    publishedAt: "2026-03-19",
  },
  {
    slug: "blockchain-fertilizer",
    youtubeId: "bCl6XNeTWeo",
    title: "Blockchain Fertilizer",
    summary:
      "Traceability applied to fertilizer: what a ledger actually proves about a bag of inputs.",
    summaryBn:
      "সারে ট্রেসেবিলিটি: এক বস্তা সার সম্পর্কে লেজার আসলে কী প্রমাণ করতে পারে।",
    categories: ["smart-ag", "field-essays"],
    publishedAt: "2026-03-19",
  },
  {
    slug: "circular-economy",
    youtubeId: "Zwh3vCOz5iU",
    title: "Circular economy.",
    summary: "The farm as a loop — residue, nutrient and energy cycling, minus the jargon.",
    summaryBn: "খামার একটি লুপ — অবশিষ্ট, পুষ্টি ও শক্তির ঘূর্ণন, শব্দাডম্বর ছাড়া।",
    categories: ["field-essays"],
    publishedAt: "2026-03-19",
  },
  {
    slug: "one-innovation-endless-change",
    youtubeId: "x5ychc6UOEA",
    title: "One innovation, endless change, countless smile.",
    summary: "A field essay on the ripple one tool can set off in a village economy.",
    summaryBn: "একটি টুল গ্রামীণ অর্থনীতিতে যে ঢেউ তুলতে পারে — সেই প্রবন্ধ।",
    categories: ["field-essays"],
    publishedAt: "2026-03-19",
  },
  {
    slug: "family-card-education",
    youtubeId: "bClGd5BpqVU",
    title: "ফ্যামিলি কার্ড ও একটি আন্তর্জাতিক শিক্ষা।",
    summary: "The family card story, and the lesson it carries beyond one district.",
    summaryBn: "ফ্যামিলি কার্ডের গল্প, এবং এক জেলার বাইরে যে শিক্ষা এটি বহন করে।",
    categories: ["digital-tools", "field-essays"],
    publishedAt: "2026-03-14",
  },
  {
    slug: "family-card-program",
    youtubeId: "ozsVedIqUcA",
    title: "Family Card Program",
    summary: "The programme cut: enrolment, delivery and the data behind the card.",
    summaryBn: "প্রোগ্রাম অংশ: তালিকাভুক্তি, সরবরাহ এবং কার্ডের আড়ালের উপাত্ত।",
    categories: ["digital-tools"],
    publishedAt: "2026-03-14",
  },
  {
    slug: "khale-upakhyan",
    youtubeId: "h9zj_nEj6ZY",
    title: "বাংলাদেশের জীবনরেখা: খালের উপাখ্যান",
    summary:
      "Bangladesh's lifelines: an essay on canals — the infrastructure that decides the harvest before any app does.",
    summaryBn:
      "বাংলাদেশের জীবনরেখা: খাল নিয়ে প্রবন্ধ — যে অবকাঠামো যেকোনো অ্যাপের আগে ফসলের ভাগ্য ঠিক করে।",
    categories: ["field-essays"],
    publishedAt: "2026-03-14",
  },
  {
    slug: "khandito-jomi",
    youtubeId: "X1XDyvrN5-4",
    title: "খণ্ডিত জমি ও একটি আন্তর্জাতিক শিক্ষা",
    summary:
      "Fragmented plots — the field reality every digital tool must design for, and one international lesson.",
    summaryBn:
      "খণ্ডিত জমি — যে মাঠ-বাস্তবতার জন্য প্রতিটি ডিজিটাল টুলকে ডিজাইন করতে হয়, এবং একটি আন্তর্জাতিক শিক্ষা।",
    categories: ["field-essays"],
    publishedAt: "2026-03-14",
    featured: true,
  },
];

/** The channel's own Google Drive video files, permission-checked "anyone/reader". */
export type DriveVideo = {
  title: string;
  fileId: string;
  /** From Drive's videoMediaMetadata at rebrand time. */
  durationMs: number;
  relatesTo?: string;
};

export const driveOriginals: DriveVideo[] = [
  {
    title: "সার সুপারিশমালা হাতবই ২০২৪ — সম্পূর্ণ ওয়াকথ্রু",
    fileId: "1qL_4KeOFHdf4VhgdG7ShjXgeTXAVRebE",
    durationMs: 125_999,
    relatesTo: "fertilizer-handbook-2024",
  },
];

/** Newest first — the library's default order ("time-sorted"). */
export const videosByNewest = (): ChannelVideo[] =>
  [...videos].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export const videosByOldest = (): ChannelVideo[] =>
  [...videos].sort((a, b) => a.publishedAt.localeCompare(b.publishedAt));

export const videoBySlug = (slug: string): ChannelVideo | undefined =>
  videos.find((v) => v.slug === slug);

/** The hero video: newest featured entry, else newest overall. */
export const latestVideo = (): ChannelVideo =>
  videosByNewest().find((v) => v.featured) ?? videosByNewest()[0];

export const featuredVideos = (): ChannelVideo[] => videos.filter((v) => v.featured);

/** Watch URL (opens YouTube) and privacy-preserving embed URL builders. */
export const watchUrl = (v: ChannelVideo): string =>
  `https://www.youtube.com/watch?v=${v.youtubeId}`;

export const embedUrl = (v: ChannelVideo, opts: { autoplay?: boolean; controls?: boolean } = {}) =>
  `https://www.youtube-nocookie.com/embed/${v.youtubeId}` +
  `?rel=0&modestbranding=1${opts.autoplay ? "&autoplay=1&mute=1" : ""}` +
  `${opts.controls === false ? "&controls=0" : ""}`;

/** Thumbnail: YouTube's own CDN, hqdefault always exists per video. */
export const thumbUrl = (v: ChannelVideo): string =>
  `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`;

export const channelUrl = author.channel.url;
