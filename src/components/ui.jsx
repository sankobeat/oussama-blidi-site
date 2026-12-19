import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export function cx(...parts) {
  return parts.flat().filter(Boolean).join(" ");
}

/* ------------------------------ Primitives -------------------------------- */

export function Container({ className = "", children }) {
  return (
    <div className={cx("mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10", className)}>
      {children}
    </div>
  );
}

export function Ornament({ className = "h-8 w-8" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className={className}
    >
      <rect x="12" y="12" width="24" height="24" />
      <rect x="12" y="12" width="24" height="24" transform="rotate(45 24 24)" />
      <circle cx="24" cy="24" r="7.5" />
      <circle cx="24" cy="24" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Eyebrow({ children, light = false, center = false, className = "" }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-3 text-[13px] font-medium leading-6",
        light ? "text-gold-200" : "text-clay-600",
        center && "justify-center",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          "size-2 shrink-0 rotate-45 border",
          light ? "border-gold-300/80" : "border-clay-500/70"
        )}
      />
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={cx("h-px w-8", light ? "bg-gold-300/45" : "bg-clay-500/35")}
      />
    </span>
  );
}

/* -------------------------------- Buttons --------------------------------- */

const buttonBase =
  "group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full font-medium leading-6 transition duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-50 disabled:pointer-events-none disabled:opacity-50";

const buttonVariants = {
  primary:
    "bg-pine-900 text-paper-50 shadow-[0_18px_38px_-20px_rgba(11,41,34,0.75)] hover:-translate-y-0.5 hover:bg-pine-800 hover:shadow-[0_22px_44px_-20px_rgba(11,41,34,0.8)]",
  light:
    "bg-paper-50 text-pine-950 shadow-[0_18px_42px_-22px_rgba(0,0,0,0.75)] hover:-translate-y-0.5 hover:bg-gold-200",
  outline:
    "border border-pine-900/15 bg-transparent text-pine-900 hover:border-pine-900/30 hover:bg-pine-900/[0.045]",
  outlineLight:
    "border border-paper-50/20 bg-paper-50/[0.03] text-paper-50 hover:border-gold-300/55 hover:bg-paper-50/[0.07] hover:text-gold-100",
  quiet:
    "border border-transparent px-2 text-ink-500 hover:text-clay-600",
};

const buttonSizes = {
  sm: "px-5 py-2.5 text-[13px]",
  md: "px-6 py-3.5 text-sm",
  lg: "px-7 py-4 text-[15px]",
};

export function buttonStyles({ variant = "primary", size = "md", className = "" } = {}) {
  return cx(buttonBase, buttonVariants[variant], buttonSizes[size], className);
}

export function ButtonLink({ to, variant = "primary", size = "md", className = "", children, ...props }) {
  return (
    <Link to={to} className={buttonStyles({ variant, size, className })} {...props}>
      {children}
    </Link>
  );
}

export function ButtonAnchor({ href, variant = "primary", size = "md", className = "", children, ...props }) {
  return (
    <a href={href} className={buttonStyles({ variant, size, className })} {...props}>
      {children}
    </a>
  );
}

/* ------------------------------- Headings --------------------------------- */

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "start",
  light = false,
  action,
  className = "",
}) {
  const { lang } = useLanguage();
  const centered = align === "center";
  const isFr = lang === "fr";

  return (
    <div
      className={cx(
        "flex flex-col gap-7",
        centered ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between",
        className
      )}
    >
      <div className={cx("max-w-3xl", centered && "mx-auto")}>
        {eyebrow && (
          <Eyebrow light={light} center={centered}>
            {eyebrow}
          </Eyebrow>
        )}
        <h2
          className={cx(
            "mt-4 text-balance text-[2rem] font-bold sm:text-[2.45rem] lg:text-[3.05rem]",
            isFr ? "leading-[1.08]" : "leading-[1.52]",
            light ? "text-paper-50" : "text-pine-950"
          )}
        >
          {title}
        </h2>
        {lead && (
          <p
            className={cx(
              "mt-5 max-w-2xl text-[15px] leading-8 sm:text-base sm:leading-9",
              light ? "text-paper-100/70" : "text-ink-500",
              centered && "mx-auto"
            )}
          >
            {lead}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, lead, children }) {
  const { lang } = useLanguage();
  const isFr = lang === "fr";

  return (
    <section className="relative isolate overflow-hidden border-b border-pine-900/[0.08] bg-paper-100 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-blueprint-light opacity-55 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
        <div className="absolute -left-24 -top-32 size-[28rem] rounded-full bg-gold-300/20 blur-[110px]" />
        <div className="absolute -bottom-24 right-1/4 size-72 rounded-full bg-clay-300/15 blur-[95px]" />
        <span className="absolute -top-8 right-8 hidden font-display text-[17rem] font-bold leading-none text-pine-900/[0.035] sm:block">
          أ
        </span>
        <Ornament className="absolute bottom-10 left-10 hidden h-24 w-24 text-pine-900/[0.07] lg:block" />
      </div>

      <Container className="relative">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1
          className={cx(
            "mt-5 max-w-4xl text-balance text-[2.9rem] font-bold text-pine-950 sm:text-[4rem] lg:text-[5.2rem]",
            isFr ? "leading-[1.02]" : "leading-[1.42]"
          )}
        >
          {title}
        </h1>
        {lead && (
          <p className="mt-5 max-w-2xl text-[15px] leading-8 text-ink-500 sm:text-base sm:leading-9">
            {lead}
          </p>
        )}
        {children}
      </Container>
    </section>
  );
}

/* --------------------------------- Misc ----------------------------------- */

const tones = {
  clay: "border-clay-500/20 bg-clay-100/70 text-clay-700",
  pine: "border-pine-900/15 bg-pine-900/[0.055] text-pine-800",
  gold: "border-gold-400/30 bg-gold-200/30 text-gold-500",
};

export function Badge({ children, tone = "clay", className = "" }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold leading-5",
        tones[tone] ?? tones.clay,
        className
      )}
    >
      {children}
    </span>
  );
}

export function formatDate(iso, lang) {
  try {
    const date = new Date(iso);
    return new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "ar-DZ", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }).format(date);
  } catch {
    return iso;
  }
}

export function ProfileCard({ className = "" }) {
  const { t } = useLanguage();

  return (
    <div
      className={cx(
        "relative overflow-hidden rounded-[2rem] border border-pine-900/10 bg-paper-50 p-6 shadow-card sm:p-8",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full border border-gold-400/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-20 size-48 rounded-full bg-pine-100/60 blur-2xl"
      />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-clay-600">
            {t.home.intro.sheetTitle}
          </p>
          <span className="mt-2 block h-px w-10 bg-gold-400/70" aria-hidden="true" />
        </div>
        <Ornament className="h-9 w-9 text-gold-400/75" />
      </div>

      <dl className="relative mt-6 divide-y divide-pine-900/[0.08] text-sm">
        {t.profile.rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-1 gap-0.5 py-3.5 first:pt-0 last:pb-0 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4"
          >
            <dt className="leading-7 text-ink-400">{row.label}</dt>
            <dd className="font-medium leading-7 text-ink-900">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
