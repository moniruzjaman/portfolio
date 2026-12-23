import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { ROUTER_BASE } from "@/lib/site";
import { preloadRoute } from "@/routes";
import "./index.css";

/**
 * GitHub Pages has no rewrite rules, so a cold load of any deep link hits
 * 404.html first (see public/404.html). That page stashes the path here and
 * redirects to the shell; we replay it into the router and clear the slot so a
 * later visit does not get yanked backwards.
 */
function consumeRedirect(): string | null {
  try {
    const stored = sessionStorage.getItem("ph:redirect");
    if (stored) {
      sessionStorage.removeItem("ph:redirect");
      return stored;
    }
  } catch {
    /* private mode — fall through to the current path */
  }
  return null;
}

const root = document.getElementById("root");
if (!root) throw new Error("#root missing — check index.html");

const redirect = consumeRedirect();
if (redirect) {
  // replaceState, not push, so Back does not return to the 404 bounce.
  window.history.replaceState(null, "", redirect);
}

// A new deploy replaces the page chunks, so a tab left open can ask for one that no
// longer exists. Reload once to pick up the new version; if that did not help, let
// the error reach the ErrorBoundary instead of reloading forever.
window.addEventListener("vite:preloadError", (event) => {
  try {
    const last = Number(sessionStorage.getItem("ph:reload"));
    if (Date.now() - last < 60_000) return;
    sessionStorage.setItem("ph:reload", String(Date.now()));
  } catch {
    return;
  }
  event.preventDefault();
  window.location.reload();
});

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

function mount(container: HTMLElement) {
  if (container.hasChildNodes() && !redirect) {
    // The page was prerendered by scripts/prerender.mjs — the markup is already
    // in the document, so hydrate it instead of re-rendering from scratch.
    hydrateRoot(container, app);
  } else {
    // A replayed deep link arrives on the home page's HTML, which is not the page
    // about to be rendered: start clean rather than hydrate the wrong markup.
    container.replaceChildren();
    createRoot(container).render(app);
  }
}

// Hydration needs the page's code to be there already (see src/routes.tsx). If it
// fails to load, mount anyway so the ErrorBoundary can say so.
const path = window.location.pathname.slice(ROUTER_BASE.length) || "/";
void preloadRoute(path)
  .catch(() => {})
  .then(() => mount(root));
