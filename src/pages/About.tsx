import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import SEO from "../components/SEO/SEO";
import { Kicker, Reveal, SectionHeading, SwipeHint, pad2, trackSpotlight } from "../components/design/motion";
import { CONTAINER, ContactCta, PageHero } from "../components/design/PageShell";

// Colour pools for the granite value cards.
const POOLS: Array<[string, string]> = [
  ["rgba(34, 211, 238, 0.18)", "rgba(167, 139, 250, 0.14)"],
  ["rgba(251, 191, 36, 0.14)", "rgba(248, 113, 113, 0.1)"],
  ["rgba(52, 211, 153, 0.16)", "rgba(56, 189, 248, 0.12)"],
  ["rgba(167, 139, 250, 0.2)", "rgba(244, 114, 182, 0.1)"],
];

const TEAM_IMAGES = ["/images/team/member-1.webp", "/images/team/member-2.webp", "/images/team/member-4.webp"];

/** About: mission statement, values, team, then the shared contact call to action. */
const About = () => {
  const { t, i18n } = useTranslation();

  const values = ["vision", "innovation", "team", "quality"].map((key) => ({
    key,
    title: t(`about.values.${key}.title`),
    description: t(`about.values.${key}.description`),
  }));

  const skillsFor = (n: number): string[] => {
    const res = t(`about.teamSection.members.member${n}.skills`, { returnObjects: true });
    return Array.isArray(res) ? (res as string[]) : [];
  };

  const team = [1, 2, 3].map((n, i) => ({
    name: t(`about.teamSection.members.member${n}.name`),
    role: t(`about.teamSection.members.member${n}.role`),
    image: TEAM_IMAGES[i],
    skills: skillsFor(n),
  }));

  return (
    <div dir={i18n.dir()} className="pd relative min-h-screen overflow-x-clip pb-24">
      <SEO
        title={`${t("about.title")} - WebSiteMy`}
        description={t("about.subtitle")}
        keywords="فريق تطوير, مطورين محترفين, شركة تطوير مواقع, خبرة في التطوير, فريق عمل متخصص"
        url="/about"
      />

      <PageHero kicker={t("pages.about.kicker")} title={<span className="pd-gradient-text">{t("about.title")}</span>} subtitle={t("about.subtitle")} />

      <div className={CONTAINER}>
        {/* ---------- Mission ---------- */}
        <section className="pd-band pd-band--mesh mt-20 py-20 md:mt-28 md:py-28">
          <Reveal>
            <Kicker>{t("about.mission.title")}</Kicker>
            <p className="max-w-[40ch] text-[clamp(1.5rem,2.8vw,2.5rem)] font-bold leading-[1.55] text-[var(--pd-text)] [text-wrap:balance]">
              {t("about.mission.description")}
            </p>
            <motion.span
              aria-hidden="true"
              className="mt-10 block h-px bg-gradient-to-l from-[var(--pd-accent)] to-[var(--pd-accent-2)]"
              initial={{ width: 0 }}
              whileInView={{ width: 120 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            />
          </Reveal>
        </section>

        {/* ---------- Values ---------- */}
        <section className="pt-20 md:pt-28">
          <SectionHeading kicker={t("pages.about.valuesKicker")} title={t("about.values.title")} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 xl:grid-cols-4">
            {values.map((value, i) => (
              <Reveal key={value.key} delay={i * 0.06}>
                <article
                  onPointerMove={trackSpotlight}
                  style={{ ["--g1" as string]: POOLS[i][0], ["--g2" as string]: POOLS[i][1] }}
                  className="pd-spot pd-granite group flex h-full flex-col gap-6 rounded-[1.75rem] p-6 md:p-7"
                >
                  <span className="pd-num text-[2.75rem]" aria-hidden="true">
                    {pad2(i + 1)}
                  </span>
                  <div className="mt-auto flex flex-col gap-2.5">
                    <h3 className="text-xl font-extrabold text-[var(--pd-text)]">{value.title}</h3>
                    <p className="text-[15px] leading-[1.9] text-[var(--pd-muted)]">{value.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- Team ---------- */}
        <section className="pd-band pd-band--dots mt-24 py-20 md:mt-32 md:py-28">
          <SectionHeading kicker={t("pages.about.teamKicker")} title={t("about.teamSection.title")} />
          <div className="no-scrollbar -mx-4 grid snap-x snap-mandatory auto-cols-[82%] grid-flow-col gap-4 overflow-x-auto px-4 pb-2 sm:auto-cols-[46%] md:mx-0 md:grid-flow-row md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.08} className="snap-start">
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[var(--pd-line)] bg-[var(--pd-raise)] transition-colors hover:border-cyan-400/40">
                  <div className="relative aspect-[4/3.6] overflow-hidden bg-[var(--pd-bg-solid-2)]">
                    <img
                      src={member.image}
                      alt={`${member.name} - ${member.role}`}
                      loading="lazy"
                      className={`absolute inset-0 h-full w-full transition-transform duration-700 ease-out ${
                        member.image.includes("member-4") ? "object-contain p-8 group-hover:scale-105" : "object-cover object-top group-hover:scale-[1.04]"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141D33] via-transparent to-transparent" />
                    <span className="absolute bottom-4 start-4 rounded-full border border-cyan-400/35 bg-[#0E1526]/80 px-3.5 py-1 text-xs font-semibold text-cyan-200 backdrop-blur-md">
                      {member.role}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <h3 className="text-2xl font-extrabold text-[var(--pd-text)]">{member.name}</h3>
                    <div className="mt-auto flex flex-wrap gap-2 border-t border-[var(--pd-line)] pt-4">
                      {member.skills.map((skill) => (
                        <span key={skill} className="rounded-full border border-[var(--pd-line)] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[var(--pd-text)]/85">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <SwipeHint>{t("home.swipeHint")}</SwipeHint>
        </section>

        <ContactCta title={t("about.cta.title")} text={t("about.cta.description")} />
      </div>
    </div>
  );
};

export default About;
