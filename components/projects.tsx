import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    name: "Bedrock",
    description:
      "CMMC compliance and cybersecurity tooling for defense contractors.",
    href: "https://foxxcyber.com",
  },
  {
    name: "ModelRailOps",
    description:
      "Operations platform for model railroad enthusiasts.",
    href: "https://modelrailops.com",
  },
]

export function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-10 font-mono text-sm font-semibold tracking-wider text-muted-foreground uppercase">
          Projects
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-lg border border-border/50 p-6 transition-colors hover:border-accent-amber/50"
            >
              <div className="flex items-start justify-between">
                <h3 className="font-mono text-lg font-semibold text-foreground">
                  {project.name}
                </h3>
                <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-accent-amber" />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
