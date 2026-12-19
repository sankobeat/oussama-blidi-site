import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { site } from "../data/content";
import Brand from "./Brand";
import { Container, cx } from "./ui";
import { IconClose, IconFacebook, IconMenu, IconArrowUpRight } from "./Icons";

const NAV_ITEMS = [
  { to: "/", key: "home" },
  { to: "/posts", key: "posts" },
  { to: "/parcours", key: "about" },
  { to: "/contact", key: "contact" },
];

const desktopLink = ({ isActive }) =>
  cx(
    "relative py-2 text-[15px] font-medium transition-colors duration-300",
    "after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-center after:scale-x-0 after:bg-clay-500 after:transition-transform after:duration-300 after:content-[''] hover:after:scale-x-100",
    isActive ? "text-pine-950 after:scale-x-100" : "text-ink-500 hover:text-pine-900"
  );

export default function Header() {
  const { t, lang, changeLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={cx(
          "sticky top-0 z-50 border-b bg-paper-50/90 backdrop-blur-xl transition-all duration-500",
          scrolled || open
            ? "border-pine-900/10 shadow-[0_18px_45px_-36px_rgba(6,26,22,0.55)]"
            : "border-pine-900/[0.055]"
        )}
      >
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-l from-clay-500 via-gold-300 to-pine-700"
        />

        <Container className="flex h-[72px] items-center justify-between gap-3 sm:h-[78px]">
          <Brand className="relative z-[60]" />

          <nav aria-label={t.nav.primary} className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === "/"} className={desktopLink}>
                {t.nav[item.key]}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label={t.nav.switchLabel}
              dir="ltr"
              className="inline-flex items-center rounded-full border border-pine-900/10 bg-paper-100/80 p-1"
            >
              {[
                { code: "ar", short: "ع", full: "العربية" },
                { code: "fr", short: "FR", full: "FR" },
              ].map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => changeLang(item.code)}
                    className={cx(
                      "rounded-full px-2.5 py-1.5 text-[11px] font-semibold leading-4 transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/70 sm:px-3",
                      active
                        ? "bg-pine-900 text-paper-50 shadow-sm"
                        : "text-ink-400 hover:text-pine-900"
                    )}
                  >
                    <span className="sm:hidden">{item.short}</span>
                    <span className="hidden sm:inline">{item.full}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? t.nav.close : t.nav.open}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative z-[60] inline-flex size-10 items-center justify-center rounded-full border border-pine-900/12 bg-paper-50 text-pine-900 transition duration-300 hover:border-clay-500/35 hover:text-clay-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/70 lg:hidden"
            >
              {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>
        </Container>
      </header>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={cx(
          "fixed inset-0 z-40 bg-paper-50/[0.985] backdrop-blur-xl transition-all duration-500 lg:hidden",
          open ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-paper-dots opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_82%)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-8 font-display text-[19rem] font-bold leading-none text-pine-900/[0.04]"
        >
          أ
        </span>

        <Container className="relative flex h-full flex-col overflow-y-auto pb-8 pt-28">
          <nav aria-label={t.nav.primary} className="flex flex-1 flex-col justify-center">
            {NAV_ITEMS.map((item, index) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cx(
                    "group flex items-center gap-4 border-b border-pine-900/[0.08] py-4 transition-colors duration-300",
                    isActive ? "text-clay-600" : "text-pine-950 hover:text-clay-600"
                  )
                }
              >
                <span
                  className={cx(
                    "font-french text-lg font-semibold",
                    "text-gold-500 group-hover:text-clay-600"
                  )}
                >
                  0{index + 1}
                </span>
                <span
                  className={cx(
                    "text-[1.75rem] font-bold sm:text-[2rem]",
                    lang === "fr"
                      ? "font-french font-semibold leading-[1.2]"
                      : "font-display leading-[1.65]"
                  )}
                >
                  {t.nav[item.key]}
                </span>
                <IconArrowUpRight className="ms-auto h-5 w-5 -translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
              </NavLink>
            ))}
          </nav>

          <div className="mt-8 rounded-[1.75rem] border border-pine-900/10 bg-paper-100/85 p-5">
            <a
              href={site.facebook}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex items-center gap-3.5"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-pine-900 text-paper-50 transition duration-300 group-hover:bg-clay-500">
                <IconFacebook className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-medium text-clay-600">
                  {t.home.follow.eyebrow}
                </span>
                <span className="mt-0.5 block font-medium leading-6 text-pine-950">
                  {t.common.followFacebook}
                </span>
              </span>
              <IconArrowUpRight className="h-4 w-4 text-ink-400 transition duration-300 group-hover:text-clay-600" />
            </a>
          </div>
        </Container>
      </div>
    </>
  );
}
