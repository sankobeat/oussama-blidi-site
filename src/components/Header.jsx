import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { IconMenu, IconClose, IconGlobe } from "./Icons";

const navItems = [
  { to: "/", key: "home" },
  { to: "/parcours", key: "about" },
  { to: "/programme", key: "programme" },
  { to: "/posts", key: "posts" },
  { to: "/contact", key: "contact" },
];

export default function Header() {
  const { t, otherLangLabel, toggleLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkClass = ({ isActive }) =>
    "relative rounded-xl px-3 py-2 text-sm font-semibold transition-colors duration-200 " +
    (isActive ? "text-green-800" : "text-ink-600 hover:text-green-800");

  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-white/90 backdrop-blur-md">
      <div className="flag-rule h-[3px] w-full" aria-hidden="true" />

      <div className="container-page flex h-[68px] items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-3" aria-label={t.meta.siteName}>
          <span
            className="grid h-10 w-10 place-items-center rounded-2xl bg-green-700 font-heading text-lg font-bold text-white shadow-card transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          >
            أ
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading text-[1.02rem] font-bold text-ink-900">
              {t.meta.siteName}
            </span>
            <span className="mt-1 hidden text-[0.7rem] font-semibold text-ink-400 sm:block">
              {t.meta.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t.nav.menu}>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === "/"}>
              {t.nav[item.key]}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-3 py-2 text-sm font-bold text-ink-700 transition-colors duration-200 hover:border-green-300 hover:bg-green-50 hover:text-green-800"
            aria-label={otherLangLabel}
            title={otherLangLabel}
          >
            <IconGlobe className="h-4 w-4" />
            <span className="hidden sm:inline">{otherLangLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-200 text-ink-700 transition-colors hover:border-green-300 hover:bg-green-50 lg:hidden"
            aria-label={open ? t.nav.close : t.nav.menu}
            aria-expanded={open}
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="container-page flex flex-col gap-1 border-t border-ink-100 py-4 lg:hidden"
          aria-label={t.nav.menu}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                "rounded-xl px-4 py-3 text-base font-semibold transition-colors " +
                (isActive ? "bg-green-50 text-green-800" : "text-ink-700 hover:bg-ink-50")
              }
            >
              {t.nav[item.key]}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}