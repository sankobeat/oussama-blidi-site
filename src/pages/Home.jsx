import { useLanguage } from "../i18n/LanguageContext";
import { posts } from "../data/content";
import Reveal from "../components/Reveal";
import {
  ButtonLink,
  Container,
  Eyebrow,
  Ornament,
  ProfileCard,
  SectionHeading,
  cx,
} from "../components/ui";
import {
  EchoesSection,
  FeaturedPostCard,
  FollowCta,
} from "../components/Sections";
import { IconArrowLeft, IconArrowRight } from "../components/Icons";

/* ---------------------------------- Hero ---------------------------------- */

function Hero() {
  const { t, lang, isRTL } = useLanguage();
  const isFr = lang === "fr";
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  return (
    <section className="relative isolate overflow-hidden bg-pine-950 text-paper-50">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_5%,rgba(191,153,91,0.24),transparent_46%)]" />
        <div className="absolute -bottom-52 -left-24 size-[34rem] rounded-full bg-pine-600/25 blur-[130px]" />
        <div className="absolute right-1/3 top-1/2 size-64 rounded-full bg-clay-500/[0.08] blur-[100px]" />
        <div className="absolute inset-0 bg-blueprint-dark opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="absolute -bottom-40 -right-16 h-[32rem] w-[32rem] rounded-full border border-gold-300/[0.09]" />
        <div className="absolute -bottom-24 -right-6 h-[28rem] w-[28rem] rounded-full border border-gold-300/[0.07]" />
        <Ornament className="absolute left-1/2 top-16 hidden h-24 w-24 text-gold-200/10 xl:block" />
      </div>

      <Container className="relative grid items-center gap-16 pb-28 pt-12 sm:pb-32 sm:pt-16 lg:min-h-[calc(100svh-81px)] lg:grid-cols-[1.12fr_.8fr] lg:gap-10 lg:pb-32 lg:pt-16 xl:gap-20">
        <div className="relative z-10">
          <div className="animate-rise motion-reduce:animate-none">
            <Eyebrow light>{t.home.heroBadge}</Eyebrow>
          </div>

          <h1
            className={cx(
              "mt-5 animate-rise text-balance font-bold text-paper-50 [animation-delay:90ms] motion-reduce:animate-none",
              isFr
                ? "font-french text-[4.5rem] font-semibold leading-[0.98] sm:text-[6rem] lg:text-[6.8rem] xl:text-[7.6rem]"
                : "font-display text-[5rem] leading-[1.12] sm:text-[6.6rem] lg:text-[7.1rem] xl:text-[8.1rem]"
            )}
          >
            {t.meta.siteName}
          </h1>

          <p
            className={cx(
              "mt-4 max-w-xl animate-rise text-paper-50 [animation-delay:170ms] motion-reduce:animate-none",
              isFr
                ? "font-french text-[2.1rem] font-medium italic leading-[1.22] sm:text-[2.55rem]"
                : "font-display text-[1.7rem] font-medium leading-[1.7] sm:text-[2rem]"
            )}
          >
            {t.home.heroLine1}
            <br />
            <span className="text-gilded">{t.home.heroLine2}</span>
          </p>

          <div className="mt-6 flex animate-rise items-start gap-3 text-sm leading-7 text-gold-200/90 [animation-delay:220ms] motion-reduce:animate-none">
            <Ornament className="mt-1 h-4 w-4 shrink-0" />
            <span>{t.meta.role}</span>
          </div>

          <p className="mt-6 max-w-xl animate-rise text-[15px] leading-8 text-paper-100/70 [animation-delay:290ms] motion-reduce:animate-none sm:text-base sm:leading-9">
            {t.home.heroLead}
          </p>

          <div className="mt-9 flex animate-rise flex-wrap items-center gap-3 [animation-delay:370ms] motion-reduce:animate-none">
            <ButtonLink to={`/posts/${posts[0].slug}`} variant="light" size="lg">
              {t.home.ctaPrimary}
              <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink to="/parcours" variant="outlineLight" size="lg">
              {t.home.ctaSecondary}
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[330px] animate-rise [animation-delay:240ms] motion-reduce:animate-none sm:max-w-[380px] lg:max-w-[420px]">
          <Ornament className="pointer-events-none absolute -end-8 -top-10 h-28 w-28 animate-soft-spin text-gold-300/25 motion-reduce:animate-none sm:-end-12 sm:h-36 sm:w-36" />
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2.85rem] border border-gold-300/20 sm:-inset-4"
          />
          <div
            aria-hidden="true"
            className="absolute -start-6 -top-5 size-2.5 rounded-full bg-clay-400 shadow-[0_0_18px_rgba(213,118,102,0.7)] sm:-start-8"
          />
          <div
            aria-hidden="true"
            className="absolute -end-6 -top-7 size-2 rounded-full bg-gold-200/80 shadow-[0_0_18px_rgba(234,215,173,0.65)]"
          />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-gold-200/25 bg-pine-800 shadow-[0_48px_110px_-36px_rgba(0,0,0,0.86)]">
            <img
              src="/portrait.jpg"
              alt={t.home.portraitAlt}
              width="960"
              height="959"
              fetchpriority="high"
              className="h-full w-full object-cover object-center brightness-[0.96] contrast-[1.02]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-pine-950/80 via-transparent to-pine-950/[0.06]"
            />
            <span className="absolute end-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-pine-950/55 px-3.5 py-1.5 text-[11px] font-medium text-paper-100/90 backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-gold-300" />
              {t.home.portraitTag}
            </span>
          </div>

          <div className="absolute -bottom-9 -left-2 z-10 flex max-w-[88%] items-center gap-3.5 rounded-2xl border border-paper-50/10 bg-pine-900/95 p-4 pe-5 shadow-[0_25px_55px_-20px_rgba(0,0,0,0.82)] backdrop-blur-xl sm:-left-8">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-gold-300/15 bg-gold-300/[0.08] text-gold-200">
              <Ornament className="h-6 w-6" />
            </span>
            <span className="min-w-0">
              <span className="block text-[11px] font-medium leading-5 text-gold-200">
                {t.meta.tagline}
              </span>
              <span
                className={cx(
                  "mt-0.5 block truncate text-paper-50",
                  isFr
                    ? "font-french text-[1.18rem] font-medium leading-[1.2]"
                    : "font-display text-[1.05rem] font-medium leading-[1.6]"
                )}
              >
                {t.home.portraitBadge}
              </span>
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* --------------------------------- Facts ---------------------------------- */

