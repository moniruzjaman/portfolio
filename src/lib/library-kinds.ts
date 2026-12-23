/**
 * File kinds of the Drive library, kept apart from `library.ts`: that module pulls
 * in the full index (hundreds of files), which only the Library page and the search
 * dialog need. Import from here when a label is all that is wanted.
 */
export type Kind = "pdf" | "slides" | "doc" | "sheet" | "image" | "video" | "other";

export const KIND_LABEL: Record<Kind, { en: string; bn: string }> = {
  pdf: { en: "PDF", bn: "পিডিএফ" },
  slides: { en: "Slides", bn: "স্লাইড" },
  doc: { en: "Document", bn: "নথি" },
  sheet: { en: "Sheet", bn: "স্প্রেডশিট" },
  image: { en: "Image", bn: "ছবি" },
  video: { en: "Video", bn: "ভিডিও" },
  other: { en: "File", bn: "ফাইল" },
};
