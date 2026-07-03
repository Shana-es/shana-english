"use client";

import { useLang } from "@/components/LangProvider";

export default function Highlights() {
  const { t } = useLang();
  return (
    <section aria-label="Highlights" className="border-b border-ink/10 bg-ink">
      <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 py-5 text-sm text-cream/80">
        {t.highlights.map((h) => (
          <li key={h} className="flex items-center gap-2.5">
            <span className="deco-diamond" aria-hidden="true" />
            <span className="tracking-wide">{h}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
