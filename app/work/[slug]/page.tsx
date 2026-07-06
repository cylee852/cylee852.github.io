import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import { getWorkBySlug, workItems } from "@/content/work";

type WorkPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return workItems.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getWorkBySlug(slug);

  if (!item) {
    return {
      title: "Work not found",
    };
  }

  return {
    title: item.title,
    description: item.summary,
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const item = getWorkBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12 sm:px-8 lg:px-10">
      <section>
        <Link href="/" className="text-sm text-stone-500 underline underline-offset-4">
          Home
        </Link>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
          {item.title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-stone-700">
          {item.summary}
        </p>
        <a
          href={item.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex text-sm font-medium text-stone-950 underline underline-offset-4"
        >
          {item.liveLabel}
        </a>
        <p className="mt-2 text-xs text-stone-500">{item.liveNote}</p>
      </section>

      <section className="mt-12 space-y-8 border-t border-stone-200 pt-8">
        <div>
          <h2 className="text-sm font-medium uppercase tracking-[0.22em] text-stone-500">
            Pain Point
          </h2>
          <ul className="mt-3 max-w-2xl list-disc space-y-2 pl-5 text-sm leading-7 text-stone-700">
            {item.painPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-medium uppercase tracking-[0.22em] text-stone-500">
            Solution
          </h2>
          <ul className="mt-3 max-w-2xl list-disc space-y-2 pl-5 text-sm leading-7 text-stone-700">
            {item.solutions.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-medium uppercase tracking-[0.22em] text-stone-500">
            Live Work
          </h2>
          <a
            href={item.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex text-sm leading-7 text-stone-700 underline underline-offset-4"
          >
            {item.liveLabel}
          </a>
          <p className="mt-1 text-xs text-stone-500">{item.liveNote}</p>
        </div>
        <div className="pt-4">
          <Image
            src={item.imageSrc}
            alt={item.imageAlt}
            width={1600}
            height={900}
            className="h-auto w-full rounded-2xl border border-stone-200"
          />
        </div>
      </section>
    </main>
  );
}
