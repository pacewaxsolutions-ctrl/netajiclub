"use client";

import Link from "next/link";
import { useState } from "react";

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
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 bg-slate-900 text-white shadow">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="text-lg font-extrabold uppercase tracking-wide sm:text-xl"
        >
          Netaji <span className="text-orange-500">Club</span>, Hulurisingha
        </Link>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen((o) => !o)}
          className="rounded-md p-2 hover:bg-slate-800 md:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        <nav
          id="main-menu"
          className="hidden gap-5 text-sm font-semibold uppercase tracking-wide md:flex"
        >
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-orange-400">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>

      {open && (
        <nav className="border-t border-slate-700 bg-slate-900 px-4 pb-3 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-slate-800 py-3 text-sm font-semibold uppercase tracking-wide last:border-0 hover:text-orange-400"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
