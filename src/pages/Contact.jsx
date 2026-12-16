import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { IconMail, IconPin } from "../components/Icons";

const EMPTY = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t.contact.required;
    if (!form.email.trim()) next.email = t.contact.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = t.contact.invalidEmail;
    if (!form.subject.trim()) next.subject = t.contact.required;
    if (!form.message.trim()) next.message = t.contact.required;
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSent(true);
    setForm(EMPTY);
  };

  const inputBase =
    "w-full rounded-2xl border bg-white px-4 py-3 text-sm text-ink-800 outline-none transition-colors placeholder:text-ink-300 focus:border-green-500";

  const field = (name) => (errors[name] ? "border-red-300" : "border-ink-200");

  return (
    <>
      <section className="bg-green-800">
        <div className="container-page py-14 md:py-16">
          <p className="eyebrow text-green-200">{t.nav.contact}</p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">{t.contact.title}</h1>
          <p className="mt-3 max-w-2xl text-base text-green-50/80">{t.contact.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="card">
            {sent && (
              <div className="mb-6 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-800">
                {t.contact.success}
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-bold text-ink-700">
                  {t.contact.name}
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={update("name")}
                  placeholder={t.contact.placeholders.name}
                  className={`${inputBase} ${field("name")}`}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-bold text-ink-700">
                  {t.contact.email}
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder={t.contact.placeholders.email}
                  className={`${inputBase} ${field("email")}`}
                  aria-invalid={Boolean(errors.email)}
                  dir="ltr"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className="mb-2 block text-sm font-bold text-ink-700">
                {t.contact.subject}
              </label>
              <input
                id="subject"
                type="text"
                value={form.subject}
                onChange={update("subject")}
                placeholder={t.contact.placeholders.subject}
                className={`${inputBase} ${field("subject")}`}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.subject}</p>
              )}
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="mb-2 block text-sm font-bold text-ink-700">
                {t.contact.message}
              </label>
              <textarea
                id="message"
                rows={6}
                value={form.message}
                onChange={update("message")}
                placeholder={t.contact.placeholders.message}
                className={`${inputBase} resize-y ${field("message")}`}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.message}</p>
              )}
            </div>

            <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
              {t.contact.send}
            </button>
          </form>

          {/* Info */}
          <aside className="card self-start">
            <h2 className="text-lg font-bold text-ink-900">{t.contact.infoTitle}</h2>
            <ul className="m-0 mt-5 list-none space-y-4 p-0">
              <li className="flex items-start gap-3 text-sm text-ink-600">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-green-50 text-green-700">
                  <IconMail className="h-[18px] w-[18px]" />
                </span>
                <span dir="ltr">contact@ousamablidi.dz</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-ink-600">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-green-50 text-green-700">
                  <IconPin className="h-[18px] w-[18px]" />
                </span>
                <span>Algérie</span>
              </li>
            </ul>
            <p className="mt-6 text-xs text-ink-400">{t.contact.infoNote}</p>
          </aside>
        </div>
      </section>
    </>
  );
}