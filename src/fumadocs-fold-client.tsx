/**
 * The opt-in half of folding in the page: a reader opens and closes a fold
 * (mindmap, org, sitemap, group, section and note folds) on the diagram, in
 * their own browser. Nothing is saved.
 *
 * Mount it once, next to `<DgmoClient />`, and only if you also set
 * `fold: true` in `source.config.ts` — the two halves are one decision:
 *
 * ```tsx
 * import { DgmoClient } from 'fumadocs-dgmo/client';
 * import { DgmoFoldClient } from 'fumadocs-dgmo/client-fold';
 *
 * <RootProvider>
 *   <DgmoClient />
 *   <DgmoFoldClient />
 *   {children}
 * </RootProvider>
 * ```
 *
 * ## Why it is a second component rather than a prop on the first
 *
 * The same reason as `DgmoRenderClient`: a bundler resolves a dynamic
 * `import()` at BUILD time, so naming the fold script from a module every
 * consumer imports would put dgmo's renderer chunks in every consumer's build.
 * Kept in a module nobody imports by default, a bundler can decline to follow it.
 *
 * ## Why the import is inside the component
 *
 * `remark-dgmo/client-fold.js` exports nothing — it registers its click
 * listener by running — so a static side-effect import may be deleted by any
 * bundler honouring `sideEffects`. A dynamic import produces a value, so it
 * survives.
 */
'use client';

import { useEffect } from 'react';

export function DgmoFoldClient(): null {
  useEffect(() => {
    // The script listens on the document, so once is enough across soft
    // navigations; the effect deliberately has no dependencies.
    void import('remark-dgmo/client-fold.js');
  }, []);

  return null;
}

export default DgmoFoldClient;
