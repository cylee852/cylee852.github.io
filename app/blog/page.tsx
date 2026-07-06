import Link from "next/link";

import { blogPosts } from "@/content/posts";

function formatDate(dateString: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateString));
}

export const metadata = {
  title: "Blog",
  description: "Archive of posts written in markdown and MDX.",
};

export default function BlogIndexPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12 sm:px-8 lg:px-10">
      <section>
        <h1 className="text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
          Blog
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-700">
          My thoughts on Tech, Startup, Finance, Personal Growth.
        </p>
      </section>

      <section className="mt-12 border-t border-stone-200 pt-10">
        {blogPosts.length === 0 ? (
          <p className="text-stone-700">Blog posts are temporarily hidden.</p>
        ) : (
          <div className="space-y-10">
            {blogPosts.map((post) => (
              <article key={post.slug} className="space-y-3">
                <p className="text-sm text-stone-500">
                  {formatDate(post.publishedAt)} · {post.readingTime}
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-stone-950">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="max-w-2xl leading-7 text-stone-700">
                  {post.description}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
