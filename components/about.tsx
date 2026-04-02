const credentials = [
  {
    abbr: "CISSP",
    full: "Certified Information Systems Security Professional",
  },
  {
    abbr: "CISM",
    full: "Certified Information Security Manager",
  },
  {
    abbr: "10+",
    full: "Years in software, defense, and infrastructure",
  },
  {
    abbr: "CO",
    full: "Colorado Springs \u2014 local and available",
  },
]

export function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
        {/* Left — bio */}
        <div>
          <p className="mb-3 font-mono text-sm tracking-wide text-muted">
            ABOUT
          </p>
          <h2 className="mb-6 text-3xl font-bold tracking-tight text-prose">
            Who I am.
          </h2>
          <div className="space-y-4 text-sm leading-relaxed text-muted">
            <p>
              I&rsquo;m Jeremiah Foxx — software developer and cybersecurity
              professional in Colorado Springs. During the day I work in federal
              defense. The rest of the time I build: Bedrock (CMMC compliance
              SaaS), RailOps (model railroad ops tool), and FoxxDev (managed web
              presence for local businesses).
            </p>
            <p>
              I hold CISSP and CISM certifications with 10+ years building
              secure, production-grade systems. The sites I build are maintained
              by someone who understands infrastructure and takes uptime
              seriously.
            </p>
            <p>
              Tight stack. Tight scope. No bloated agencies, no handoffs, no
              surprises.
            </p>
          </div>
        </div>

        {/* Right — credential cards */}
        <div className="flex flex-col gap-4">
          {credentials.map((cred) => (
            <div
              key={cred.abbr}
              className="rounded-lg border border-border bg-bg2 p-5 pl-6"
              style={{ borderLeft: "3px solid var(--theme-accent)" }}
            >
              <p className="font-mono text-lg font-bold text-accent">
                {cred.abbr}
              </p>
              <p className="mt-1 text-sm text-muted">{cred.full}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
