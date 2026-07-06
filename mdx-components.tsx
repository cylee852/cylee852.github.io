import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ className, ...props }) => (
      <h1
        className={`mt-12 text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl ${className ?? ""}`}
        {...props}
      />
    ),
    h2: ({ className, ...props }) => (
      <h2
        className={`mt-10 text-2xl font-semibold tracking-tight text-stone-950 ${className ?? ""}`}
        {...props}
      />
    ),
    h3: ({ className, ...props }) => (
      <h3
        className={`mt-8 text-xl font-semibold tracking-tight text-stone-950 ${className ?? ""}`}
        {...props}
      />
    ),
    p: ({ className, ...props }) => (
      <p
        className={`my-5 leading-8 text-stone-700 ${className ?? ""}`}
        {...props}
      />
    ),
    a: ({ className, ...props }) => (
      <a
        className={`underline underline-offset-4 decoration-stone-300 transition hover:decoration-stone-950 ${className ?? ""}`}
        {...props}
      />
    ),
    ul: ({ className, ...props }) => (
      <ul
        className={`my-5 list-disc space-y-3 pl-6 text-stone-700 ${className ?? ""}`}
        {...props}
      />
    ),
    ol: ({ className, ...props }) => (
      <ol
        className={`my-5 list-decimal space-y-3 pl-6 text-stone-700 ${className ?? ""}`}
        {...props}
      />
    ),
    li: ({ className, ...props }) => (
      <li className={`leading-7 ${className ?? ""}`} {...props} />
    ),
    blockquote: ({ className, ...props }) => (
      <blockquote
        className={`my-8 border-l border-stone-300 pl-5 text-stone-700 ${className ?? ""}`}
        {...props}
      />
    ),
    hr: ({ className, ...props }) => (
      <hr
        className={`my-10 border-stone-200 ${className ?? ""}`}
        {...props}
      />
    ),
    pre: ({ className, ...props }) => (
      <pre
        className={`my-6 overflow-x-auto border border-stone-200 bg-stone-50 p-5 text-sm leading-7 text-stone-900 ${className ?? ""}`}
        {...props}
      />
    ),
    code: ({ className, ...props }) => (
      <code
        className={`rounded bg-stone-100 px-1 py-0.5 text-[0.95em] text-stone-900 ${className ?? ""}`}
        {...props}
      />
    ),
    table: ({ className, ...props }) => (
      <div className="my-8 overflow-x-auto">
        <table
          className={`w-full border-collapse text-left text-sm text-stone-700 ${className ?? ""}`}
          {...props}
        />
      </div>
    ),
    thead: ({ className, ...props }) => (
      <thead className={`border-b border-stone-200 ${className ?? ""}`} {...props} />
    ),
    tbody: ({ className, ...props }) => <tbody className={className} {...props} />,
    tr: ({ className, ...props }) => (
      <tr className={`border-b border-stone-200 ${className ?? ""}`} {...props} />
    ),
    th: ({ className, ...props }) => (
      <th
        className={`py-3 pr-4 font-semibold text-stone-950 ${className ?? ""}`}
        {...props}
      />
    ),
    td: ({ className, ...props }) => (
      <td className={`py-3 pr-4 align-top ${className ?? ""}`} {...props} />
    ),
    img: ({ className, alt, ...props }) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        alt={alt ?? ""}
        className={`my-8 max-w-full ${className ?? ""}`}
        {...props}
      />
    ),
    ...components,
  };
}
