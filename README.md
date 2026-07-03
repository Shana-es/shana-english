# IELTS with Shamim

Marketing site for **Shamim Esfandiyar**, an English & IELTS teacher
(Instagram [@ielts_with_shamim](https://www.instagram.com/ielts_with_shamim/)).

- **Live:** https://shana-english.vercel.app
- **Stack:** Next.js 16 (App Router, Turbopack) · Tailwind CSS v4 · TypeScript
- **Bilingual:** English (LTR) + Persian/Farsi (RTL) with a header toggle.
  All copy lives in `lib/i18n.ts`; the active language is held by
  `components/LangProvider.tsx`, which also sets `<html lang/dir>`.

## Structure

- `app/` — layout (fonts, metadata, JSON-LD), page, sitemap/robots.
- `components/sections/` — Hero, About, Courses, Method, Lessons, Faq, Contact.
- `lib/site.ts` — canonical URL, brand, Instagram handle.
- `lib/i18n.ts` — the full EN/FA content dictionary.
- `public/portrait.jpg` — hero/about portrait (cropped from an Instagram promo).
- `public/gallery/*` — curated bilingual teaching cards for the Lessons grid.

## Images

Sourced from the public Instagram account with `gallery-dl` (authenticated),
then curated by hand. The gallery shows Shamim's own English/Persian vocabulary,
idiom and grammar cards. To regenerate the gallery manifest after changing the
files in `public/gallery/`:

```bash
npm run gallery   # writes lib/gallery.json (also runs automatically on build)
```

Per-image alt text is kept in `lib/gallery-alt.json`.

## Develop / build / deploy

```bash
npm run dev            # local dev
npm run build          # production build (runs the gallery manifest first)
vercel deploy --prod   # publish to Vercel
```
