/** Built by the `library-summary` plugin in vite.config.ts from library.generated.json. */
declare module "virtual:library-summary" {
  import type { Kind } from "@/lib/library-kinds";
  export const libraryCount: number;
  export const latestDocuments: {
    id: string;
    title: string;
    kind: Kind;
    modified: string | null;
  }[];
}
