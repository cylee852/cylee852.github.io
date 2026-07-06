export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readingTime: string;
};

export const blogPosts: BlogPost[] = [];

export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
