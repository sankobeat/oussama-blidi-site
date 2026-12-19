import { useLanguage } from "../i18n/LanguageContext";
import { posts, site } from "../data/content";
import Reveal from "../components/Reveal";
import { FeaturedPostCard } from "../components/Sections";
import {
  ButtonAnchor,
  Container,
  Ornament,
  PageHeader,
  cx,
} from "../components/ui";
import { IconArrowUpRight, IconFacebook } from "../components/Icons";

export default function Posts() {
  const { t, lang } = useLanguage();
  const isFr = lang === "fr";

  return (
    <>
      <PageHeader
        eyebrow={t.posts.header.eyebrow}
        title={t.posts.header.title}
        lead={t.posts.header.lead}
      />

      <section className="relative overflow-hidden bg-paper-50 py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-10 size-80 rounded-full bg-gold-300/15 blur-[110px]"
        />

        <Container className="relative">
          <Reveal>
            <div className="mb-8 flex flex-col gap-2 border-b border-pine-900/[0.08] pb-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="inline-flex items-center gap-2.5 text-sm text-ink-500">
                <Ornament className="h-4 w-4 text-gold-500/75" />
                {t.posts.count}
              </span>
              <span className="text-xs text-ink-400">{t.posts.sourceNote}</span>
            </div>
          </Reveal>

          {posts.length === 0 ? (
            <p className="py-20 text-center text-sm text-ink-400">{t.posts.noPosts}</p>
          ) : (
            <Reveal>
              <FeaturedPostCard post={posts[0]} />
            </Reveal>
          )}

          {isFr && (
            <p className="mt-5 text-xs leading-7 text-ink-400">{t.posts.translationNote}</p>
          )}

          <Reveal delay={120}>
            <div className="relative mt-8 flex flex-col gap-6 overflow-hidden rounded-[1.75rem] border border-pine-900/[0.08] bg-paper-100 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 size-48 rounded-full bg-gold-300/20 blur-2xl"
              />
              <div className="relative max-w-2xl">
                <h2
                  className={cx(
                    "text-[1.55rem] font-bold text-pine-950 sm:text-[1.85rem]",
                    isFr ? "leading-[1.1]" : "leading-[1.55]"
                  )}
                >
                  {t.posts.archiveTitle}
                </h2>
                <p className="mt-3 text-[15px] leading-8 text-ink-500">{t.posts.archiveLead}</p>
              </div>

              <ButtonAnchor
                href={site.facebook}
                target="_blank"
                rel="noreferrer noopener"
                variant="outline"
                size="md"
                className="relative self-start lg:self-auto"
              >
                <IconFacebook className="h-4 w-4" />
                {t.home.follow.button}
                <IconArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </ButtonAnchor>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
