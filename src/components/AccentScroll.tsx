import { useEffect } from "react";

/**
 * Scroll-driven brand colour — the theme's section-break behaviour.
 *
 * Home (and any page that opts in) marks its major sections with
 * `data-accent="signal|neon|volt"`. This component watches those sections
 * with an IntersectionObserver: when a section crosses the middle band of
 * the viewport, the page-level `--accent` token switches to that section's
 * colour, and the fixed progress rail at the top of the viewport follows.
 *
 * Everything here is a client-only presentation effect: SSR renders a static
 * rail, `--accent` has a default (signal red) in CSS, reduced-motion users
 * get the colour changes without the eased transition (the global motion
 * contract already collapses transition durations).
 */
export function AccentScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const ACCENTS: Record<string, string> = {
      signal: "var(--color-signal-400)",
      neon: "var(--color-neon-400)",
      volt: "var(--color-volt-400)",
    };

    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-accent]"));
    if (sections.length) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const name = entry.target.getAttribute("data-accent");
            const token = name ? ACCENTS[name] : undefined;
            if (token) root.style.setProperty("--accent", token);
          }
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
      );
      sections.forEach((s) => io.observe(s));
      return () => io.disconnect();
    }
  }, []);

  useEffect(() => {
    const rail = document.getElementById("accent-progress");
    if (!rail) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const f = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      rail.style.transform = `scaleX(${f})`;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(paint);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    paint();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      id="accent-progress"
      aria-hidden="true"
      className="accent-bar fixed inset-x-0 top-0 z-[70] h-[3px] origin-left"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
