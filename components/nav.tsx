const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
]

export function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6">
        <a
          href="#"
          className="font-mono text-sm font-semibold tracking-wider text-accent-amber"
        >
          FOXX DEV
        </a>
        <ul className="flex gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
