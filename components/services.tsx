const services = [
  {
    number: "01",
    name: "Custom Web Design",
    description: "Mobile-first, up to 5 pages, built to convert.",
  },
  {
    number: "02",
    name: "Managed Hosting",
    description:
      "Enterprise infrastructure, SSL included. You never touch a server.",
  },
  {
    number: "03",
    name: "Ongoing Maintenance",
    description:
      "Up to 2 content updates/month, performance monitoring, basic fixes.",
  },
  {
    number: "04",
    name: "Lead Capture Setup",
    description: "Forms, click-to-call, and clear CTAs from day one.",
  },
  {
    number: "05",
    name: "Google Business Profile",
    description:
      "Setup and basic optimization for local Search and Maps.",
  },
  {
    number: "06",
    name: "Monthly Reporting",
    description: "Plain-language traffic, leads, and ranking summary.",
  },
]

export function Services() {
  return (
    <section id="services" className="px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.5fr] md:gap-16">
        {/* Left — sticky column */}
        <div className="md:sticky md:top-24 md:self-start">
          <p className="mb-3 font-mono text-sm tracking-wide text-muted">
            SERVICES
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-prose">
            Everything a local business needs online.
          </h2>
          <p className="mb-8 text-sm leading-relaxed text-muted">
            One monthly price. No long-term contract. Cancel anytime.
          </p>
          <div className="rounded-lg border border-border2 bg-bg2 p-5">
            <p className="text-3xl font-bold text-accent">$149</p>
            <p className="text-sm text-muted">/month</p>
            <p className="mt-2 text-xs text-faint">
              No long-term contract &middot; Cancel anytime
            </p>
          </div>
        </div>

        {/* Right — numbered rows */}
        <div>
          {services.map((service, i) => (
            <div
              key={service.number}
              className={
                i < services.length - 1
                  ? "border-b border-border py-6"
                  : "py-6"
              }
            >
              <div className="flex gap-4">
                <span className="font-mono text-sm text-faint">
                  {service.number}
                </span>
                <div>
                  <h3 className="font-medium text-prose">{service.name}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
