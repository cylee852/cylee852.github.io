type CalloutProps = {
  title: string;
  children: React.ReactNode;
};

export function Callout({ title, children }: CalloutProps) {
  return (
    <aside className="my-8 border-l border-stone-300 pl-5">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.24em] text-stone-500">
        {title}
      </p>
      <div className="leading-7 text-stone-700">{children}</div>
    </aside>
  );
}
