export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden px-6 pt-28 pb-20 md:pt-36 md:pb-28"
    >
      {/* Dot grid background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--theme-muted, oklch(58% 0.010 85)) 1px, transparent 1px)",
          opacity: 0.15,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        {/* Left column */}
        <div className="flex flex-col gap-6">
          <p
            className="font-mono text-sm tracking-wide text-muted"
            style={{ animation: "fade-up 0.6s ease-out both" }}
          >
            Colorado Springs, CO &middot; Available for projects
          </p>
          <h1
            className="text-4xl leading-[1.1] font-bold tracking-tight text-prose sm:text-5xl lg:text-6xl"
            style={{ animation: "fade-up 0.6s ease-out 0.1s both" }}
          >
            I build software
            <br />
            that actually
            <br />
            gets used.
          </h1>
          <p
            className="max-w-md text-lg leading-relaxed text-muted"
            style={{ animation: "fade-up 0.6s ease-out 0.2s both" }}
          >
            Developer behind Bedrock and RailOps. I build platforms, tools, and
            web presence for businesses that need it done right — and kept
            running.
          </p>
          <div
            className="flex gap-4"
            style={{ animation: "fade-up 0.6s ease-out 0.3s both" }}
          >
            <a
              href="#work"
              className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent-lt"
            >
              See the Work &rarr;
            </a>
            <a
              href="#contact"
              className="rounded-md border border-border2 px-5 py-2.5 text-sm font-medium text-prose transition-colors hover:bg-bg2"
            >
              Work Together
            </a>
          </div>
        </div>

        {/* Right column — terminal card */}
        <div
          className="hidden md:block"
          style={{ animation: "fade-up 0.6s ease-out 0.4s both" }}
        >
          <div className="rounded-lg border border-border bg-bg2 p-6 font-mono text-sm leading-relaxed shadow-2xl">
            {/* Terminal dots */}
            <div className="mb-4 flex gap-1.5">
              <span className="size-3 rounded-full bg-faint/50" />
              <span className="size-3 rounded-full bg-faint/50" />
              <span className="size-3 rounded-full bg-faint/50" />
            </div>

            <div className="space-y-4 text-muted">
              <div>
                <p className="text-accent">$ whoami</p>
                <p>
                  &nbsp;&nbsp;name&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Jeremiah
                  Foxx
                </p>
                <p>
                  &nbsp;&nbsp;role&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Developer
                  &middot; CISSP &middot; CISM
                </p>
                <p>
                  &nbsp;&nbsp;location&nbsp;&nbsp;Colorado Springs, CO
                </p>
              </div>

              <div>
                <p className="text-accent">$ ls ./projects</p>
                <p>
                  &nbsp;&nbsp;bedrock/&nbsp;&nbsp;&nbsp;CMMC compliance platform
                </p>
                <p>
                  &nbsp;&nbsp;railops/&nbsp;&nbsp;&nbsp;Model railroad ops SaaS
                </p>
                <p>
                  &nbsp;&nbsp;foxxdev/&nbsp;&nbsp;&nbsp;Web presence for
                  businesses
                </p>
              </div>

              <div>
                <p className="text-accent">$ cat status.json</p>
                <p>
                  &nbsp;&nbsp;open_to&nbsp;&nbsp;&nbsp;web projects &middot;
                  consulting
                </p>
                <p>
                  &nbsp;&nbsp;stack&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Next.js
                  &middot; Go &middot; AWS &middot; Vercel
                </p>
              </div>

              <p>
                <span className="text-accent">$ </span>
                <span
                  className="inline-block w-2 bg-accent"
                  style={{ animation: "blink 1s step-end infinite" }}
                >
                  &nbsp;
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