function Facts() {
  const { t, lang } = useLanguage();
  const isFr = lang === "fr";

  return (
    <section aria-label={t.home.intro.sheetTitle} className="border-b border-pine-900/[0.08] bg-paper-100">
      <Container>
        <div className="grid sm:grid-cols-3">
          {t.home.facts.map((fact, index) => {
            const numeric = /^[0-9]+$/.test(fact.value);
            return (
              <Reveal
                key={fact.label}
                delay={index * 90}
                className={cx(
                  "flex flex-col items-center gap-2 px-4 py-8 text-center sm:py-10",
                  index > 0 &&
                    "border-t border-pine-900/[0.08] sm:border-t-0 sm:border-s sm:border-pine-900/[0.08]"
                )}
              >
                <span
                  className={cx(
                    "text-pine-950",
                    numeric
                      ? "font-french text-[3.1rem] font-semibold leading-none"
                      : isFr
                        ? "font-french text-[2.85rem] font-semibold leading-none"
                        : "font-display text-[2.35rem] font-bold leading-[1.35]"
                  )}
                >
                  {fact.value}
                </span>
                <span className="text-[13px] leading-6 text-ink-500">{fact.label}</span>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* --------------------------------- Intro ---------------------------------- */

function Intro() {
  const { t, lang, isRTL } = useLanguage();
  const isFr = lang === "fr";
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  return (
    <section className="relative overflow-hidden bg-paper-50 py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 size-80 rounded-full bg-gold-300/15 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-4rem] top-20 hidden h-56 w-56 rounded-full border border-pine-900/[0.055] lg:block"
      />
      <Container className="relative">
        <div className="grid items-start gap-14 lg:grid-cols-[1.04fr_.82fr] lg:gap-20">
          <Reveal>
            <Eyebrow>{t.home.intro.eyebrow}</Eyebrow>
            <h2
              className={cx(
                "mt-4 text-balance text-[2.1rem] font-bold text-pine-950 sm:text-[2.75rem] lg:text-[3.3rem]",
                isFr ? "leading-[1.05]" : "leading-[1.5]"
              )}
            >
              {t.home.intro.title}
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-8 text-ink-500 sm:text-base sm:leading-9">
              <p>{t.home.intro.p1}</p>
              <p>{t.home.intro.p2}</p>
            </div>

            <div className="mt-8">
              <ButtonLink to="/parcours" variant="primary" size="md">
                {t.home.intro.cta}
                <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <ProfileCard />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------- Writing --------------------------------- */

function Writing() {
  const { t, lang, isRTL } = useLanguage();
  const isFr = lang === "fr";
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  return (
    <section className="relative isolate overflow-hidden bg-pine-950 py-24 text-paper-50 sm:py-28 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_5%,rgba(191,153,91,0.16),transparent_45%)]" />
        <div className="absolute inset-0 bg-blueprint-dark opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <Ornament className="absolute -bottom-20 -left-16 h-80 w-80 text-paper-50/[0.035]" />
      </div>

      <Container className="relative">
        <Reveal>
          <SectionHeading
            light
            eyebrow={t.home.writing.eyebrow}
            title={t.home.writing.title}
            lead={t.home.writing.lead}
            action={
              <ButtonLink to="/posts" variant="outlineLight" size="md">
                {t.home.writing.cta}
                <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </ButtonLink>
            }
          />
        </Reveal>

        {posts.length > 0 && (
          <Reveal delay={120} className="mt-12">
            <FeaturedPostCard post={posts[0]} />
          </Reveal>
        )}
      </Container>
    </section>
  );
}

/* --------------------------------- Page ----------------------------------- */

export default function Home() {
  return (
    <>
      <Hero />
      <Facts />
      <Intro />
      <Writing />
      <EchoesSection />
      <FollowCta />
    </>
  );
}
