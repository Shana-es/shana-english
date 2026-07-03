"use client";

import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { useLang } from "@/components/LangProvider";

export default function About({ portrait }: { portrait: string | null }) {
  const { t } = useLang();
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
      <div className="mt-14 grid items-center gap-12 md:grid-cols-5 md:gap-14">
        {portrait ? (
          <div className="md:col-span-2">
            <div className="relative mx-auto aspect-[408/504] w-64 overflow-hidden rounded-2xl border border-teal/20 shadow-xl shadow-ink/10 sm:w-72 md:w-full">
              <Image
                src={portrait}
                alt="Shamim Esfandiyar"
                fill
                sizes="(max-width: 768px) 18rem, 320px"
                className="object-cover object-top"
              />
            </div>
          </div>
        ) : null}
        <div
          className={`${portrait ? "md:col-span-3" : "md:col-span-5"} space-y-6 text-lg leading-relaxed text-slate`}
        >
          {t.about.paras.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
