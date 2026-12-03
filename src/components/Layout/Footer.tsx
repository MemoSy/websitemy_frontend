import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowUp, Clock, Facebook, Github, Linkedin, MessageCircle, Phone, Twitter, Youtube } from "lucide-react";
import { useTranslation } from "react-i18next";

const WHATSAPP_NUMBER = "905313345111";

const SOCIAL = [
  { href: "https://github.com/MemoSy", label: "GitHub", Icon: Github },
  { href: "https://www.linkedin.com/in/mahmudalmubayed/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://x.com/mahmoud_sy_code", label: "X (Twitter)", Icon: Twitter },
  { href: "https://www.facebook.com/websitemyy", label: "Facebook", Icon: Facebook },
  { href: "https://www.youtube.com/@websitemy", label: "YouTube", Icon: Youtube },
];

const ColumnTitle = ({ children }: { children: string }) => (
  <h3 className="mb-5 flex items-center gap-3 text-sm font-semibold text-cyan-300">
    <span className="h-px w-6 bg-gradient-to-l from-transparent to-cyan-300 rtl:bg-gradient-to-r" aria-hidden="true" />
    {children}
  </h3>
);

/**
 * Site footer in the shared navy style: brand and social, navigation, services,
 * contact details, a large outlined wordmark, and a back-to-top control.
 */
const Footer = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const links = [
    { to: "/", label: t("header.nav.home") },
    { to: "/projects", label: t("header.nav.projects") },
    { to: "/about", label: t("header.nav.about") },
    { to: "/contact", label: t("header.nav.contact") },
    { to: "/ai-chat", label: t("header.nav.aiChat") },
  ];

  const services = [1, 2, 3, 4].map((n) => t(`services.service${n}.title`));

  const phone = t("footer.contact.phone");
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t("pages.contact.whatsappMessage"))}`;

  // Service links jump to the services section on the home page.
  const goToServices = () => {
    const scroll = () => document.getElementById("services")?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (pathname === "/") scroll();
    else {
      navigate("/");
      window.setTimeout(scroll, 450);
    }
  };

  const linkClass = "text-[var(--pd-muted)] transition-colors hover:text-[var(--pd-text)]";

  return (
    <footer dir={i18n.dir()} className="relative overflow-hidden border-t border-white/[0.08] bg-[#0B111F] text-[var(--pd-text)]">
      {/* Glow line, soft light and a faint grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-48 start-1/2 h-80 w-[48rem] max-w-full -translate-x-1/2 rounded-full bg-cyan-500/[0.08] blur-[110px]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,#000_20%,transparent_75%)]" />

      <div className="relative mx-auto w-full max-w-[1400px] px-4 pt-16 md:pt-20 xl:px-0">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-6 sm:col-span-2 lg:col-span-1">
            <img src="/images/brand/logo.svg" alt="WebSiteMy Logo" className="h-9 w-auto self-start" width="222" height="36" />
            <p className="max-w-[36ch] text-[17px] leading-[1.9] text-[var(--pd-muted)]">{t("footer.tagline")}</p>
            <div className="flex flex-wrap justify-start gap-2">
              {SOCIAL.map(({ href, label, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} - WebSiteMy`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[var(--pd-muted)] transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label={t("footer.quickLinks.title")}>
            <ColumnTitle>{t("footer.quickLinks.title")}</ColumnTitle>
            <ul className="flex flex-col gap-3">
              {links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <ColumnTitle>{t("services.badge")}</ColumnTitle>
            <ul className="flex flex-col gap-3">
              {services.map((title) => (
                <li key={title}>
                  <button type="button" onClick={goToServices} className={`${linkClass} text-start`}>
                    {title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <ColumnTitle>{t("footer.contact.title")}</ColumnTitle>
            <ul className="flex flex-col gap-3.5">
              <li>
                <a href={`tel:${phone.replace(/\s/g, "")}`} className={`flex items-center gap-3 ${linkClass}`}>
                  <Phone className="h-4 w-4 shrink-0 text-cyan-300" />
                  <span dir="ltr">{phone}</span>
                </a>
              </li>
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-3 ${linkClass}`}>
                  <MessageCircle className="h-4 w-4 shrink-0 text-emerald-300" />
                  {t("pages.contact.whatsapp")}
                </a>
              </li>
              <li className="flex items-center gap-3 text-[var(--pd-muted)]">
                <Clock className="h-4 w-4 shrink-0 text-cyan-300" />
                {t("contact.info.hours.value")}
              </li>
            </ul>
          </div>
        </div>

        {/* Large outlined wordmark */}
        <div aria-hidden="true" className="pointer-events-none mt-16 select-none overflow-hidden md:mt-20" dir="ltr">
          <p className="pd-num whitespace-nowrap text-center text-[clamp(3.5rem,15vw,13rem)] leading-[0.85] [-webkit-text-stroke-color:rgba(155,168,192,0.18)] [mask-image:linear-gradient(180deg,#000_30%,transparent_95%)]">
            WEBSITEMY
          </p>
        </div>

        {/* Bottom bar, centred so the floating Maya button at the corner never covers it */}
        <div className="flex flex-col items-center justify-center gap-4 border-t border-white/[0.08] py-6 sm:flex-row sm:gap-6">
          <p className="text-sm text-[var(--pd-subtle)]">{t("footer.copyright")}</p>
          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[var(--pd-muted)] transition-colors hover:text-[var(--pd-text)]"
          >
            {t("pages.footer.backToTop")}
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-all group-hover:-translate-y-0.5 group-hover:border-cyan-400/60 group-hover:text-cyan-300">
              <ArrowUp className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
