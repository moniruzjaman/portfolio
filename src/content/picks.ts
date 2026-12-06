/**
 * "What I'd Buy at $X" — the channel's standing gear list.
 *
 * FORMAT CONTRACT (design-system §7 voice rules):
 *  - `priceUSD` is the last-noted street price when the entry was written,
 *    never a live quote. The page says so; the slider re-sorts, it does not
 *    re-price.
 *  - Every pick carries a `watchOut`: the failure mode. A recommendation
 *    presented without its failure mode is a liability for the viewer who
 *    acts on it.
 *  - Entries are a draft registry for the channel owner to verify and extend
 *    before launch — adjust prices/notes to what the channel actually uses
 *    in each review video, and link `videoSlug` to the review.
 */

export type PickCategory = "audio" | "camera" | "light" | "desk" | "field";

export type Pick = {
  slug: string;
  name: string;
  category: PickCategory;
  /** Last-noted street price in USD when this entry was written. */
  priceUSD: number;
  oneLiner: string;
  watchOut: string;
  videoSlug?: string;
};

export const PICK_CATEGORY_LABEL: Record<PickCategory, { en: string; bn: string }> = {
  audio: { en: "Audio", bn: "অডিও" },
  camera: { en: "Camera", bn: "ক্যামেরা" },
  light: { en: "Light", bn: "লাইট" },
  desk: { en: "Desk", bn: "ডেস্ক" },
  field: { en: "Field kit", bn: "মাঠ কিট" },
};

export const PICK_CATEGORIES: PickCategory[] = ["audio", "camera", "light", "desk", "field"];

/** Slider stops: "What I'd buy at $X". Values are USD. */
export const SLIDER_STOPS = [0, 50, 100, 250, 500, 1000, 2000] as const;

export const picks: Pick[] = [
  {
    slug: "boyah-by-m1",
    name: "Boya BY-M1 lavalier",
    category: "audio",
    priceUSD: 15,
    oneLiner:
      "The cheapest microphone that survives field wind and still reads as “clear audio” on a phone cut.",
    watchOut:
      "The 6 m cable is fixed — you cannot swap it, and it hisses above fan noise. Indoors only for narration.",
    videoSlug: "khandito-jomi",
  },
  {
    slug: "godox-sl60w",
    name: "Godox SL60W key light",
    category: "light",
    priceUSD: 140,
    oneLiner:
      "Daylight-balanced COB that turns any room into a studio for the price of a phone case stack.",
    watchOut:
      "The included reflector runs hot and the fan is audible on quiet takes — budget for a softbox and a boom arm.",
  },
  {
    slug: "smallrig-tripod",
    name: "SmallRig 62-inch aluminum tripod",
    category: "camera",
    priceUSD: 75,
    oneLiner: "A tripod that stops the micro-shake a phone gimbal cannot, at a fifth of the price.",
    watchOut: "The fluid head is coarse — pans step. Fine for static explainers, not for movement.",
  },
  {
    slug: "elgato-cam-link-4k",
    name: "Elgato Cam Link 4K",
    category: "desk",
    priceUSD: 130,
    oneLiner: "Turns a real camera into a webcam — the single upgrade that most lifts screen-recording quality.",
    watchOut:
      "Needs USB 3.0 exactly; on a USB 2 port it drops to 1080p30 and overheats after ~40 minutes.",
  },
  {
    slug: "dji-osmo-action-4",
    name: "DJI Osmo Action 4",
    category: "camera",
    priceUSD: 330,
    oneLiner: "The field camera for walking shots through plots and pump houses — low light holds up at dusk.",
    watchOut: "Battery life is ~90 minutes per cell; a full field day means three spares and a charging case.",
    videoSlug: "greenloop-15-nations",
  },
  {
    slug: "zoom-h1n",
    name: "Zoom H1n recorder",
    category: "audio",
    priceUSD: 100,
    oneLiner: "Records the interview separately from the camera so wind never costs the take.",
    watchOut: "Onboard mics clip near machinery — you still want a lav for anything within 3 m of an engine.",
  },
  {
    slug: "neewer-ring-light",
    name: "Neewer 18-inch ring light kit",
    category: "light",
    priceUSD: 60,
    oneLiner: "The starter light: even face illumination for talking-head segments, stand and diffuser included.",
    watchOut: "Ring-light catchlights read as “influencer” — swap to a key light once the channel earns it.",
  },
  {
    slug: "logitech-c920",
    name: "Logitech C920 webcam",
    category: "desk",
    priceUSD: 60,
    oneLiner: "The baseline face-cam: honest 1080p, zero fiddling, every streaming setup accepts it.",
    watchOut: "Fixed-focus and weak past 2 m of room depth; fine at a desk, invisible in a wide studio shot.",
  },
  {
    slug: "andycine-field-monitor",
    name: "ANDYCINE A6 field monitor",
    category: "field",
    priceUSD: 190,
    oneLiner: "5.5-inch touch monitor so focus is checked on set, not discovered in the edit.",
    watchOut: "HDMI only at this price — USB-C video needs the next tier up. Sunshade is a separate buy.",
  },
  {
    slug: "sennheiser-mke-400",
    name: "Sennheiser MKE 400 shotgun",
    category: "audio",
    priceUSD: 200,
    oneLiner: "Camera-mount shotgun that isolates the speaker from pump and fan noise in walk-throughs.",
    watchOut: "Rears sounds from behind the camera into the mix — ceiling fans matter as much as subject distance.",
    videoSlug: "fertilizer-handbook-2024",
  },
];

/** Grouped by ascending price — what the slider renders at the $0 end. */
export const picksByPrice = (): Pick[] => [...picks].sort((a, b) => a.priceUSD - b.priceUSD);

export const pickBySlug = (slug: string): Pick | undefined => picks.find((p) => p.slug === slug);
