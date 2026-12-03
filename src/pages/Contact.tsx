import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Clock, Copy, Globe, Mail, MapPin, MessageCircle, Phone, Plus, Send } from "lucide-react";
import { useTranslation } from "react-i18next";
import SEO from "../components/SEO/SEO";
import { Kicker, Reveal, pad2 } from "../components/design/motion";
import { CONTAINER, PageHero, WHATSAPP_NUMBER } from "../components/design/PageShell";

const EMAIL = "ahmeddalhalabi1@gmail.com";
const PHONE = "+905313345111";
const EASE = [0.22, 1, 0.36, 1] as const;

const inputClass =
  "w-full rounded-xl border border-[var(--pd-line-strong)] bg-black/20 px-4 py-3.5 text-[15px] text-[var(--pd-text)] placeholder:text-[var(--pd-subtle)] transition-colors focus:border-cyan-400/60 focus:bg-black/30";

/** Contact: quick actions in the hero, a message form beside the contact details, and short answers. */
const Contact = () => {
  const { t, i18n } = useTranslation();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [copied, setCopied] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t("pages.contact.whatsappMessage"))}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `${formData.message}\n\n${t("contact.form.name")}: ${formData.name}\n${t("contact.form.email")}: ${formData.email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      /* Clipboard can be unavailable; the value stays visible to select by hand. */
    }
  };

  const info = [
    { icon: Mail, title: t("contact.info.email.title"), value: t("contact.info.email.value"), href: `mailto:${EMAIL}`, copyValue: EMAIL },
    { icon: Phone, title: t("contact.info.phone.title"), value: t("contact.info.phone.value"), href: `tel:${PHONE}`, copyValue: PHONE },
    { icon: MessageCircle, title: t("pages.contact.whatsappLabel"), value: PHONE, href: whatsappUrl },
    { icon: MapPin, title: t("contact.info.address.title"), value: t("contact.info.address.value"), href: "https://www.google.com/maps/search/?api=1&query=Bursa%2C%20T%C3%BCrkiye" },
    { icon: Clock, title: t("contact.info.hours.title"), value: t("contact.info.hours.value") },
    { icon: Globe, title: t("contact.info.website.title"), value: t("contact.info.website.value"), href: "https://www.websitemy.com" },
  ];

  const fields: Array<{ name: keyof typeof formData; type: string; autoComplete?: string }> = [
    { name: "name", type: "text", autoComplete: "name" },
    { name: "email", type: "email", autoComplete: "email" },
  ];

  return (
    <div dir={i18n.dir()} className="pd relative min-h-screen overflow-x-clip pb-24">
      <SEO title={`${t("contact.title")} - WebSiteMy`} description={t("contact.subtitle")} url="/contact" />

      <PageHero kicker={t("pages.contact.kicker")} title={<span className="pd-gradient-text">{t("contact.title")}</span>} subtitle={t("contact.subtitle")}>
        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 font-bold text-white shadow-[0_12px_30px_-12px_rgba(16,185,129,0.8)] transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="h-5 w-5" />
            {t("pages.contact.whatsapp")}
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[var(--pd-line-strong)] bg-[var(--pd-raise)] px-6 font-bold text-[var(--pd-text)] transition-colors hover:bg-[var(--pd-raise-2)]"
          >
            <Mail className="h-5 w-5 text-cyan-300" />
            {t("pages.contact.email")}
          </a>
        </div>
      </PageHero>

      <div className={CONTAINER}>
        <div className="mt-16 grid grid-cols-1 gap-6 md:mt-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-8">
          {/* ---------- Form ---------- */}
          <Reveal>
            <form onSubmit={handleSubmit} className="pd-glass flex flex-col gap-5 rounded-[2rem] p-6 md:p-9">
              <div className="flex flex-col gap-1">
                <Kicker>{t("pages.contact.formKicker")}</Kicker>
                <h2 className="text-2xl font-extrabold text-[var(--pd-text)] md:text-3xl">{t("contact.form.title")}</h2>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {fields.map((field) => (
                  <label key={field.name} htmlFor={`contact-${field.name}`} className="flex flex-col gap-2 text-sm font-medium text-[var(--pd-muted)]">
                    {t(`contact.form.${field.name}`)} {t("contact.form.required")}
                    <input
                      id={`contact-${field.name}`}
                      name={field.name}
                      type={field.type}
                      autoComplete={field.autoComplete}
                      dir={field.type === "email" ? "ltr" : undefined}
                      value={formData[field.name]}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder={t(`contact.form.${field.name}Placeholder`)}
                    />
                  </label>
                ))}
              </div>
              <label htmlFor="contact-subject" className="flex flex-col gap-2 text-sm font-medium text-[var(--pd-muted)]">
                {t("contact.form.subject")} {t("contact.form.required")}
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className={inputClass}
                  placeholder={t("contact.form.subjectPlaceholder")}
                />
              </label>
              <label htmlFor="contact-message" className="flex flex-col gap-2 text-sm font-medium text-[var(--pd-muted)]">
                {t("contact.form.message")} {t("contact.form.required")}
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className={`${inputClass} resize-none`}
                  placeholder={t("contact.form.messagePlaceholder")}
                />
              </label>
              <p className="text-sm leading-relaxed text-[var(--pd-muted)]">{t("contact.form.emailDraftNotice")}</p>
              <button
                type="submit"
                className="group relative inline-flex h-14 items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 text-[17px] font-bold text-white shadow-[0_14px_36px_-12px_rgba(34,211,238,0.7)] transition-transform hover:-translate-y-0.5"
              >
                <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <Send className="relative h-5 w-5 rtl:-scale-x-100" />
                <span className="relative">{t("contact.form.openEmail")}</span>
              </button>
            </form>
          </Reveal>

          {/* ---------- Contact details ---------- */}
          <Reveal delay={0.08}>
            <div className="flex h-full flex-col rounded-[2rem] border border-[var(--pd-line)] bg-[var(--pd-raise)] p-6 md:p-9">
              <Kicker>{t("pages.contact.infoKicker")}</Kicker>
              <h2 className="mb-6 text-2xl font-extrabold text-[var(--pd-text)] md:text-3xl">{t("contact.info.title")}</h2>
              <ul className="flex flex-col">
                {info.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="flex items-center gap-4 border-t border-[var(--pd-line)] py-4 first:border-t-0">
                      <Icon className="h-5 w-5 shrink-0 text-cyan-300" />
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="text-xs text-[var(--pd-muted)]">{item.title}</span>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel="noopener noreferrer"
                            dir={/^[+\w]/.test(item.value) && !/[؀-ۿ]/.test(item.value) ? "ltr" : undefined}
                            className="break-all font-semibold text-[var(--pd-text)] transition-colors hover:text-cyan-300 rtl:text-right"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="font-semibold text-[var(--pd-text)]">{item.value}</span>
                        )}
                      </div>
                      {item.copyValue && (
                        <button
                          type="button"
                          onClick={() => copy(item.copyValue!)}
                          aria-label={t("pages.contact.copy")}
                          className={`flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors ${
                            copied === item.copyValue
                              ? "border-emerald-400/50 text-emerald-300"
                              : "border-[var(--pd-line-strong)] text-[var(--pd-muted)] hover:border-cyan-400/50 hover:text-cyan-300"
                          }`}
                        >
                          {copied === item.copyValue ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                          {copied === item.copyValue ? t("pages.contact.copied") : t("pages.contact.copy")}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* ---------- Short answers ---------- */}
        <section className="pd-band pd-band--lines mt-24 py-20 md:mt-32 md:py-28">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <Reveal>
              <Kicker>{t("pages.contact.faqKicker")}</Kicker>
              <h2 className="text-[clamp(1.75rem,3vw,2.6rem)] font-extrabold leading-[1.25] text-[var(--pd-text)]">{t("contact.faq.title")}</h2>
            </Reveal>
            <ol className="border-b border-[var(--pd-line)]">
              {[1, 2, 3, 4].map((n, i) => {
                const isOpen = openFaq === i;
                return (
                  <Reveal as="li" key={n} delay={i * 0.05} className="group border-t border-[var(--pd-line)]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-5 py-6 text-start md:gap-7"
                    >
                      <span className={`pd-num w-12 shrink-0 text-[2.2rem] ${isOpen ? "is-active" : ""}`} aria-hidden="true">
                        {pad2(i + 1)}
                      </span>
                      <span className="flex-1 text-lg font-bold leading-snug text-[var(--pd-text)]">{t(`contact.faq.q${n}.question`)}</span>
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen ? "rotate-45 border-cyan-300 text-cyan-300" : "border-[var(--pd-line-strong)] text-[var(--pd-muted)]"
                        }`}
                      >
                        <Plus className="h-5 w-5" />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pb-7 text-[16px] leading-[1.9] text-[var(--pd-muted)] md:ps-[4.75rem]">{t(`contact.faq.q${n}.answer`)}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Reveal>
                );
              })}
            </ol>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
