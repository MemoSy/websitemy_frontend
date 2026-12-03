// Brand icons that already ship with the site (public/images). Matched by keyword.
const ICONS: Array<[RegExp, string]> = [
  [/next/i, "/images/nextjs.svg"],
  [/nest/i, "/images/nestjs.svg"],
  [/react/i, "/images/reactjs.svg"],
  [/mongo/i, "/images/mongodb.svg"],
  [/typescript/i, "/images/typescript.svg"],
  [/tailwind/i, "/images/tailwind.svg"],
  [/node/i, "/images/nodejs.svg"],
  [/javascript/i, "/images/javascript.svg"],
  [/html/i, "/images/html.svg"],
  [/^css/i, "/images/css.svg"],
  [/^git(?!hub)/i, "/images/git.svg"],
];

const iconFor = (name: string) => ICONS.find(([re]) => re.test(name))?.[1];

const initials = (name: string) =>
  name
    .replace(/[^A-Za-z0-9+#\s/.]/g, "")
    .split(/[\s/.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase() || name.slice(0, 2);

const TechTile = ({ name }: { name: string }) => {
  const icon = iconFor(name);
  return (
    <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-[var(--pd-line)] bg-[var(--pd-raise)] py-3 pe-6 ps-3 transition-colors hover:border-[var(--pd-line-strong)] hover:bg-[var(--pd-raise-2)]">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-2 shadow-[0_6px_20px_-8px_rgba(0,0,0,0.6)]">
        {icon ? (
          <img src={icon} alt="" className="h-full w-full object-contain" loading="lazy" />
        ) : (
          <span className="bg-gradient-to-br from-cyan-600 to-violet-600 bg-clip-text font-[Inter] text-sm font-extrabold text-transparent">
            {initials(name)}
          </span>
        )}
      </span>
      <span className="whitespace-nowrap font-[Inter] text-[15px] font-semibold text-[var(--pd-text)]">{name}</span>
    </div>
  );
};

const Row = ({ items, reverse, seconds }: { items: string[]; reverse?: boolean; seconds: number }) => {
  // Repeat short lists so one copy is always wider than the screen.
  const copies = Math.max(1, Math.ceil(10 / items.length));
  const row = Array.from({ length: copies }, () => items).flat();
  return (
    <div className="tech-marquee group relative overflow-hidden py-1">
      {/* Spacing is a trailing margin on every tile (not flex gap) so the -50% loop lands seamlessly. */}
      <div
        aria-hidden="true"
        className="tech-marquee-track flex w-max group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${seconds}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {[...row, ...row].map((name, i) => (
          <div key={i} className={`pe-3 ${i >= items.length ? "tech-marquee-extra" : ""}`}>
            <TechTile name={name} />
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Endless, slowly moving strip of technologies; long lists split into two rows
 * that drift in opposite directions. Pauses on hover and stops (wrapping into
 * rows) for visitors who ask for reduced motion.
 */
const TechMarquee = ({ items }: { items: string[] }) => {
  if (items.length === 0) return null;
  const twoRows = items.length >= 6;
  const half = Math.ceil(items.length / 2);
  const rows = twoRows ? [items.slice(0, half), items.slice(half)] : [items];
  const seconds = Math.max(28, Math.max(...rows.map((r) => r.length)) * 6);

  return (
    <div dir="ltr" className="-mx-4 flex flex-col gap-3 xl:mx-0">
      {rows.map((r, i) => (
        <Row key={i} items={r} reverse={i === 1} seconds={seconds} />
      ))}
      <ul className="sr-only">
        {items.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
};

export default TechMarquee;
