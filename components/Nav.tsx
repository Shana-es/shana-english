"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { useLang } from "@/components/LangProvider";

export default function Nav() {
  const { t, toggle } = useLang();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#courses", label: t.nav.courses },
    { href: "#method", label: t.nav.method },
    { href: "#lessons", label: t.nav.lessons },
    { href: "#faq", label: t.nav.faq },
    { href: "#contact", label: t.nav.contact },
  ];

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#hero"
          onClick={() => setOpen(false)}
          className="font-display text-lg font-semibold tracking-wide text-graphite transition-colors hover:text-teal"
        >
          {site.name}
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 text-sm text-slate md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-teal">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={toggle}
              className="rounded-full border border-teal/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal transition-colors hover:bg-teal hover:text-paper"
            >
              {t.toggleLabel}
            </button>
          </li>
        </ul>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggle}
            className="rounded-full border border-teal/40 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal transition-colors hover:bg-teal hover:text-paper"
          >
            {t.toggleLabel}
          </button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center text-graphite hover:text-teal"
          >
            <span className="text-2xl leading-none">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      <ul
        id="mobile-menu"
        className={`${
          open ? "block" : "hidden"
        } border-t border-ink/10 bg-paper px-6 py-4 text-graphite md:hidden`}
      >
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-base transition-colors hover:text-teal"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
