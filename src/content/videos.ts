/**
 * AgriWisdomBd channel registry — the video spine of the cinema build.
 *
 * Every entry is transcribed from the channel itself: IDs, titles and dates
 * come from the channel's public RSS feed
 * (https://www.youtube.com/feeds/videos.xml?channel_id=UCZcIJqCkODVGBuVh6a0QTFw),
 * checked 2026-12-07. Titles are verbatim — including their punctuation.
 * `blurb` exists only where the channel publishes a description; nothing is
 * invented (design-system.md §7, claims discipline).
 *
 * View counts and durations are deliberately NOT recorded: both change daily
 * and a static build cannot keep them honest.
 *
 * To add a video: append one object with the video id and its real title and
 * publish date. The newest entry is the hero automatically (sorted by date).
 */

export type VideoCategory = "greenloop" | "field-guide" | "program" | "concept";

export type ChannelVideo = {
  /** YouTube video id — the only identifier stored; URLs are built here. */
  id: string;
  /** Verbatim title from the channel. */
  title: string;
  /** Publish date, YYYY-MM-DD, from the channel feed. */
  date: string;
  category: VideoCategory;
  /** Only where the channel publishes a description — never written by hand. */
  blurb?: string;
};

export const CHANNEL = {
  handle: "@AgriWisdomBd",
  channelId: "UCZcIJqCkODVGBuVh6a0QTFw",
  url: "https://www.youtube.com/@AgriWisdomBd",
} as const;

export const VIDEOS: ChannelVideo[] = [
  {
    id: "7kTBmAMClus",
    title: "সার সুপারিশমালা হাতবই'২০২৪",
    date: "2026-11-15",
    category: "field-guide",
    blurb: "সার সুপারিশমালা হাতবই'২০২৪_সহজপাঠ",
  },
  {
    id: "8DtY_77eatw",
    title: "Greenloop 3.0_Global Blueprint",
    date: "2026-03-27",
    category: "greenloop",
  },
  {
    id: "297uZ-vZQGc",
    title: "Family card",
    date: "2026-03-27",
    category: "program",
  },
  {
    id: "unljb3J3eQw",
    title: "GreenLoop 3.0: কৃষির ভবিষ্যৎ নতুন করে লেখা | স্মার্ট কৃষি প্রযুক্তি ২০২৬",
    date: "2026-03-26",
    category: "greenloop",
    blurb:
      "কৃষি কি নিজেই আমাদের এই ধরিত্রী এবং এর মানুষদের শুষ্ক করে তুলতে পারে? — এই প্রশ্ন থেকেই গ্রিনলুপ ৩.০ সিরিজের শুরু।",
  },
  {
    id: "Bbe8QEzr1V0",
    title: "Greenloop 3.0: A Total system",
    date: "2026-03-25",
    category: "greenloop",
    blurb: 'AgriWisdom Presents: GreenLoop 3.0 — A Total System. "Endless Change. Countless Smiles."',
  },
  {
    id: "lPe7Oe1H-nE",
    title:
      "Greenloop 3.0 Tech-Driven Agriculture for 15 Nations | How Blockchain & Drones Are Saving Rural Farm",
    date: "2026-03-25",
    category: "greenloop",
    blurb:
      'GreenLoop 3.0 pitch deck — "Healing the Earth, Securing the Smile". How GreenLoop 3.0 tackles the challenge across fifteen nations.',
  },
  {
    id: "WW7olZ1YALs",
    title: "Greenloop 3.0: Cyber-Organic Agriculture Revolution | Blockchain + AI Farming System",
    date: "2026-03-22",
    category: "greenloop",
    blurb:
      "The complete socio-technical system merging circular bio-economy with blockchain governance and AI intelligence.",
  },
  {
    id: "32383_SHL1k",
    title: "Agriculture with digital ai technology",
    date: "2026-03-19",
    category: "concept",
  },
  {
    id: "bCl6XNeTWeo",
    title: "Blockchain Fertilizer",
    date: "2026-03-19",
    category: "concept",
  },
  {
    id: "Zwh3vCOz5iU",
    title: "Circular economy.",
    date: "2026-03-19",
    category: "concept",
  },
  {
    id: "x5ychc6UOEA",
    title: "One innovation,Endless change, countless smile.",
    date: "2026-03-19",
    category: "concept",
  },
  {
    id: "bClGd5BpqVU",
    title: "ফ্যামিলি কার্ড ও একটি আন্তর্জাতিক শিক্ষা।",
    date: "2026-03-14",
    category: "field-guide",
    blurb:
      "ফ্যামিলি কার্ড প্রোগ্রাম ও একটি আন্তর্জাতিক পাঠ — ০.৬১ হেক্টর বিপ্লব — চীন থেকে শিক্ষা। বাংলাদেশের একজন কৃষকের গড় জমি থেকে শুরু করা আলাপ।",
  },
  {
    id: "ozsVedIqUcA",
    title: "Family Card Program",
    date: "2026-03-14",
    category: "program",
  },
  {
    id: "h9zj_nEj6ZY",
    title: "বাংলাদেশের জীবনরেখা: খালের উপাখ্যান",
    date: "2026-03-14",
    category: "field-guide",
  },
  {
    id: "X1XDyvrN5-4",
    title: "খণ্ডিত জমি ও একটি আন্তর্জাতিক শিক্ষা",
    date: "2026-03-14",
    category: "field-guide",
    blurb: "খণ্ডিত জমি ও একটি আন্তর্জাতিক শিক্ষা — ছোট জমিতে ফসলের হিসাব থেকে শুরু করা আলাপ।",
  },
];

export const VIDEO_CATEGORY_LABEL: Record<VideoCategory, { en: string; bn: string }> = {
  greenloop: { en: "GreenLoop series", bn: "গ্রিনলুপ সিরিজ" },
  "field-guide": { en: "Field guides", bn: "মাঠ নির্দেশিকা" },
  program: { en: "Programs", bn: "প্রোগ্রাম" },
  concept: { en: "Concepts", bn: "ধারণা" },
};

/** Newest first — the feed's own order is already chronological; sort anyway. */
export const videosByDate = (): ChannelVideo[] =>
  [...VIDEOS].sort((a, b) => b.date.localeCompare(a.date));

export const latestVideo = (): ChannelVideo => videosByDate()[0];

/* ── URL builders — only the video id is stored, like Drive ids in library.ts ── */

/** Watch page link (opens on YouTube). */
export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/** Thumbnail from the ytimg CDN. hqdefault always exists for every video; the
    4:3 letterbox is cropped away by object-cover inside a 16:9 frame. */
export const thumbUrl = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/**
 * Muted, looped, chrome-less preview for the hover-to-play behaviour. The
 * frame is mounted only while the visitor is actually hovering (see
 * VideoCard/VideoHero) so nothing is requested from YouTube until then —
 * the same click-to-load discipline the Drive preview follows. A video
 * previews only if embedding is allowed in YouTube Studio (owner setting,
 * on by default); the watch link below every card is the fallback.
 */
export const previewEmbedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&modestbranding=1&playsinline=1&rel=0`;

/** Full player (with controls) for the read-along sticky panel. */
export const playerEmbedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?modestbranding=1&rel=0&playsinline=1`;
