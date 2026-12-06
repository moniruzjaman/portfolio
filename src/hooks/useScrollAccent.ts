import { useEffect, useRef } from "react";

/**
 * Scroll-driven segment accent: while this section occupies the viewport
 * (≥35% visible), its accent colour is promoted to the document-level
 * `--color-accent-live` variable. Components using `.text-accent-live`,
 * `.bg-accent-live` or `.border-accent-live` follow the active segment —
 * the brief's "scroll switches the brand colour per segment".
 *
 * The observer stays passive and never writes React state on scroll — the
 * only side effect is one CSS custom property, so the page never re-renders.
 */
export function useScrollAccent<T extends HTMLElement>(accentVar: string) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio >= 0.35) {
            document.documentElement.style.setProperty("--color-accent-live", accentVar);
          }
        }
      },
      { threshold: [0.35, 0.6] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [accentVar]);

  return ref;
}
