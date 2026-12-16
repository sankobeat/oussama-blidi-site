/**
 * Portrait placeholder.
 * Drop a real photo at `public/portrait.jpg` and it renders automatically;
 * otherwise a styled placeholder is shown.
 */
export default function Portrait({ alt, placeholder }) {
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div className="absolute -inset-3 rounded-[32px] border border-green-200/70" aria-hidden="true" />
      <div className="absolute -bottom-5 -left-5 h-28 w-28 rounded-[28px] bg-red-500/10 blur-2xl" aria-hidden="true" />
      <div className="absolute -top-6 -right-4 h-32 w-32 rounded-full bg-green-500/15 blur-2xl" aria-hidden="true" />

      <div className="relative overflow-hidden rounded-[28px] border border-ink-100 bg-gradient-to-br from-green-50 via-white to-red-50 shadow-lift">
        <div className="aspect-[4/5] w-full">
          <img
            src="/portrait.jpg"
            alt={alt}
            className="h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              const fb = e.currentTarget.nextElementSibling;
              if (fb) fb.style.display = "flex";
            }}
          />
          <div className="hidden h-full w-full flex-col items-center justify-center gap-4 px-6 text-center">
            <svg viewBox="0 0 24 24" className="h-16 w-16 text-green-300" fill="none" stroke="currentColor" strokeWidth="1.4">
              <circle cx="12" cy="8.5" r="3.6" />
              <path d="M4.5 20c0-4 3.4-6.4 7.5-6.4s7.5 2.4 7.5 6.4" strokeLinecap="round" />
            </svg>
            <p className="text-sm font-bold text-ink-500">{placeholder}</p>
            <p className="text-xs text-ink-400">public/portrait.jpg</p>
          </div>
        </div>
        <div className="flag-rule absolute inset-x-0 bottom-0 h-1.5" aria-hidden="true" />
      </div>

      <span className="absolute -bottom-4 end-6 rounded-2xl border border-ink-100 bg-white px-4 py-2 text-xs font-bold text-green-800 shadow-card">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-green-600" aria-hidden="true" />
          APW — Ksar El Boukhari
        </span>
      </span>
    </div>
  );
}