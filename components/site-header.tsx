import Link from "next/link";

const navItems = [
  { href: "/", label: "About Me" },
  { href: "/blog", label: "Blog" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between px-6 py-5 sm:px-8 lg:px-10">
        <Link href="/" className="text-sm font-semibold text-stone-950">
          Roger Lee
        </Link>
        <nav className="flex items-center gap-6 text-sm text-stone-600">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-stone-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
