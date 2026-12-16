import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { testimonials, site } from "../data/content";
import { SectionTitle, FeaturedQuote } from "../components/ui";
import { IconCheck, IconArrowLeft, IconArrowRight } from "../components/Icons";

function Timeline({ items }) {
  return (
    <ol className="relative m-0 list-none space-y-8 border-s-2 border-ink-100 p-0 ps-6">
      {items.map((item, i) => (
        <li key={i} className="relative">
          <span
            className="absolute -start-[2.05rem] top-1.5 grid h-5 w-5 place-items-center rounded-full border-2 border-white bg-green-700"
            aria-hidden="true"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
          </span>

          <div className="card">
            <p className="text-xs font-bold text-red-600">{item.year}</p>
            <h3 className="mt-1 text-lg font-bold text-ink-900">{item.title}</h3>
            <p className="mt-0.5 text-sm font-semibold text-green-700">{item.place}</p>
            <p className="mt-2 text-sm text-ink-500">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function About() {
  const { t, isRTL } = useLanguage();
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  return (
    <>
      {/* Page header */}
      <section className="bg-green-800">
        <div className="container-page py-14 md:py-16">
          <p className="eyebrow text-green-200">{t.nav.about}</p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">{t.about.title}</h1>
          <p className="mt-3 max-w-2xl text-base text-green-50/80">{t.about.lead}</p>
        </div>
      </section>

      {/* Intro */}
      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="text-2xl font-bold text-ink-900">{t.about.introTitle}</h2>
            <p className="mt-4 text-base text-ink-600">{t.about.introText}</p>
            <p className="mt-4 text-base text-ink-600">{t.about.introText2}</p>
          </div>

          <aside className="card self-start">
            <h3 className="text-lg font-bold text-ink-900">{t.about.valuesTitle}</h3>
            <ul className="m-0 mt-4 list-none space-y-3 p-0">
              {t.about.values.map((v, i) => (
                <li key={i} className="flex gap-3 text-sm text-ink-600">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-green-50 text-green-700">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Education */}
      <section className="section section-alt border-y border-ink-100">
        <div className="container-page">
          <SectionTitle eyebrow={t.about.educationTitle} title={t.about.educationTitle} />
          <div className="mt-8 max-w-3xl">
            <Timeline items={t.about.education} />
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section">
        <div className="container-page">
          <SectionTitle eyebrow={t.about.experienceTitle} title={t.about.experienceTitle} />
          <div className="mt-8 max-w-3xl">
            <Timeline items={t.about.experience} />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="stripes-red section border-t border-red-100 bg-red-50">
        <div className="container-page">
          <SectionTitle center eyebrow={t.home.trustTitle} title={t.home.trustTitle} lead={t.home.trustLead} />

          <div className="mt-10">
            <FeaturedQuote
              item={testimonials[0]}
              ctaLabel={t.home.trustCta}
              ctaHref={site.facebook}
            />
          </div>

          <p className="mt-6 text-center text-xs text-red-700/60">{t.home.trustNote}</p>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-ink-100 bg-green-900">
        <div className="container-page flex flex-col items-center gap-6 py-14 text-center">
          <h2 className="max-w-2xl text-2xl font-bold text-white md:text-3xl">
            {t.home.ctaTitle}
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/programme" className="btn-accent">
              {t.common.seeProgramme}
              <Arrow className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="btn border border-white/25 bg-transparent text-white hover:bg-white/10"
            >
              {t.common.contactMe}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}