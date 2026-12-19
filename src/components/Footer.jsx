import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { site } from "../data/content";
import Brand from "./Brand";
import { Container, Ornament, cx } from "./ui";
import { IconArrowUpRight, IconFacebook } from "./Icons";

const QUICK_LINKS = [
  { to: "/", key: "home" },
  { to: "/posts", key: "posts" },
  { to: "/parcours", key: "about" },
  { to: "/contact", key: "contact" },
];

export default function Footer() {
  const { t, lang } = useLanguage();
  const year = new Date().getFullYear();
  const isFr = lang === "fr";

  return (
    <footer className="relative isolate overflow-hidden bg-pine-950 text-paper-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 size-[34rem] rounded-full bg-pine-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 -left-24 size-[32rem] rounded-full bg-gold-500/[0.09] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-25 [mask-image:linear-gradient(to_top,black,transparent_75%)]"
      />

      <Container className="relative py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.25fr_.55fr_1fr] lg:gap-16">
          <div>
            <Brand light />
            <p className="mt-6 max-w-sm text-[15px] leading-8 text-paper-100/70">{t.footer.tagline}</p>
            <p className="mt-3 max-w-sm text-xs leading-7 text-paper-200/60">{t.footer.about}</p>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-200">
              {t.footer.linksTitle}
            </h3>
            <ul className="m-0 mt-5 list-none space-y-3.5 p-0">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-paper-100/65 transition-colors duration-300 hover:text-gold-100"
                  >
                    {t.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-200">
              {t.footer.followTitle}
            </h3>
            <a
              href={site.facebook}
              target="_blank"
              rel="noreferrer noopener"
              className="group mt-5 inline-flex items-center gap-3.5 rounded-2xl border border-paper-50/10 bg-paper-50/[0.035] p-3.5 pe-5 transition duration-300 hover:border-gold-300/35 hover:bg-paper-50/[0.06]"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-paper-50/[0.07] text-gold-200 transition duration-300 group-hover:bg-paper-50 group-hover:text-pine-950">
                <IconFacebook className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-medium text-paper-200/60">
                  {t.footer.followTitle}
                </span>
                <span className="mt-0.5 block text-sm font-medium leading-6 text-paper-50">
                  {t.meta.siteName} · {t.footer.followLink}
                </span>
              </span>
              <IconArrowUpRight className="ms-2 h-4 w-4 text-paper-200/60 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-200" />
            </a>
            <p className="mt-5 max-w-xs text-xs leading-7 text-paper-200/60">{t.footer.note}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-paper-50/[0.08] pt-6 text-xs text-paper-200/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {t.meta.siteName}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-3">
            <Ornament className="h-6 w-6 text-gold-300/55" />
            <p className={cx(isFr ? "font-french text-[1rem] italic tracking-[0.04em]" : "font-display text-[0.95rem]")}>
              {t.footer.madeLine}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
