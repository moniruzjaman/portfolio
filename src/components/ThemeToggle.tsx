import { Moon, Sun } from "./icons";

/**
 * Theme toggle — deliberately stateless. v2.0: the CINEMA (black) theme is the
 * default; <html class="light"> brings back the paper palette. The class is set
 * before first paint by the inline script in index.html (explicit choice only —
 * the system preference is no longer consulted). Both icons always render and
 * CSS swaps visibility, so the prerendered markup is identical to the hydrated
 * one and the toggle can never cause a hydration mismatch.
 */
export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={() => {
        const next = !document.documentElement.classList.contains("light");
        document.documentElement.classList.toggle("light", next);
        try {
          localStorage.setItem("theme", next ? "light" : "cinema");
        } catch {
          /* storage unavailable (private mode) — theme just won't persist */
        }
        document
          .querySelectorAll('meta[name="theme-color"]')
          .forEach((m) => m.setAttribute("content", next ? "#f7f3ec" : "#050506"));
      }}
      aria-label="Toggle paper light mode"
      title="Toggle paper light mode"
      className="u-theme-toggle flex h-11 w-11 items-center justify-center rounded-full border border-forest-900/15 text-forest-900 transition-colors hover:bg-forest-900 hover:text-cream-100"
    >
      <Sun size={15} />
      <Moon size={15} />
    </button>
  );
}
