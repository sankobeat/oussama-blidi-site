import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { IconCalendar, IconArrowLeft, IconArrowRight, IconQuote } from "./Icons";

/* ---------------- Section heading ---------------- */
export function SectionTitle({ eyebrow, title, lead, center = false, dark = false }) {
  return (
    <div className={(center ? "mx-auto text-center " : "") + "max-w-2xl"}>
      {eyebrow && (
        <p className={"eyebrow " + (dark ? "text-green-200" : "text-green-700")}>{eyebrow}</p>
      )}
      <h2
        className={
          "mt-2 text-2xl font-bold md:text-3xl " + (dark ? "text-white" : "text-ink-900")
        }
      >
        {title}
      </h2>
      {lead && (
        <p className={"mt-3 text-base " + (dark ? "text-green-50/80" : "text-ink-500")}>
          {lead}
        </p>
      )}
    </div>
  );
}

/* ---------------- Badge ---------------- */
export function Badge({ children, tone = "green" }) {
  const tones = {
    green: "bg-green-50 text-green-800 border-green-200",
    red: "bg-red-50 text-red-700 border-red-200",
    ink: "bg-ink-50 text-ink-600 border-ink-200",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${
        tones[tone] ?? tones.green
      }`}
    >
      {children}
    </span>
  );
}

/* ---------------- Date formatting ---------------- */
export function formatDate(iso, lang) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(lang === "ar" ? "ar-DZ" : "fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

/* ---------------- Post card ---------------- */
export function PostCard({ post }) {
  const { t, lang, isRTL } = useLanguage();
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;
  const tone = post.category === "congratulations" ? "red" : "green";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-lift">
      {post.image && (
        <Link to={`/posts/${post.slug}`} className="relative block overflow-hidden">
          <img
            src={post.image}
            alt={post.title[lang]}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span
            className="flag-rule absolute inset-x-0 bottom-0 h-1 opacity-90"
            aria-hidden="true"
          />
          <span className="absolute top-3 start-3">
            <Badge tone={tone}>{t.posts.categories[post.category] ?? post.category}</Badge>
          </span>
        </Link>
      )}

      <div className="flex flex-1 flex-col p-6">
        {!post.image && (
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge tone={tone}>{t.posts.categories[post.category] ?? post.category}</Badge>
          </div>
        )}

        <span className="inline-flex items-center gap-1.5 text-xs text-ink-400">
          <IconCalendar className="h-4 w-4" />
          {formatDate(post.date, lang)}
        </span>

        <h3 className="mt-2 text-lg font-bold leading-snug text-ink-900 transition-colors group-hover:text-green-800">
          {post.title[lang]}
        </h3>
        <p className="mt-2 flex-1 text-sm text-ink-500">{post.excerpt[lang]}</p>

        <Link
          to={`/posts/${post.slug}`}
          className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-green-700 transition-colors hover:text-green-900"
        >
          {t.common.readPost}
          <Arrow className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

/* ---------------- Testimonial card ---------------- */
export function TestimonialCard({ item }) {
  const { lang } = useLanguage();
  const initial = (item.name[lang] ?? "?").trim().charAt(0);

  return (
    <figure className="card flex h-full flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <IconQuote className="h-7 w-7 text-green-200" />
        {item.real && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-2.5 py-1 text-[0.65rem] font-bold text-green-800">
            <span className="h-1.5 w-1.5 rounded-full bg-green-600" aria-hidden="true" />
            Facebook
          </span>
        )}
      </div>
      <blockquote className="flex-1 text-sm leading-relaxed text-ink-700">
        {item.text[lang]}
      </blockquote>
      <figcaption className="flex items-center gap-3 border-t border-ink-100 pt-4">
        <span
          className="grid h-10 w-10 place-items-center rounded-full bg-green-700 text-sm font-bold text-white"
          aria-hidden="true"
        >
          {initial}
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-bold text-ink-900">{item.name[lang]}</span>
          <span className="text-xs text-ink-400">{item.role[lang]}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/* ---------------- Featured quote (single real testimonial) ---------------- */
export function FeaturedQuote({ item, ctaLabel, ctaHref }) {
  const { lang } = useLanguage();
  const initial = (item.name[lang] ?? "?").trim().charAt(0);

  const Body = (
    <>
      <IconQuote className="h-10 w-10 text-red-200" />
      <blockquote className="mt-5 text-xl font-bold leading-relaxed text-ink-800 md:text-2xl">
        “{item.text[lang]}”
      </blockquote>
      <figcaption className="mt-7 flex flex-wrap items-center gap-4 border-t border-red-100 pt-6">
        <span
          className="grid h-12 w-12 place-items-center rounded-full bg-green-700 text-base font-bold text-white"
          aria-hidden="true"
        >
          {initial}
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-base font-bold text-ink-900">{item.name[lang]}</span>
          <span className="text-xs text-ink-400">
            {item.role[lang]}
            {item.date ? ` — ${item.date[lang]}` : ""}
          </span>
        </span>
        <span className="ms-auto inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-bold text-green-800">
          <span className="h-2 w-2 rounded-full bg-green-600" aria-hidden="true" />
          Facebook
        </span>
      </figcaption>
    </>
  );

  return (
    <figure className="relative mx-auto max-w-3xl overflow-hidden rounded-[28px] border border-red-100 bg-white p-8 shadow-lift md:p-12">
      <span
        className="absolute inset-x-0 top-0 h-1.5 flag-rule"
        aria-hidden="true"
      />
      {item.profile ? (
        <a
          href={item.profile}
          target="_blank"
          rel="noreferrer noopener"
          className="block rounded-3xl transition-opacity hover:opacity-90"
          aria-label={ctaLabel}
        >
          {Body}
        </a>
      ) : (
        Body
      )}
    </figure>
  );
}
