"use client";

import Image from "next/image";
import { useLang } from "@/components/LangProvider";

export default function Hero({ portrait }: { portrait: string | null }) {
  const { t } = useLang();
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-ink pt-24 pb-16"
    >
      {/* Layered gradient base — always present, so the hero is never blank. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 120% at 15% 15%, #13293d 0%, #0e1b2b 55%), radial-gradient(90% 90% at 90% 85%, rgba(15,118,110,0.35) 0%, rgba(14,27,43,0) 60%)",
        }}
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:gap-10">
        {/* Text */}
        <div className="text-center md:text-start">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-amberlt">
            {t.hero.eyebrow}
          </p>
          <h1 className="text-5xl leading-tight text-cream sm:text-6xl">
            {t.hero.title}
          </h1>
          <p className="mt-3 text-lg font-semibold tracking-wide text-teallt">
            {t.hero.name}
          </p>
          <p className="mx-auto mt-6 max-w-md text-lg text-cream/80 md:mx-0">
            {t.hero.tagline}
          </p>
          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center md:justify-start">
            <a
              href="#contact"
              className="inline-block rounded-full bg-amber px-8 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-ink transition-colors hover:bg-amberlt"
            >
              {t.hero.ctaPrimary}
            </a>
            <a
              href="#courses"
              className="inline-block rounded-full border border-cream/30 px-8 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-cream transition-colors hover:border-teallt hover:text-teallt"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>

        {/* Portrait */}
        {portrait ? (
          <div className="mx-auto w-full max-w-sm md:max-w-none">
            <div className="relative mx-auto aspect-[408/504] w-[78%] overflow-hidden rounded-2xl border border-amber/30 shadow-2xl shadow-black/40 sm:w-[62%] md:w-full md:max-w-md">
              <Image
                src={portrait}
                alt="Shamim Esfandiyar, English and IELTS teacher"
                fill
                priority
                sizes="(max-width: 768px) 62vw, 420px"
                className="object-cover object-top"
              />
            </div>
          </div>
        ) : null}
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label={t.hero.scroll}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-amberlt/70 transition-colors hover:text-amberlt"
      >
        <span className="block h-10 w-px animate-pulse bg-current" />
      </a>
    </section>
  );
}
