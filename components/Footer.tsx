"use client";

import { site } from "@/lib/site";
import { useLang } from "@/components/LangProvider";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-cream/10 bg-ink px-6 py-12 text-center text-sm text-cream/55">
      <div className="deco-rule mb-6" aria-hidden="true">
        <span className="deco-diamond" />
      </div>
      <p className="text-cream/80">{t.footer.tagline}</p>
      <p className="mt-4">
        <a
          href={site.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-amberlt transition-colors hover:text-amber"
        >
          @{site.instagram}
        </a>
      </p>
      <p className="mt-4 text-cream/40">
        © {site.name}. {t.footer.rights}
      </p>
    </footer>
  );
}
