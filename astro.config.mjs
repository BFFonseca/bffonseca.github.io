import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import thumbnailEditor from './src/integrations/thumbnail-editor/index.ts';
import devTools from './src/integrations/dev-tools/index.ts';
import futurePosts from './src/integrations/future-posts/index.ts';

export default defineConfig({
  site: 'https://debugled.com', // replace with your actual domain
  // Dev-only: tools page at /dev, thumbnail editor at /dev/thumbnails and drafts at /future-posts (not included in builds)
  integrations: [devTools(), thumbnailEditor(), futurePosts()],
  vite: {
    plugins: [tailwindcss()],
  },
});
