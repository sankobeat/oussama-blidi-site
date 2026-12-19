import { Fragment } from "react";
import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { comments, posts, site } from "../data/content";
import Reveal from "../components/Reveal";
import { CommentCard } from "../components/Sections";
import {
  Badge,
  ButtonAnchor,
  ButtonLink,
  Container,
  Ornament,
  SectionHeading,
  cx,
  formatDate,
} from "../components/ui";
import {
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
  IconCalendar,
  IconFacebook,
} from "../components/Icons";

function PostNotFound({ backLabel, text, notFoundLabel }) {
  return (
    <section className="relative isolate overflow-hidden bg-paper-100 py-28 text-center sm:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-paper-dots opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
      <Container className="relative">
        <Ornament className="mx-auto h-14 w-14 text-gold-400/70" />
        <p className="mt-5 font-french text-6xl font-semibold leading-none text-gold-400/60">404</p>
        <h1 className="mt-5 text-[2.2rem] font-bold leading-[1.45] text-pine-950 sm:text-[2.7rem]">
          {notFoundLabel}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-8 text-ink-500">{text}</p>
        <div className="mt-8 flex justify-center">
          <ButtonLink to="/posts" variant="primary">
            {backLabel}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

export default function PostDetail() {
  const { slug } = useParams();
  const { t, lang, isRTL } = useLanguage();
  const isFr = lang === "fr";
  const Back = isRTL ? IconArrowRight : IconArrowLeft;

  const post = posts.find((item) => item.slug === slug);
  const category = post ? t.posts.categories[post.category] ?? post.category : "";

  if (!post) {
    return (
      <PostNotFound
        backLabel={t.common.backToPosts}
        text={
          isFr
            ? "Le lien est peut-être erroné, ou le contenu a été déplacé."
            : "قد يكون الرابط غير صحيح، أو أن المحتوى نُقل من مكانه."
        }
        notFoundLabel={isFr ? "Publication introuvable" : "لم نعثر على هذه الكتابة"}
      />
    );
  }

  const paragraphs = post.body[lang];

  return (
    <article>
      <header className="relative isolate overflow-hidden border-b border-pine-900/[0.08] bg-paper-100 pb-16 pt-10 sm:pt-14 lg:pb-20 lg:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-blueprint-light opacity-45 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
          <div className="absolute -right-24 -top-36 size-[28rem] rounded-full bg-gold-300/20 blur-[110px]" />
          <span className="absolute -bottom-20 -left-8 hidden font-french text-[19rem] font-semibold italic leading-none text-pine-900/[0.035] lg:block">
            N° 01
          </span>
          <Ornament className="absolute right-12 top-12 hidden h-20 w-20 text-pine-900/[0.07] lg:block" />
        </div>

        <Container className="relative">
          <Link
            to="/posts"
            className="group inline-flex items-center gap-2 rounded-full text-sm text-ink-500 transition-colors duration-300 hover:text-clay-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-400/60 focus-visible:ring-offset-4"
          >
            <Back className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            {t.common.backToPosts}
          </Link>

          <div className="mt-9 max-w-4xl">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-400">
              <Badge tone="clay">{category}</Badge>
              <span className="inline-flex items-center gap-1.5">
                <IconCalendar className="h-3.5 w-3.5" />
                {formatDate(post.date, lang)}
              </span>
              <span className="inline-flex items-center gap-1.5 text-pine-700">
                <IconFacebook className="h-3.5 w-3.5" />
                Facebook
              </span>
            </div>

            <h1
              className={cx(
                "mt-6 max-w-4xl text-balance text-[2.3rem] font-bold text-pine-950 sm:text-[3.1rem] lg:text-[3.8rem]",
                isFr ? "leading-[1.04]" : "leading-[1.5]"
              )}
            >
              {post.title[lang]}
            </h1>

            <p className="mt-6 max-w-3xl text-[16px] leading-9 text-ink-500 sm:text-[17px]">
              {post.excerpt[lang]}
            </p>
          </div>
        </Container>
      </header>

      <section className="relative overflow-hidden bg-paper-50 py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-40 size-80 rounded-full bg-gold-300/15 blur-[110px]"
        />

        <Container className="relative">
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,760px)_minmax(260px,1fr)] lg:gap-14 xl:gap-20">
            <Reveal>
              <div className="max-w-narrow">
                <p
                  className={cx(
                    "font-medium text-pine-900",
                    isFr ? "text-[1.15rem] leading-[1.9]" : "text-[1.13rem] leading-[2.05]"
                  )}
                >
                  {post.salutation[lang]}
                </p>

                <div className="mt-6">
                  {paragraphs.map((paragraph, index) => (
                    <Fragment key={index}>
                      <p className="text-[16px] leading-[2.05] text-ink-700 sm:text-[17px] sm:leading-[2.1] [&+p]:mt-6">
                        {paragraph}
                      </p>

                      {index === 0 && (
                        <blockquote className="relative my-8 overflow-hidden rounded-[1.75rem] border border-gold-400/25 bg-paper-100 px-6 py-8 shadow-[0_24px_55px_-45px_rgba(6,26,22,0.45)] sm:px-9">
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0 start-0 w-1 bg-gradient-to-b from-gold-300 to-clay-400/70"
                          />
                          <Ornament className="absolute end-5 top-5 h-8 w-8 text-gold-400/35" />
                          <p
                            className={cx(
                              "relative max-w-2xl text-pine-950",
                              isFr
                                ? "font-french text-[1.8rem] font-medium italic leading-[1.25] sm:text-[2.05rem]"
                                : "font-display text-[1.55rem] font-bold leading-[1.8] sm:text-[1.8rem]"
                            )}
                          >
                            « {post.pullQuote[lang]} »
                          </p>
                        </blockquote>
                      )}
                    </Fragment>
                  ))}
                </div>

                <div className="mt-8 border-t border-pine-900/[0.08] pt-6">
                  <p
                    className={cx(
                      "text-pine-950",
                      isFr
                        ? "font-french text-[1.4rem] font-semibold leading-[1.2]"
                        : "font-display text-[1.15rem] font-bold leading-[1.8]"
                    )}
                  >
                    {post.signature[lang]}
                  </p>
                </div>

                {isFr && (
                  <p className="mt-5 text-xs leading-7 text-ink-400">{t.posts.translationNote}</p>
                )}

                <div className="mt-8 flex flex-col gap-4 rounded-[1.5rem] border border-pine-900/[0.08] bg-paper-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-7 text-ink-500">
                    {t.posts.sourceNote} · {formatDate(post.date, lang)}
                  </p>
                  <ButtonAnchor
                    href={post.source}
                    target="_blank"
                    rel="noreferrer noopener"
                    variant="outline"
                    size="sm"
                  >
                    <IconFacebook className="h-4 w-4" />
                    {t.common.originalPost}
                    <IconArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </ButtonAnchor>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <aside className="lg:sticky lg:top-28">
                <div className="relative overflow-hidden rounded-[1.9rem] border border-pine-900/10 bg-paper-100 p-6 shadow-[0_28px_60px_-45px_rgba(6,26,22,0.5)] sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-14 -top-16 size-44 rounded-full bg-gold-300/20 blur-2xl"
                  />

                  <p className="relative text-[11px] font-semibold uppercase tracking-[0.16em] text-clay-600">
                    {t.common.source}
                  </p>
                  <span aria-hidden="true" className="mt-2 block h-px w-10 bg-gold-400/70" />

                  <div className="relative mt-6 flex items-center gap-4">
                    <img
                      src="/portrait.jpg"
                      alt={t.home.portraitAlt}
                      loading="lazy"
                      className="size-16 shrink-0 rounded-full border-2 border-paper-50 object-cover object-center shadow-md"
                    />
                    <div className="min-w-0">
                      <p
                        className={cx(
                          "text-pine-950",
                          isFr
                            ? "font-french text-[1.55rem] font-semibold leading-none"
                            : "font-display text-[1.25rem] font-bold leading-[1.6]"
                        )}
                      >
                        {t.meta.siteName}
                      </p>
                      <p className="mt-1.5 text-[11px] leading-6 text-ink-400">{t.meta.role}</p>
                    </div>
                  </div>

                  <dl className="relative mt-6 space-y-2.5 border-t border-pine-900/[0.08] pt-5 text-xs leading-6">
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-ink-400">{t.common.publishedOn}</dt>
                      <dd className="text-end font-medium text-ink-700">
                        {formatDate(post.date, lang)}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-ink-400">{t.common.source}</dt>
                      <dd className="text-end font-medium text-ink-700">Facebook</dd>
                    </div>
                  </dl>

                  <div className="relative mt-6">
                    <ButtonAnchor
                      href={site.facebook}
                      target="_blank"
                      rel="noreferrer noopener"
                      variant="primary"
                      size="sm"
                      className="w-full"
                    >
                      <IconFacebook className="h-4 w-4" />
                      {t.common.followFacebook}
                    </ButtonAnchor>
                  </div>
                </div>
              </aside>
            </Reveal>
          </div>

          <div className="mt-20 border-t border-pine-900/[0.08] pt-16">
            <Reveal>
              <SectionHeading
                eyebrow={t.home.echoes.eyebrow}
                title={t.posts.commentsTitle}
                lead={t.posts.commentsLead}
              />
            </Reveal>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {comments.map((comment, index) => (
                <Reveal key={comment.id} delay={(index % 2) * 100} className="h-full">
                  <CommentCard comment={comment} index={index} />
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </article>
  );
}
