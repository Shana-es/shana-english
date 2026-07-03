"use client";

import SectionHeading from "@/components/SectionHeading";
import { useLang } from "@/components/LangProvider";

export default function Method() {
  const { t } = useLang();
  return (
    <section id="method" className="mx-auto max-w-5xl px-6 py-24 md:py-32">
      <SectionHeading eyebrow={t.method.eyebrow} title={t.method.title} />
      <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {t.method.points.map((p, i) => (
          <div key={p.title} className="flex gap-5">
            <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-teal/10 font-display text-lg font-semibold text-teal">
              {i + 1}
            </span>
            <div>
              <h3 className="text-xl font-semibold text-graphite">{p.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-slate">{p.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
