import type { CollectionEntry } from "astro:content";

// Draft posts are visible in `astro dev` (with a banner) but excluded from production builds.
export const showDrafts = import.meta.env.DEV;

// Posts in content/blog/future-posts/ are drafts for future posts. They never appear on /blog
// (dev or prod); only on the dev-only /future-posts page (see integrations/future-posts).
export const FUTURE_POSTS_DIR = "future-posts";

export const isFuturePost = ({ id }: CollectionEntry<"blog">) =>
  id.split("/")[0] === FUTURE_POSTS_DIR;

export const isPublished = (post: CollectionEntry<"blog">) =>
  !isFuturePost(post) && (showDrafts || !post.data.draft);

// Posts live in numbered folders (e.g. content/blog/4/summer-projects.md),
// so the first path segment of the id is the post number.
const postNumber = (post: CollectionEntry<"blog">) =>
  Number(post.id.split("/")[0]) || 0;

// Newest first; posts on the same date are ordered by post number.
export const sortPosts = (posts: CollectionEntry<"blog">[]) =>
  posts.sort(
    (a, b) =>
      new Date(b.data.date).getTime() - new Date(a.data.date).getTime() ||
      postNumber(b) - postNumber(a),
  );

export const postSlug = (post: CollectionEntry<"blog">) =>
  post.id.split("/").pop()!.replace(/\.md$/, "");
