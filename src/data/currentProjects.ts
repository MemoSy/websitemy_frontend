import i18n from "../i18n";

// Current Projects Data Types
export type CurrentProject = {
  id: string;
  shortTitle: string;
  name: string;
  status: string;
  progress: number;
  startDate: string;
  expectedDuration: string;
  tagline: string;
  technologies: Array<{
    name: string;
    color: string;
    icon: string;
    border: string;
  }>;
  features: Array<{
    title: string;
    desc: string;
    icon: string;
  }>;
};

// Function to get translated project data
export const getCurrentProjectsData = (): CurrentProject[] => {
  const t = i18n.t.bind(i18n);

  return [
    {
      // Voice-controlled CNC add-on for Blender. Started 28 Oct 2026, planned for two months.
      id: "cnc-voice-control",
      shortTitle: t("currentProjects.projects.cncVoice.shortTitle"),
      name: t("currentProjects.projects.cncVoice.name"),
      status: t("currentProjects.projects.cncVoice.status"),
      progress: 50,
      startDate: "28 تشرين الأول 2026",
      expectedDuration: t("currentProjects.projects.cncVoice.expectedDuration"),
      tagline: t("currentProjects.projects.cncVoice.tagline"),
      technologies: [
        { name: "Blender", color: "from-orange-500/20 to-amber-600/20", icon: "", border: "border-orange-400/30" },
        { name: "Python", color: "from-blue-500/20 to-yellow-500/20", icon: "", border: "border-blue-400/30" },
      ],
      features: [1, 2, 3].map((n) => ({
        title: t(`currentProjects.projects.cncVoice.features.feature${n}.title`),
        desc: t(`currentProjects.projects.cncVoice.features.feature${n}.desc`),
        icon: "",
      })),
    },
    {
      id: "dokan-platform",
      shortTitle: t("currentProjects.projects.dokan.shortTitle"),
      name: t("currentProjects.projects.dokan.name"),
      status: t("currentProjects.projects.dokan.status"),
      progress: 90,
      startDate: "13 أيلول 2026",
      expectedDuration: t("currentProjects.projects.dokan.expectedDuration"),
      tagline: t("currentProjects.projects.dokan.tagline"),
      technologies: [
        {
          name: "Next.js 16 & React 19",
          color: "from-black to-gray-800",
          icon: "▲",
          border: "border-gray-700",
        },
        {
          name: "NestJS 11 & TypeScript",
          color: "from-red-500/20 to-orange-600/20",
          icon: "🔴",
          border: "border-red-400/30",
        },
        {
          name: "PostgreSQL & Prisma ORM",
          color: "from-blue-500/20 to-indigo-700/20",
          icon: "🐘",
          border: "border-blue-400/30",
        },
        {
          name: "Leaflet & OpenStreetMap",
          color: "from-emerald-500/20 to-teal-700/20",
          icon: "📍",
          border: "border-emerald-400/30",
        },
      ],
      features: [
        {
          title: t("currentProjects.projects.dokan.features.feature1.title"),
          desc: t("currentProjects.projects.dokan.features.feature1.desc"),
          icon: "📍",
        },
        {
          title: t("currentProjects.projects.dokan.features.feature2.title"),
          desc: t("currentProjects.projects.dokan.features.feature2.desc"),
          icon: "🛒",
        },
        {
          title: t("currentProjects.projects.dokan.features.feature3.title"),
          desc: t("currentProjects.projects.dokan.features.feature3.desc"),
          icon: "💱",
        },
        {
          title: t("currentProjects.projects.dokan.features.feature4.title"),
          desc: t("currentProjects.projects.dokan.features.feature4.desc"),
          icon: "🛵",
        },
        {
          title: t("currentProjects.projects.dokan.features.feature5.title"),
          desc: t("currentProjects.projects.dokan.features.feature5.desc"),
          icon: "📊",
        },
      ],
    },
    {
      // Consulting website for Emad Abu Saleh. Started 7 Nov 2026.
      id: "emad-consulting",
      shortTitle: t("currentProjects.projects.emadConsulting.shortTitle"),
      name: t("currentProjects.projects.emadConsulting.name"),
      status: t("currentProjects.projects.emadConsulting.status"),
      progress: 30,
      startDate: "7 تشرين الثاني 2026",
      expectedDuration: t("currentProjects.projects.emadConsulting.expectedDuration"),
      tagline: t("currentProjects.projects.emadConsulting.tagline"),
      technologies: [
        { name: "Next.js 15 & React 19", color: "from-black to-gray-800", icon: "", border: "border-gray-700" },
        { name: "Tailwind CSS 4", color: "from-cyan-400/20 to-cyan-600/20", icon: "", border: "border-cyan-400/30" },
        { name: "next-intl", color: "from-blue-500/20 to-indigo-600/20", icon: "", border: "border-blue-400/30" },
        { name: "Motion & Lenis", color: "from-purple-500/20 to-pink-600/20", icon: "", border: "border-purple-400/30" },
      ],
      features: [1, 2, 3, 4].map((n) => ({
        title: t(`currentProjects.projects.emadConsulting.features.feature${n}.title`),
        desc: t(`currentProjects.projects.emadConsulting.features.feature${n}.desc`),
        icon: "",
      })),
    },
  ];
};

// Export currentProjectsData for backward compatibility
export const currentProjectsData = getCurrentProjectsData();
