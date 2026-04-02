import { cn } from "@/lib/utils"

const projects = [
  {
    name: "Bedrock",
    badge: "Live \u00B7 Foxx Cyber LLC",
    badgeColor: "bg-green" as const,
    description:
      "CMMC compliance platform for DoD contractors. NIST 800-171 assessments, evidence management, audit-ready reporting.",
    chips: ["Next.js", "Go", "AWS ECS", "RDS", "CMMC 2.0", "NIST RMF"],
    dimmed: false,
  },
  {
    name: "RailOps",
    badge: "In Development",
    badgeColor: "bg-amber-500" as const,
    description:
      "Browser-based ops management for model railroad clubs. Car forwarding, session planning, roster management.",
    chips: ["React", "TypeScript", "Vercel", "SVG Assets", "SaaS"],
    dimmed: false,
  },
  {
    name: "Local Business Web Projects",
    badge: "Portfolio \u00B7 Coming Soon",
    badgeColor: "bg-faint" as const,
    description: "First client sites launching soon.",
    chips: ["Next.js", "Vercel", "Tailwind", "Local SEO"],
    dimmed: true,
  },
]

export function Work() {
  return (
    <section id="work" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 font-mono text-sm tracking-wide text-muted">
          WORK
        </p>
        <h2 className="mb-12 text-3xl font-bold tracking-tight text-prose">
          Things I&rsquo;ve built.
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.name}
              className={cn(
                "group rounded-lg border border-border bg-bg2 p-6 transition-all duration-200",
                project.dimmed
                  ? "pointer-events-none opacity-45"
                  : "hover:-translate-y-0.5 hover:border-accent/30",
              )}
            >
              {/* Top accent line on hover */}
              <div
                className={cn(
                  "mb-4 h-px w-full transition-colors duration-200",
                  project.dimmed
                    ? "bg-faint/20"
                    : "bg-border group-hover:bg-accent",
                )}
              />

              <div className="mb-3 flex items-center gap-3">
                <h3 className="font-mono text-lg font-semibold text-prose">
                  {project.name}
                </h3>
                <span className="flex items-center gap-1.5 rounded-full bg-bg3 px-2.5 py-0.5 text-xs text-muted">
                  <span
                    className={cn("size-1.5 rounded-full", project.badgeColor)}
                  />
                  {project.badge}
                </span>
              </div>

              <p className="mb-4 text-sm leading-relaxed text-muted">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-md border border-border bg-bg px-2 py-0.5 font-mono text-xs text-faint"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
