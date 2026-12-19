import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { comments, posts, site } from "../data/content";
import Reveal from "./Reveal";
import {
  Badge,
  ButtonAnchor,
  ButtonLink,
  Container,
  Eyebrow,
  Ornament,
  SectionHeading,
  cx,
  formatDate,
} from "./ui";
import {
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
  IconCalendar,
  IconFacebook,
  IconQuote,
} from "./Icons";

/* -------------------------------------------------------------------------- */
/*                         Typographic cover for a post                        */
/* -------------------------------------------------------------------------- */

function PostArt({ post }) {
  const { t, lang } = useLanguage();
  const isFr = lang === "fr";
  const category = t.posts.categories[post.category] ?? post.category;

  return (
    <div
      aria-hidden="true"
      className="relative min-h-[260px] overflow-hidden bg-pine-900 p-7 text-paper-50 sm:p-9"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(217,187,125,0.24),transparent_52%)]" />
      <div className="absolute inset-0 bg-pine-dots opacity-35" />
      <div className="absolute -left-28 -top-24 size-72 rounded-full border border-gold-300/20" />
      <div className="absolute -left-16 -top-12 size-48 rounded-full border border-gold-300/15" />
      <div className="absolute -bottom-32 -right-24 size-80 rounded-full border border-paper-50/[0.08]" />
      <div className="absolute inset-y-0 start-0 w-[3px] bg-gradient-to-b from-gold-300/70 via-clay-400/55 to-transparent" />

      <Ornament className="absolute end-7 top-7 h-12 w-12 animate-soft-spin text-gold-200/70 motion-reduce:animate-none" />
      <span className="absolute start-7 top-8 font-french text-sm font-medium tracking-[0.18em] text-gold-200/55">
        N° 01
      </span>

      <div className="absolute inset-x-7 bottom-7">
        <span className="block h-px w-12 bg-gold-300/60" />
        <span
          className={cx(
            "mt-5 block text-paper-50",
            isFr
              ? "font-french text-[3.35rem] font-semibold italic leading-[1.03] sm:text-[4.1rem]"
              : "font-display text-[3.4rem] font-bold leading-[1.45] sm:text-[4.3rem]"
          )}
        >
          {category}
        </span>
        <span className="mt-2 block font-french text-[0.95rem] italic tracking-[0.06em] text-paper-100/55">
          Journal · {formatDate(post.date, lang)}
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                            Featured post card                              */
/* -------------------------------------------------------------------------- */

