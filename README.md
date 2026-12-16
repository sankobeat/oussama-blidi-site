# Ousama Blidi — الموقع الرسمي / Site officiel

Personal blog and political programme site for Ousama Blidi.
Bilingual **العربية (RTL) / Français (LTR)** with a live language switcher.

Stack: **Vite + React 18 + React Router 6 + Tailwind CSS 3**. No backend yet.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle -> dist/
npm run preview  # serve the build locally
```

## Pages

| Route | Description |
|---|---|
| `/` | Hero with portrait, pillars, latest posts, trust/testimonials, CTA |
| `/parcours` | Bio, values, education + experience timelines |
| `/programme` | Programme axes with concrete actions, beliefs, affiliations |
| `/posts` | All positions/statements with category filters |
| `/posts/:slug` | Single statement + related posts |
| `/contact` | Contact form (client-side validation, not wired to a backend) |

## Where to put real content

Everything user-facing lives in two files — no component edits needed:

- **`src/i18n/translations.js`** — all UI text, in `ar` and `fr`. Every key must exist in both.
- **`src/data/content.js`** — `posts[]`, `testimonials[]`, social links, hero stats.

### Portrait photo

Drop the polished photo at **`public/portrait.jpg`**. The hero picks it up
automatically; until then a styled placeholder renders in its place.

### Adding a post

Append to `posts` in `src/data/content.js`:

```js
{
  id: "unique-id",
  slug: "url-slug",                    // becomes /posts/url-slug
  category: "congratulations",         // congratulations | plans | statements | events
  date: "2026-07-01",
  title:   { ar: "…", fr: "…" },
  excerpt: { ar: "…", fr: "…" },
  body:    { ar: ["para 1", "para 2"], fr: ["para 1", "para 2"] },
}
```

### Adding a testimonial

Append to `testimonials` in `src/data/content.js` — each needs `name`, `role`, `text`, both languages.

## Language / RTL behaviour

`LanguageContext` owns `lang`, flips `document.documentElement.dir` between
`rtl` and `ltr`, sets `lang`, and persists the choice in `localStorage`
(key `ob-lang`). Default is Arabic.

**RTL gotcha:** components should use logical Tailwind utilities
(`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `border-s-*`) rather than
`ml-*` / `left-*`, so the layout mirrors correctly in both directions.

## Design system

Tailwind theme extended in `tailwind.config.js`:

- `green-*` — `#0b7a3b` (700) primary
- `red-*` — `#d21034` (500) accent
- `ink-*` — neutral text/border ramp
- Fonts: `font-heading` → Noto Kufi Arabic, `font-body` → Cairo (loaded in `index.html`)
- Component classes (`.btn-primary`, `.card`, `.eyebrow`, `.section`, `.flag-rule`,
  `.hero-glow`) are defined in `src/styles/index.css`.

## Still to do

- [x] Real bio / education / experience from the Facebook profile
- [x] `public/portrait.jpg` + 3 gallery photos
- [x] One real Facebook comment in `testimonials`
- [ ] Add more testimonials once they are publicly visible (login wall blocks the rest)
- [ ] Replace the remaining sample posts and programme axes with real material
- [ ] Backend for the contact form (plus spam protection)
- [ ] Real social links in `src/data/content.js` → `site.socials`
- [ ] SEO: per-page `<meta description>`, Open Graph tags, `sitemap.xml`

## Note on content

Current text is **provisional sample content** written for layout purposes only.
It is not documentation of real positions and must be replaced before publishing.