import { lazy, useState, type ComponentType } from "react";
import { splitLangPath } from "@/lib/lang-url";

/**
 * The route table. Each page is its own chunk, so a visitor downloads the page they
 * opened and not the other nine (the library index alone is 445 documents).
 *
 * The prerendered HTML is hydrated, and a page that suspends while hydrating would
 * throw that HTML away. So main.tsx waits for `preloadRoute` before it mounts, and a
 * page whose code has arrived renders directly instead of through React.lazy.
 */
type Loader = () => Promise<{ default: ComponentType }>;

function page(load: Loader) {
  let ready: ComponentType | null = null;
  const preload = async () => {
    const m = await load();
    ready = m.default;
    return m;
  };
  const Lazy = lazy(preload);
  function Page() {
    // Chosen once per mount: swapping Lazy for the ready component later would
    // remount the page and lose its state.
    const [Component] = useState<ComponentType>(() => ready ?? Lazy);
    return <Component />;
  }
  return { Page, preload };
}

const ROUTES = [
  { path: "/", ...page(() => import("@/pages/Home")) },
  { path: "/works", ...page(() => import("@/pages/Works")) },
  { path: "/works/:slug", ...page(() => import("@/pages/WorkDetail")) },
  { path: "/topics", ...page(() => import("@/pages/Topics")) },
  { path: "/library", ...page(() => import("@/pages/Library")) },
  { path: "/blog", ...page(() => import("@/pages/Blog")) },
  { path: "/expertise", ...page(() => import("@/pages/Expertise")) },
  { path: "/notes", ...page(() => import("@/pages/Notes")) },
  { path: "/notes/:slug", ...page(() => import("@/pages/NoteDetail")) },
  { path: "/about", ...page(() => import("@/pages/About")) },
];

export const routeTable = ROUTES.map(({ path, Page }) => ({ path, Page }));

/** Fetch the code of the page behind a base-stripped path; unknown paths need none. */
export async function preloadRoute(location: string): Promise<void> {
  const { clean } = splitLangPath(location.split(/[?#]/)[0]);
  const [, section, slug] = clean.split("/");
  const path = slug ? `/${section}/:slug` : clean;
  await ROUTES.find((r) => r.path === path)?.preload();
}

/** Every page, for the prerenderer: renderToString cannot wait for a lazy one. */
export async function preloadAllRoutes(): Promise<void> {
  await Promise.all(ROUTES.map((r) => r.preload()));
}
