# IELTS with Shamim — technical handoff

A developer-oriented guide to editing, building and deploying the site. If you just want to
publish it, see **START-HERE.md** first.

- **Live production:** https://shana-english.vercel.app
- **Stack:** Next.js 16 (App Router, Turbopack) · React 19 · Tailwind CSS v4 · TypeScript
- **Hosting now:** Vercel (static-rendered; the whole site prerenders to static HTML)

---

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build & publish

```bash
npm run build            # production build (Vercel uses this)
vercel deploy --prod     # publish to Vercel (needs the Vercel CLI + login)
```

### Static export (for any host / drag-and-drop)

```bash
STATIC_EXPORT=1 npm run build   # writes a self-contained ./out folder
```

Upload the contents of `out/` to any static host (Netlify Drop, GitHub Pages, cPanel, S3…).
The pre-built copy of this is the `ielts-with-shamim-static-site.zip` in the handoff package.

---

## Where everything lives

```
app/            layout (fonts, SEO metadata, structured data), page, sitemap/robots/manifest, icons
components/     Nav, Footer, LangProvider (language toggle), SectionHeading
components/sections/   Hero, Highlights, About, Courses, Method, Lessons, Faq, Contact
lib/site.ts     brand name, teacher name, Instagram handle, canonical URL
lib/i18n.ts     ← ALL page text, English + Persian, in one place
lib/seo.ts      schema.org structured data (Organization, Person, Courses, FAQ)
lib/gallery-alt.json   alt text for each lesson image
public/portrait.jpg    the hero / about photo
public/gallery/        the 12 lesson images shown in the grid
public/og.jpg          social-share preview image (1200×630)
```

---

## Common edits

### Change any wording (English or Persian)
Edit **`lib/i18n.ts`**. It has two blocks, `en` and `fa`, with identical structure. Change the
text, keep the quotes. Rebuild.

### Change the Instagram link, name, or site URL
Edit **`lib/site.ts`**.

### Add WhatsApp / Telegram / email / phone contact
Open `components/sections/Contact.tsx` and add buttons next to the Instagram one, e.g.

```tsx
<a href="https://wa.me/98XXXXXXXXXX">WhatsApp</a>
<a href="https://t.me/yourhandle">Telegram</a>
<a href="mailto:you@example.com">Email</a>
```

Add matching labels to `lib/i18n.ts` if you want them translated.

### Replace the photo of Shamim
Drop a new image in as **`public/portrait.jpg`** (a tall / portrait-orientation photo works best).
Rebuild.

### Change the lesson images (the grid)
1. Put your images in `public/gallery/` (JPG/PNG/WebP). They're shown in filename order, so name
   them `01-…`, `02-…`, etc.
2. Add a short description for each in `lib/gallery-alt.json` (helps accessibility & SEO).
3. Run `npm run gallery` (this reads image sizes and rebuilds `lib/gallery.json`).
   It also runs automatically on every `npm run build`.

---

## Custom domain

On Vercel: **Project → Settings → Domains → Add**, then point your domain's DNS as Vercel shows.
After the domain is live, update `SITE_URL` in `lib/site.ts` to the new address and redeploy, so the
canonical URL, sitemap and social-share tags all use it.

---

## SEO that's already set up

- Descriptive title/description, keywords (EN + FA), Open Graph + Twitter card with a custom
  1200×630 preview image (`public/og.jpg`).
- `schema.org` structured data: EducationalOrganization, Person (Shamim), the course catalogue, and
  an FAQ block (eligible for Google rich results).
- `sitemap.xml`, `robots.txt`, web manifest, favicon + Apple touch icon, theme color.
- Accessible: keyboard focus states, skip-to-content link, image alt text, reduced-motion support.

---

## About the images

Photos and lesson cards were sourced from the public Instagram account and curated by hand. The
portrait and lower-resolution cards were upscaled/sharpened (Real-ESRGAN) for crispness. The
gallery shows Shamim's own bilingual English/Persian vocabulary, idiom and grammar cards. Student
DMs and private score screenshots were deliberately **not** published, for privacy.