export function FeaturedPostCard({ post }) {
  const { t, lang, isRTL } = useLanguage();
  const isFr = lang === "fr";
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  if (!post) return null;

  return (
    <article className="group relative grid overflow-hidden rounded-[2rem] border border-pine-900/10 bg-paper-50 shadow-card transition duration-500 ease-out hover:-translate-y-1 hover:border-gold-400/35 hover:shadow-lift md:grid-cols-[1.12fr_.88fr]">
      <div className="relative flex flex-col p-7 sm:p-9 lg:p-11">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-400">
          <Badge tone="clay">{t.posts.categories[post.category] ?? post.category}</Badge>
          <span className="inline-flex items-center gap-1.5">
            <IconCalendar className="h-3.5 w-3.5" />
            {formatDate(post.date, lang)}
          </span>
          <span className="inline-flex items-center gap-1.5 text-pine-700">
            <IconFacebook className="h-3.5 w-3.5" />
            Facebook
          </span>
        </div>

        <h3
          className={cx(
            "mt-6 text-balance text-[1.8rem] font-bold text-pine-950 transition-colors duration-300 group-hover:text-clay-700 sm:text-[2.1rem] lg:text-[2.35rem]",
            isFr ? "leading-[1.07]" : "leading-[1.55]"
          )}
        >
          <Link
            to={`/posts/${post.slug}`}
            className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-400/60 focus-visible:ring-offset-4 focus-visible:ring-offset-paper-50"
          >
            {post.title[lang]}
          </Link>
        </h3>

        <p className="mt-5 text-[15px] leading-8 text-ink-500 sm:text-base sm:leading-9">
          {post.excerpt[lang]}
        </p>

        <div className="mt-auto pt-8">
          <Link
            to={`/posts/${post.slug}`}
            className="group/link inline-flex items-center gap-2.5 rounded-full text-sm font-medium text-clay-600 transition-colors duration-300 hover:text-clay-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-400/60 focus-visible:ring-offset-4 focus-visible:ring-offset-paper-50"
          >
            <span>{t.common.readPost}</span>
            <span className="grid size-8 place-items-center rounded-full border border-clay-500/20 bg-clay-100/60 transition duration-300 group-hover/link:bg-clay-500 group-hover/link:text-paper-50">
              <Arrow className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>

      <PostArt post={post} />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*                             Real FB comments                              */
/* -------------------------------------------------------------------------- */

const avatarTones = [
  "bg-pine-800 text-paper-50",
  "bg-clay-500 text-paper-50",
  "bg-gold-300 text-pine-950",
];

export function CommentCard({ comment, index = 0 }) {
  const { t, lang } = useLanguage();
  const initial = comment.name.trim().charAt(0).toUpperCase();

  return (
    <figure className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-pine-900/[0.08] bg-paper-50 p-6 shadow-[0_24px_55px_-42px_rgba(6,26,22,0.4)] transition duration-500 ease-out hover:-translate-y-1 hover:border-gold-400/35 hover:shadow-card sm:p-7">
      <span
        aria-hidden="true"
        className="absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/65 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="flex items-start justify-between gap-3">
        <IconQuote className="h-7 w-7 text-clay-300" />
        <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-ink-400">
          <IconFacebook className="h-3 w-3" />
          {t.common.commentSource}
        </span>
      </div>

      <blockquote className="mt-4 flex-1 text-[16px] leading-9 text-ink-800">
        “{comment.text[lang]}”
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3 border-t border-pine-900/[0.08] pt-5">
        <span
          className={cx(
            "grid size-11 shrink-0 place-items-center rounded-full font-french text-[1.15rem] font-semibold",
            avatarTones[index % avatarTones.length]
          )}
          aria-hidden="true"
        >
          {initial}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium leading-6 text-pine-950">
            {comment.name}
          </span>
          <span className="mt-0.5 block text-[11px] text-ink-400">
            {formatDate(comment.date, lang)}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function EchoesSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-paper-100 py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-paper-dots opacity-25 [mask-image:radial-gradient(ellipse_at_center,black,transparent_82%)]"
      />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow={t.home.echoes.eyebrow}
            title={t.home.echoes.title}
            lead={t.home.echoes.lead}
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {comments.slice(0, 3).map((comment, index) => (
            <Reveal key={comment.id} delay={index * 100} className="h-full">
              <CommentCard comment={comment} index={index} />
            </Reveal>
          ))}
        </div>

        <div className="mt-9 flex flex-col items-center gap-3">
          <p className="text-center text-xs leading-7 text-ink-400">{t.home.echoes.keep}</p>
          <a
            href={posts[0].source}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-2 rounded-full text-sm font-medium text-clay-600 underline decoration-clay-500/30 underline-offset-8 transition-colors duration-300 hover:text-clay-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-400/60 focus-visible:ring-offset-4"
          >
            {t.home.echoes.source}
            <IconArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Follow CTA                                 */
/* -------------------------------------------------------------------------- */

export function FollowCta({ className = "" }) {
  const { t, lang } = useLanguage();
  const isFr = lang === "fr";

  return (
    <section className={cx("bg-paper-50 py-20 sm:py-24 lg:py-28", className)}>
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.25rem] bg-pine-900 px-6 py-12 text-paper-50 shadow-card sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_88%_15%,rgba(217,187,125,0.24),transparent_46%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-pine-dots opacity-25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-40 -left-20 -z-10 size-80 rounded-full border border-paper-50/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-8 -z-10 size-56 rounded-full border border-gold-300/15"
            />
            <Ornament className="pointer-events-none absolute -right-8 -top-10 -z-10 h-44 w-44 text-paper-50/[0.055]" />

            <div className="relative max-w-2xl">
              <Eyebrow light>{t.home.follow.eyebrow}</Eyebrow>
              <h2
                className={cx(
                  "mt-4 text-balance text-[1.95rem] font-bold text-paper-50 sm:text-[2.45rem] lg:text-[2.8rem]",
                  isFr ? "leading-[1.08]" : "leading-[1.52]"
                )}
              >
                {t.home.follow.title}
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-8 text-paper-100/70">
                {t.home.follow.lead}
              </p>
            </div>

            <div className="relative mt-8 flex shrink-0 flex-wrap gap-3 lg:mt-0">
              <ButtonAnchor
                href={site.facebook}
                target="_blank"
                rel="noreferrer noopener"
                variant="light"
                size="md"
              >
                <IconFacebook className="h-4 w-4" />
                {t.home.follow.button}
                <IconArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </ButtonAnchor>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
