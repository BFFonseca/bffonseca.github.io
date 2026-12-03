// Dev-only /future-posts pages: drafts kept in src/content/blog/future-posts/.
// The routes are only injected by the dev server, so none of this is part of `astro build`,
// and lib/drafts.ts keeps those posts off /blog everywhere.
import type { AstroIntegration } from 'astro';
import { fileURLToPath } from 'node:url';

export default function futurePosts(): AstroIntegration {
  return {
    name: 'future-posts',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command !== 'dev') return;
        const page = (file: string) => fileURLToPath(new URL(file, import.meta.url));
        injectRoute({ pattern: '/future-posts', entrypoint: page('./list.astro') });
        injectRoute({ pattern: '/future-posts/[slug]', entrypoint: page('./post.astro') });
      },
    },
  };
}
