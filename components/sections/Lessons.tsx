"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import SectionHeading from "@/components/SectionHeading";
import { useLang } from "@/components/LangProvider";
import galleryData from "@/lib/gallery.json";
import type { GalleryImage } from "@/lib/site";

const images = galleryData as GalleryImage[];

export default function Lessons() {
  const { t } = useLang();
  const [index, setIndex] = useState(-1);

  // Self-hide if the manifest is empty/absent — no broken state.
  if (!images.length) return null;

  return (
    <section id="lessons" className="bg-ink">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading eyebrow={t.lessons.eyebrow} title={t.lessons.title} tone="light" />
        <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-cream/70">
          {t.lessons.intro}
        </p>
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setIndex(i)}
              className="group relative aspect-square overflow-hidden rounded-lg bg-navy ring-1 ring-cream/10 transition-transform hover:ring-amber/40"
              aria-label={img.alt}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 360px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={Math.max(index, 0)}
        slides={images.map((img) => ({
          src: img.src,
          width: img.width,
          height: img.height,
          alt: img.alt,
        }))}
      />
    </section>
  );
}
