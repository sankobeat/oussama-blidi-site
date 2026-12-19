# Oussama Blidi — الموقع الشخصي / Journal personnel

A bilingual **العربية (RTL) / Français (LTR)** editorial website for Oussama Blidi, from Ksar El Boukhari, Médéa.

**Live:** https://oussama-blidi-site.pages.dev

Built with **Vite + React 18 + React Router 7 + Tailwind CSS 3**, deployed as a static SPA on Cloudflare Pages.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
npm run deploy   # build + publish to Cloudflare Pages project oussama-blidi-site (master)
```

The project is a static front-end. There is no server, database or tracking script.

## Design direction

- **Editorial and warm**, not a campaign template: warm ivory paper, deep pine green, clay red and restrained gold.
- **Typography:** Amiri for Arabic display, Cormorant Garamond for French display and Latin accents, IBM Plex Sans Arabic for body/UI.
- **Identity:** circular Arabic monogram, eight-point ornament, thin engraved rules, blueprint-like paper textures, editorial numbered sections.
- **Motion:** soft rise/fade-up on the hero and IntersectionObserver scroll reveals elsewhere; all disabled under `prefers-reduced-motion`.
- **Bilingual by design:** the header language switch updates `<html lang>`, `<html dir>`, page copy, document title, meta description and persisted choice (`localStorage` key `ob-lang`). Layouts use logical properties so both directions mirror correctly.
- **Responsive:** checked at 320, 360, 390, 768, 1024, 1280 and 1440 px in both languages; mobile overlay menu with scroll lock and Escape close.

## Pages

| Route | Description |
|---|---|
| `/` | Editorial hero, three verified facts, portrait card, featured writing, real Facebook comments, follow CTA |
| `/parcours` | Biography, profile card, education and current-functions timelines |
| `/posts` | Journal index (currently one verified post) |
| `/posts/:slug` | Full post, translated version, original source link, real comments |
| `/contact` | Verified Facebook contact channel, location and public profile card |
| `/programme` | Redirects to `/parcours` (legacy URL) |
| anything else | Bilingual 404 state |

## Verified content only

The previous version contained provisional sample material. This version was rebuilt from the **publicly visible profile and public post only** (checked 19 December 2026).

Source: https://www.facebook.com/people/Oussama-Blidi/61597407325403/

What is included:

- Current public roles shown on the profile: **Ingénieur d'État en statistique** (secteur de l'Intérieur et des collectivités locales) and **Membre de l'Assemblée populaire de wilaya**.
- Public education/location information: sciences économiques, Université Yahia Farès de Médéa, promotion 2020; Ksar El Boukhari, Médéa.
- Follower count read from the public profile at check time: **523** (`src/data/content.js → site.followers`, `translations.js` homepage/contact facts).
- One public post: the **14 December 2026** congratulation to M. Hamza Chouihi. Arabic body text is reproduced from the expanded post; the French version is a translation. The permanent Facebook permalink is stored on the post and linked from the article.
- Four comments published under that post by Abdou Boundouk, Houssem Ziane, Hicham Chinwi and Mustapha Chetouane. Arabic text is kept as written; French is translated.

What was **removed on purpose** because it could not be verified as his:

- the invented programme axes, values, political positions, sample statements and extra sample posts;
- unverified gallery photos (`gallery-1/2/3.jpg` — removed from `public/`), placeholder email `contact@ousamablidi.dz`, fake Instagram/YouTube links;
- the dummy contact form. The only contact route is the verified public Facebook profile.

Only `public/portrait.jpg` remains as a photo. No claim should be added to the site unless it is traceable to Oussama's own public words or a reliable source.

## Where to edit

- **`src/data/content.js`** — `site` (official Facebook link, source permalink, follower count), `posts[]`, `comments[]`.
- **`src/i18n/translations.js`** — all UI copy in both languages; every key should exist in `ar` and `fr`.
- **`src/pages/`** — Home, About (`/parcours`), Posts, PostDetail, Contact.
- **`src/components/`** — `Brand`, `Header`, `Footer`, `Reveal`, `Sections` (post cover, featured post, comments, follow CTA), `ui` (containers, buttons, headings, profile card), `Icons`.
- **`src/styles/index.css` + `tailwind.config.js`** — theme tokens, fonts, textures, motion and reveal helper.

### Adding a real post later

Append an object to `posts` in `src/data/content.js`:

```js
{
  id: "unique-id",
  slug: "url-slug",
  category: "congratulations", // mapped in translations.js → posts.categories
  date: "YYYY-MM-DD",
  source: "https://www.facebook.com/permalink.php?...", // public source
  title: { ar: "…", fr: "…" },
  excerpt: { ar: "…", fr: "…" },
  salutation: { ar: "…", fr: "…" },
  body: { ar: ["…"], fr: ["…"] },
  pullQuote: { ar: "…", fr: "…" },
  signature: { ar: "…", fr: "…" },
}
```

Add new categories to both languages. Only publish material that is actually public on his profile or supplied/approved by him.

## Deployment

- GitHub: https://github.com/sankobeat/oussama-blidi-site (public repo, branch `master`)
- Cloudflare Pages project: `oussama-blidi-site` (production branch `master`)
- Live custom Pages URL: https://oussama-blidi-site.pages.dev
- `public/_redirects`: SPA fallback so deep links such as `/posts/felicitations-hamza-chouihi` work directly.
- `public/_headers`: security headers + long-lived caching for fingerprinted `/assets/*`.
- `public/og-cover.jpg` (1200×630), `public/favicon.svg`, `public/robots.txt`, `public/sitemap.xml`, Open Graph/Twitter metadata in `index.html`.
