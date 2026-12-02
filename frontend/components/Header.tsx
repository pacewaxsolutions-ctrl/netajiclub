import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/insight", label: "Insight" },
  { href: "/events", label: "Events" },
  { href: "/members", label: "Members" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-slate-900 text-white shadow">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="text-xl font-extrabold uppercase tracking-wide">
          Netaji <span className="text-orange-500">Club</span>, Hulurisingha
        </Link>
        <nav className="flex flex-wrap gap-4 text-sm font-semibold uppercase tracking-wide">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-orange-400">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
