import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { cx } from "./ui";

export default function Brand({ light = false, className = "" }) {
  const { t, lang } = useLanguage();
  const isFr = lang === "fr";

  return (
    <Link
      to="/"
      className={cx("group inline-flex shrink-0 items-center gap-2.5 sm:gap-3", className)}
    >
      <span
        aria-hidden="true"
        className={cx(
          "relative grid size-10 shrink-0 place-items-center rounded-full border font-display text-[1.35rem] font-bold transition duration-500 ease-out group-hover:-rotate-6 sm:size-12 sm:text-[1.6rem]",
          light
            ? "border-gold-300/50 bg-paper-50 text-pine-950"
            : "border-gold-300/55 bg-pine-950 text-paper-50"
        )}
      >
        <span className="absolute inset-[3px] rounded-full border border-current opacity-20" />
        <span className="relative -mt-0.5">أ</span>
      </span>

      <span className="flex min-w-0 flex-col">
        <span
          className={cx(
            "block whitespace-nowrap font-bold leading-none",
            isFr
              ? "font-french text-[1.5rem] font-semibold sm:text-[1.7rem]"
              : "font-display text-[1.4rem] sm:text-[1.58rem]",
            light ? "text-paper-50" : "text-pine-950"
          )}
        >
          {t.meta.siteName}
        </span>
        <span
          className={cx(
            "mt-1.5 block whitespace-nowrap leading-none",
            isFr
              ? "text-[10px] font-medium text-ink-400 sm:text-[11px]"
              : "font-french text-[0.85rem] font-medium italic tracking-[0.04em] sm:text-[0.95rem]",
            light
              ? isFr
                ? "text-paper-200/55"
                : "text-paper-200/60"
              : isFr
                ? "text-ink-400"
                : "text-ink-400"
          )}
        >
          {isFr ? t.meta.tagline : "Oussama Blidi"}
        </span>
      </span>
    </Link>
  );
}
