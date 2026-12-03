import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Project } from "../../types";

/** "نُمو — منصة تعليمية" → name "نُمو", tagline "منصة تعليمية". */
export const splitTitle = (title: string) => {
  const match = title.match(/^(.+?)\s+[—–]\s+(.+)$/);
  return match ? { name: match[1], tagline: match[2] } : { name: title, tagline: "" };
};

/**
 * Project card shared by the home portfolio and the projects page.
 * The cover is shown whole (object-contain) on a blurred copy of itself, so screenshots of any shape keep every
 * detail; the title, tagline and technologies sit under it instead of over it.
 */
const ProjectTile = ({ project, isRTL }: { project: Project; isRTL: boolean }) => {
  const { name, tagline } = splitTitle(project.title);
  return (
    <Link
      to={`/project/${project.id}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[var(--pd-line)] bg-[var(--pd-bg-solid-2)] transition-colors duration-300 hover:border-cyan-400/40"
    >
      {/* cover: the whole picture, centered on a soft blurred fill of the same image */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--pd-line)] bg-[#0B1120]">
        <img
          src={project.image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl saturate-150"
        />
        <img
          src={project.image}
          alt={project.imageAlt || project.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain p-3 drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(80%_70%_at_50%_100%,rgba(34,211,238,0.16),transparent_70%)]" />
      </div>

      {/* text */}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-1.5">
            <h3 className="text-xl font-extrabold leading-snug text-white [text-wrap:balance]">{name}</h3>
            <p className="line-clamp-2 text-sm leading-relaxed text-white/70">{tagline || project.description}</p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#22D3EE] to-[#A78BFA] text-[#0E1526] shadow-[0_8px_24px_-6px_rgba(34,211,238,0.65)] ring-1 ring-white/25 transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-8deg]">
            <ArrowUpRight className={`h-5 w-5 ${isRTL ? "-scale-x-100" : ""}`} strokeWidth={2.5} />
          </span>
        </div>
        {project.technologies.length > 0 && (
          <div className="mt-auto flex flex-wrap justify-start gap-2 pt-1">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                dir="ltr"
                className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 font-[Inter] text-[11px] font-semibold text-white/80"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
};

export default ProjectTile;
