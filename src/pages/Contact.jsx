import { useLanguage } from "../i18n/LanguageContext";
import { site } from "../data/content";
import Reveal from "../components/Reveal";
import {
  ButtonAnchor,
  Container,
  Eyebrow,
  Ornament,
  PageHeader,
  cx,
} from "../components/ui";
import {
  IconArrowUpRight,
  IconFacebook,
  IconPin,
} from "../components/Icons";

export default function Contact() {
  const { t, lang } = useLanguage();
  const isFr = lang === "fr";

  return (
    <>
      <PageHeader
        eyebrow={t.contact.header.eyebrow}
        title={t.contact.header.title}
        lead={t.contact.header.lead}
      />

      <section className="relative overflow-hidden bg-paper-50 py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 top-20 size-[28rem] rounded-full bg-gold-300/15 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-20 size-[26rem] rounded-full bg-pine-100/70 blur-[100px]"
        />

        <Container className="relative">
          <div className="grid items-stretch gap-6 lg:grid-cols-[1.16fr_.84fr]">
            <Reveal className="h-full">
              <div className="relative isolate flex h-full flex-col overflow-hidden rounded-[2.25rem] bg-pine-950 p-7 text-paper-50 shadow-card sm:p-10 lg:p-12">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_86%_12%,rgba(191,153,91,0.25),transparent_48%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-blueprint-dark opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-36 -left-20 -z-10 size-80 rounded-full border border-gold-300/15"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -left-8 -z-10 size-56 rounded-full border border-paper-50/10"
                />
                <Ornament className="pointer-events-none absolute -right-8 -top-8 -z-10 h-48 w-48 animate-soft-spin text-gold-200/[0.13] motion-reduce:animate-none" />

                <span className="relative grid size-14 shrink-0 place-items-center rounded-full border border-gold-300/30 bg-gold-300/[0.09] text-gold-200">
                  <IconFacebook className="h-6 w-6" />
                </span>

                <div className="relative mt-8">
                  <Eyebrow light>{t.contact.card.eyebrow}</Eyebrow>
                  <h2
                    className={cx(
                      "mt-4 max-w-xl text-balance text-[2.25rem] font-bold text-paper-50 sm:text-[2.85rem] lg:text-[3.15rem]",
                      isFr ? "leading-[1.04]" : "leading-[1.5]"
                    )}
                  >
                    {t.contact.card.title}
                  </h2>
                  <p className="mt-5 max-w-xl text-[15px] leading-8 text-paper-100/70 sm:text-base sm:leading-9">
                    {t.contact.card.text}
                  </p>
                </div>

                <div className="relative mt-auto pt-9">
                  <ButtonAnchor
                    href={site.facebook}
                    target="_blank"
                    rel="noreferrer noopener"
                    variant="light"
                    size="lg"
                  >
                    <IconFacebook className="h-4 w-4" />
                    {t.contact.card.button}
                    <IconArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </ButtonAnchor>
                  <p className="mt-4 text-xs leading-7 text-paper-200/60">{t.contact.card.note}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="h-full">
              <div className="grid h-full gap-5">
                <div className="relative flex items-center gap-4 overflow-hidden rounded-[1.75rem] border border-pine-900/[0.08] bg-paper-100 p-6 sm:gap-5 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-12 size-32 rounded-full border border-gold-400/20"
                  />
                  <span className="relative grid size-12 shrink-0 place-items-center rounded-full border border-gold-400/25 bg-gold-200/30 text-pine-800">
                    <IconPin className="h-5 w-5" />
                  </span>
                  <div className="relative min-w-0">
                    <p className="text-[11px] font-medium leading-5 text-clay-600">
                      {t.contact.location.label}
                    </p>
                    <p className="mt-1.5 text-[15px] font-medium leading-8 text-pine-950">
                      {t.contact.location.value}
                    </p>
                  </div>
                </div>

                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group relative flex flex-1 items-center gap-4 overflow-hidden rounded-[1.75rem] bg-pine-900 p-6 text-paper-50 shadow-[0_28px_60px_-45px_rgba(6,26,22,0.7)] transition duration-500 ease-out hover:-translate-y-1 hover:bg-pine-800 sm:gap-5 sm:p-7"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(217,187,125,0.2),transparent_48%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-pine-dots opacity-25"
                  />
                  <span className="relative grid size-12 shrink-0 place-items-center rounded-full border border-gold-300/25 bg-gold-300/[0.09] text-gold-200">
                    <IconFacebook className="h-5 w-5" />
                  </span>
                  <span className="relative min-w-0 flex-1">
                    <span className="block text-[11px] font-medium leading-5 text-gold-200">
                      {t.contact.presence.label}
                    </span>
                    <span className="mt-1 block font-french text-[1.65rem] font-semibold leading-[1.15]">
                      {t.contact.presence.value}
                    </span>
                    <span className="mt-1 block text-xs text-paper-200/60">
                      {t.contact.presence.meta}
                    </span>
                  </span>
                  <IconArrowUpRight className="relative h-4 w-4 shrink-0 text-paper-200/60 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-200" />
                </a>

                <div className="relative flex items-center gap-4 overflow-hidden rounded-[1.75rem] border border-gold-400/25 bg-gradient-to-br from-gold-100 via-paper-100 to-paper-50 p-6 sm:gap-5 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-12 -left-8 size-36 rounded-full border border-gold-400/20"
                  />
                  <span className="relative grid size-12 shrink-0 place-items-center rounded-full border border-gold-400/30 bg-gold-200/25 text-gold-500">
                    <Ornament className="h-7 w-7" />
                  </span>
                  <div className="relative min-w-0">
                    <p className="text-[11px] font-medium leading-5 text-clay-600">
                      {t.contact.identity.label}
                    </p>
                    <p
                      className={cx(
                        "mt-1 text-pine-950",
                        isFr
                          ? "font-french text-[1.65rem] font-semibold leading-[1.15]"
                          : "font-display text-[1.3rem] font-bold leading-[1.6]"
                      )}
                    >
                      {t.contact.identity.value}
                    </p>
                    <p className="mt-1 text-xs leading-7 text-ink-500">{t.contact.identity.meta}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
