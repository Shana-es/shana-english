"use client";

import SectionHeading from "@/components/SectionHeading";
import { useLang } from "@/components/LangProvider";

export default function Courses() {
  const { t } = useLang();
  return (
    <section
      id="courses"
      className="border-y border-ink/5 bg-paper2/60"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading eyebrow={t.courses.eyebrow} title={t.courses.title} />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.courses.items.map((c) => (
            <div
              key={c.title}
              className="group rounded-xl border border-ink/10 bg-paper p-7 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="deco-diamond mb-5" aria-hidden="true" />
              <h3 className="text-xl font-semibold text-teal">{c.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-slate">{c.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-block rounded-full bg-teal px-8 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-paper transition-colors hover:bg-teallt"
          >
            {t.courses.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
