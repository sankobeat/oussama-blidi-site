import { useLanguage } from "../i18n/LanguageContext";
import Reveal from "../components/Reveal";
import { FollowCta } from "../components/Sections";
import {
  Container,
  Eyebrow,
  Ornament,
  PageHeader,
  ProfileCard,
  cx,
} from "../components/ui";

function Timeline({ items }) {
  const { lang } = useLanguage();
  const isFr = lang === "fr";

  return (
    <ol className="m-0 list-none space-y-0 p-0">
      {items.map((item, index) => (
        <li key={item.title} className="flex gap-4 sm:gap-6">
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="mt-2 grid size-5 shrink-0 place-items-center rounded-full border border-gold-400/60 bg-paper-50">
              <span className="size-2 rotate-45 bg-clay-500" />
            </span>
            {index < items.length - 1 && <span className="w-px flex-1 bg-pine-900/[0.12]" />}
          </div>

          <div className="group mb-6 flex-1 rounded-[1.55rem] border border-pine-900/[0.08] bg-paper-50 p-6 shadow-[0_24px_55px_-46px_rgba(6,26,22,0.5)] transition duration-500 ease-out hover:-translate-y-0.5 hover:border-gold-400/40 hover:shadow-card sm:p-7">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold leading-5 text-clay-600">
              <span aria-hidden="true" className="h-px w-5 bg-clay-500/55" />
              {item.year}
            </p>
            <h3
              className={cx(
                "mt-3 text-[1.38rem] font-bold text-pine-950",
                isFr ? "leading-[1.16]" : "leading-[1.6]"
              )}
            >
              {item.title}
            </h3>
            <p className="mt-1.5 text-[13px] font-medium leading-7 text-pine-700">{item.place}</p>
            <p className="mt-3 text-[14px] leading-8 text-ink-500">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function PathColumn({ block }) {
  const { lang } = useLanguage();
  const isFr = lang === "fr";

  return (
    <div>
      <div className="flex items-start gap-4 sm:gap-5">
        <span
          aria-hidden="true"
          className="font-french text-[3.6rem] font-medium leading-[0.9] text-gold-400/65 sm:text-[4.2rem]"
        >
          {block.number}
        </span>
        <div className="pt-1">
          <Eyebrow>{block.eyebrow}</Eyebrow>
          <h2
            className={cx(
              "mt-2.5 text-[1.9rem] font-bold text-pine-950 sm:text-[2.25rem]",
              isFr ? "leading-[1.08]" : "leading-[1.5]"
            )}
          >
            {block.title}
          </h2>
        </div>
      </div>

      <p className="mt-5 max-w-lg text-[15px] leading-8 text-ink-500">{block.lead}</p>

      <div className="mt-9">
        <Timeline items={block.items} />
      </div>
    </div>
  );
}

export default function About() {
  const { t, lang } = useLanguage();
  const isFr = lang === "fr";

  return (
    <>
      <PageHeader
        eyebrow={t.about.header.eyebrow}
        title={t.about.header.title}
        lead={t.about.header.lead}
      />

      <section className="relative overflow-hidden bg-paper-50 py-24 sm:py-28 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-10 size-[26rem] rounded-full bg-gold-300/15 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 bottom-0 hidden h-64 w-64 rounded-full border border-pine-900/[0.055] lg:block"
        />

        <Container className="relative">
          <div className="grid items-start gap-14 lg:grid-cols-[1.06fr_.78fr] lg:gap-20">
            <Reveal>
              <Eyebrow>{t.about.story.eyebrow}</Eyebrow>
              <h2
                className={cx(
                  "mt-4 text-balance text-[2.1rem] font-bold text-pine-950 sm:text-[2.75rem] lg:text-[3.25rem]",
                  isFr ? "leading-[1.04]" : "leading-[1.5]"
                )}
              >
                {t.about.story.title}
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-8 text-ink-500 sm:text-base sm:leading-9">
                <p>{t.about.story.p1}</p>
                <p>{t.about.story.p2}</p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-pine-900/[0.08] pt-6">
                <Ornament className="h-9 w-9 text-gold-400/75" />
                <div>
                  <p
                    className={cx(
                      "text-pine-950",
                      isFr
                        ? "font-french text-[1.65rem] font-semibold leading-none"
                        : "font-display text-[1.3rem] font-bold leading-[1.6]"
                    )}
                  >
                    {t.meta.siteName}
                  </p>
                  <p className="mt-1.5 text-xs leading-6 text-ink-400">{t.meta.role}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <ProfileCard />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-y border-pine-900/[0.07] bg-paper-100 py-24 sm:py-28 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-blueprint-light opacity-35 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]"
        />
        <Container className="relative">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-14 xl:gap-20">
            <Reveal>
              <PathColumn block={t.about.education} />
            </Reveal>
            <Reveal delay={120}>
              <PathColumn block={t.about.experience} />
            </Reveal>
          </div>
        </Container>
      </section>

      <FollowCta />
    </>
  );
}
