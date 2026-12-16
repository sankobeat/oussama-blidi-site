import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { SectionTitle } from "../components/ui";
import { IconCheck, IconArrowLeft, IconArrowRight, IconSpark } from "../components/Icons";

export default function Programme() {
  const { t, isRTL } = useLanguage();
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  return (
    <>
      {/* Page header */}
      <section className="bg-green-800">
        <div className="container-page py-14 md:py-16">
          <p className="eyebrow text-green-200">{t.nav.programme}</p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">{t.programme.title}</h1>
          <p className="mt-3 max-w-2xl text-base text-green-50/80">{t.programme.lead}</p>
        </div>
      </section>

      {/* Intro + disclaimer */}
      <section className="section pb-0">
        <div className="container-page">
          <p className="max-w-3xl text-base text-ink-600">{t.programme.intro}</p>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50/60 p-4">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red-100 text-red-600">
              <IconSpark className="h-3.5 w-3.5" />
            </span>
            <p className="text-sm text-red-900/80">{t.programme.disclaimer}</p>
          </div>
        </div>
      </section>

      {/* Axes */}
      <section className="section">
        <div className="container-page">
          <SectionTitle eyebrow={t.programme.axesTitle} title={t.programme.axesTitle} />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {t.programme.axes.map((axis, i) => (
              <article key={i} className="card flex flex-col">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-green-700 font-heading text-base font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-ink-900">{axis.title}</h3>
                    <p className="mt-2 text-sm text-ink-500">{axis.goal}</p>
                  </div>
                </div>

                <ul className="m-0 mt-5 list-none space-y-3 border-t border-ink-100 p-0 pt-5">
                  {axis.actions.map((action, j) => (
                    <li key={j} className="flex gap-3 text-sm text-ink-600">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-green-50 text-green-700">
                        <IconCheck className="h-3.5 w-3.5" />
                      </span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Beliefs */}
      <section className="section bg-green-800">
        <div className="container-page">
          <SectionTitle center dark eyebrow={t.programme.beliefsTitle} title={t.programme.beliefsTitle} />

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {t.programme.beliefs.map((b, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-3xl border border-white/15 bg-green-900/40 p-5"
              >
                <span className="font-heading text-3xl font-bold leading-none text-green-400/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm font-semibold text-green-50">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Affiliations */}
      <section className="section">
        <div className="container-page">
          <SectionTitle eyebrow={t.programme.affiliationsTitle} title={t.programme.affiliationsTitle} />

          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {t.programme.affiliations.map((a, i) => (
              <div key={i} className="card">
                <dt className="text-xs font-bold uppercase tracking-wide text-green-700">{a.label}</dt>
                <dd className="mt-2 text-sm text-ink-600">{a.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-ink-100 bg-green-900">
        <div className="container-page flex flex-col items-center gap-6 py-14 text-center">
          <h2 className="max-w-2xl text-2xl font-bold text-white md:text-3xl">{t.home.ctaTitle}</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-accent">
              {t.common.contactMe}
              <Arrow className="h-4 w-4" />
            </Link>
            <Link
              to="/posts"
              className="btn border border-white/25 bg-transparent text-white hover:bg-white/10"
            >
              {t.common.allPosts}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}