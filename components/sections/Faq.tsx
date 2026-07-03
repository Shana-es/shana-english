"use client";

import SectionHeading from "@/components/SectionHeading";
import { useLang } from "@/components/LangProvider";

export default function Faq() {
  const { t } = useLang();
  return (
    <section id="faq" className="border-y border-ink/5 bg-paper2/60">
      <div className="mx-auto max-w-3xl px-6 py-24 md:py-32">
        <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />
        <dl className="mt-14 space-y-8">
          {t.faq.items.map((f) => (
            <div key={f.q} className="border-b border-ink/10 pb-6">
              <dt className="text-lg font-semibold text-graphite">{f.q}</dt>
              <dd className="mt-2 text-base leading-relaxed text-slate">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
