import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { site } from "../data/content";
import { iconMap } from "./Icons";

const quickLinks = [
  { to: "/", key: "home" },
  { to: "/parcours", key: "about" },
  { to: "/programme", key: "programme" },
  { to: "/posts", key: "posts" },
  { to: "/contact", key: "contact" },
];

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-green-900">
      <div className="flag-rule h-[3px] w-full" aria-hidden="true" />

      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span
              className="grid h-10 w-10 place-items-center rounded-2xl bg-white font-heading text-lg font-bold text-green-800"
              aria-hidden="true"
            >
              أ
            </span>
            <span className="font-heading text-lg font-bold text-white">
              {t.meta.siteName}
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-green-100/80">{t.footer.tagline}</p>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-green-200/60">
            {t.footer.disclaimer}
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-white">{t.footer.links}</h3>
          <ul className="m-0 list-none space-y-2 p-0">
            {quickLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-green-100/75 transition-colors hover:text-white"
                >
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-white">{t.footer.follow}</h3>
          <div className="flex gap-2">
            {site.socials.map((s) => {
              const Icon = iconMap[s.icon];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/20 text-green-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10 hover:text-white"
                >
                  {Icon ? <Icon className="h-5 w-5" /> : s.label}
                </a>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-green-200/60">{t.footer.dummyNote}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-5 text-xs text-green-200/60">
          <span>
            © {year} {t.meta.siteName}. {t.footer.rights}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-400" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-red-500" aria-hidden="true" />
          </span>
        </div>
      </div>
    </footer>
  );
}