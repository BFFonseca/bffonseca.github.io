import type { CollectionEntry } from "astro:content";

// Draft posts are visible in `astro dev` (with a banner) but excluded from production builds.
export const showDrafts = import.meta.env.DEV;

export const isPublished = ({ data }: CollectionEntry<"blog">) =>
  showDrafts || !data.draft;
