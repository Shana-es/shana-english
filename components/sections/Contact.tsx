"use client";

import SectionHeading from "@/components/SectionHeading";
import { site } from "@/lib/site";
import { useLang } from "@/components/LangProvider";

export default function Contact() {
  const { t } = useLang();
  return (
    <section id="contact" className="relative overflow-hidden bg-ink">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-0 opacity-80"
        style={{
          background:
            "radial-gradient(90% 90% at 80% 10%, rgba(15,118,110,0.35) 0%, rgba(14,27,43,0) 55%), radial-gradient(80% 80% at 10% 90%, rgba(217,138,43,0.25) 0%, rgba(14,27,43,0) 55%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
        <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} tone="light" />
        <div className="mt-12 flex flex-col items-center gap-7 text-lg text-cream/85">
          <p className="max-w-xl">{t.contact.body}</p>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-amber px-8 py-3.5 text-base font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-amberlt"
          >
            <span aria-hidden="true">✦</span>
            {t.contact.button}
          </a>
          <p className="max-w-xl text-base text-cream/65">{t.contact.note}</p>
        </div>
      </div>
    </section>
  );
}
