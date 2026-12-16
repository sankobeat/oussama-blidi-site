import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { posts, testimonials, gallery, site } from "../data/content";
import Portrait from "../components/Portrait";
import { SectionTitle, PostCard, FeaturedQuote, Badge, formatDate } from "../components/ui";
import {
  IconShield,
  IconUsers,
  IconSpark,
  IconArrowLeft,
  IconArrowRight,
  IconCalendar,
} from "../components/Icons";

export default function Home() {
  const { t, lang, isRTL } = useLanguage();
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  const [featured, ...rest] = posts;
  const latest = rest.slice(0, 2);
  const quote = testimonials[0];
  const pillarIcons = [IconShield, IconSpark, IconUsers];
  const statValues = [site.stats.graduated, site.stats.apw, site.stats.followers];

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden border-b border-ink-100">
        <div className="hero-glow absolute inset-0" aria-hidden="true" />
        <div
          className="blob-green absolute -top-24 -start-24 h-72 w-72 rounded-full"
          aria-hidden="true"
        />
        <div
          className="blob-red absolute -bottom-28 end-10 h-72 w-72 rounded-full"
          aria-hidden="true"
        />

        <div className="container-page relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/70 px-4 py-2 text-xs font-bold text-green-800 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-red-500" aria-hidden="true" />
              {t.home.heroBadge}
            </p>

            <h1 className="mt-6 text-4xl font-bold leading-[1.15] text-ink-900 md:text-6xl">
              {t.home.heroTitleA}{" "}
              <span className="relative inline-block text-green-700">
                {t.home.heroTitleHighlight}
                <svg
                  viewBox="0 0 200 12"
                  className="absolute -bottom-2 start-0 h-3 w-full text-red-500/70"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8c40-5 80-5 120-3s50 2 76-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              {t.home.heroTitleB}
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-ink-500 md:text-lg">
              {t.home.heroLead}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/programme" className="btn-primary">
                {t.home.heroCtaPrimary}
                <Arrow className="h-4 w-4" />
              </Link>
              <Link to="/parcours" className="btn-ghost">
                {t.home.heroCtaSecondary}
              </Link>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-ink-100 pt-7">
              {t.home.heroStats.map((label, i) => (
                <div key={i} className="border-s-2 border-green-200 ps-4 first:border-s-0 first:ps-0">
                  <dt className="font-heading text-3xl font-bold leading-none text-green-700">
                    {statValues[i]}
                  </dt>
                  <dd className="mt-2 text-[0.7rem] leading-snug text-ink-400">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative animate-fade-up">
            <Portrait alt={t.home.heroPhotoAlt} placeholder={t.home.heroPhotoPlaceholder} />
          </div>
        </div>
      </section>

      {/* ================= PILLARS ================= */}
      <section className="pattern-green section">
        <div className="container-page">
          <SectionTitle
            center
            dark
            eyebrow={t.home.pillarsTitle}
            title={t.home.pillarsTitle}
            lead={t.home.pillarsLead}
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.home.pillars.map((p, i) => {
              const Icon = pillarIcons[i] ?? IconShield;
              return (
                <article
                  key={i}
                  className="group relative overflow-hidden rounded-3xl border border-white/15 bg-green-900/40 p-7 text-center backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <span
                    className="absolute -top-6 -end-6 font-heading text-6xl font-bold text-white/5"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white/10 text-green-100 ring-1 ring-white/10">
                    <Icon className="h-8 w-8" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-white">{p.title}</h3>
                  <span
                    className="mx-auto mt-3 block h-0.5 w-10 rounded-full bg-red-500"
                    aria-hidden="true"
                  />
                  <p className="mt-4 text-sm leading-relaxed text-green-50/80">{p.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FEATURED POST + LATEST ================= */}
      <section className="pattern-light section border-y border-ink-100">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              eyebrow={t.posts.title}
              title={t.home.latestTitle}
              lead={t.home.latestLead}
            />
            <Link
              to="/posts"
              className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-bold text-green-700 transition-colors hover:border-green-400 hover:bg-green-50"
            >
              {t.common.allPosts}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* big featured card */}
            <article className="group relative overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card transition-shadow duration-300 hover:shadow-lift">
              <Link to={`/posts/${featured.slug}`} className="block">
                <div className="relative overflow-hidden">
                  <img
                    src={featured.image}
                    alt={featured.title[lang]}
                    className="aspect-[16/11] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span
                    className="absolute inset-x-0 bottom-0 h-1.5 flag-rule"
                    aria-hidden="true"
                  />
                  <span className="absolute top-4 start-4">
                    <Badge tone="red">{t.posts.categories[featured.category]}</Badge>
                  </span>
                </div>

                <div className="p-7">
                  <span className="inline-flex items-center gap-1.5 text-xs text-ink-400">
                    <IconCalendar className="h-4 w-4" />
                    {formatDate(featured.date, lang)}
                  </span>
                  <h3 className="mt-3 text-xl font-bold leading-snug text-ink-900 transition-colors group-hover:text-green-800 md:text-2xl">
                    {featured.title[lang]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500">
                    {featured.excerpt[lang]}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-green-700">
                    {t.common.readPost}
                    <Arrow className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </article>

            {/* two stacked cards */}
            <div className="flex flex-col gap-6">
              {latest.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHAT PEOPLE SAY ================= */}
      <section className="stripes-red section border-b border-red-100 bg-red-50">
        <div className="container-page">
          <SectionTitle
            center
            eyebrow={t.home.trustTitle}
            title={t.home.trustTitle}
            lead={t.home.trustLead}
          />

          <div className="mt-10">
            <FeaturedQuote
              item={quote}
              ctaLabel={t.home.trustCta}
              ctaHref={site.facebook}
            />
          </div>

          <p className="mt-6 text-center text-xs text-red-700/60">{t.home.trustNote}</p>

          <div className="mt-4 text-center">
            <a
              href={site.facebook}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-sm font-bold text-red-700 underline decoration-red-300 underline-offset-4 transition-colors hover:text-red-900"
            >
              {t.home.trustCta}
            </a>
          </div>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="section border-b border-ink-100">
        <div className="container-page">
          <SectionTitle
            center
            eyebrow={t.home.galleryTitle}
            title={t.home.galleryTitle}
            lead={t.home.galleryLead}
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((img, i) => (
              <figure
                key={i}
                className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-ink-100 bg-ink-100 shadow-card"
              >
                <img
                  src={img.src}
                  alt={img.alt[lang]}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-900/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1 flag-rule"
                  aria-hidden="true"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="pattern-green relative overflow-hidden">
        <div
          className="blob-red absolute -bottom-20 -end-10 h-64 w-64 rounded-full"
          aria-hidden="true"
        />
        <div className="container-page relative flex flex-col items-center gap-6 py-20 text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold text-green-50"
          >
            <span className="h-2 w-2 rounded-full bg-red-400" aria-hidden="true" />
            {t.meta.tagline}
          </span>

          <h2 className="max-w-2xl text-3xl font-bold text-white md:text-4xl">
            {t.home.ctaTitle}
          </h2>
          <p className="max-w-xl text-sm text-green-50/80">{t.home.ctaLead}</p>

          <Link to="/contact" className="btn-accent mt-2">
            {t.common.contactMe}
            <Arrow className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}