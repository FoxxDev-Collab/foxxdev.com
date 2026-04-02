import { cn } from "@/lib/utils"

const items = [
  { label: "Next.js", highlight: true },
  { label: "React" },
  { label: "TypeScript" },
  { label: "Go", highlight: true },
  { label: "Tailwind CSS" },
  { label: "AWS" },
  { label: "Vercel", highlight: true },
  { label: "PostgreSQL" },
  { label: "Node.js" },
  { label: "Docker" },
  { label: "NIST RMF" },
  { label: "CMMC 2.0", highlight: true },
]

export function Marquee() {
  return (
    <section className="overflow-hidden border-y border-border py-4">
      <div
        className="flex w-max gap-8"
        style={{ animation: "marquee 30s linear infinite" }}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className={cn(
              "whitespace-nowrap font-mono text-sm tracking-wide",
              item.highlight ? "text-accent" : "text-faint",
            )}
          >
            {item.label}
          </span>
        ))}
      </div>
    </section>
  )
}
