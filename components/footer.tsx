export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center text-sm text-muted sm:flex-row sm:justify-between sm:text-left">
        <span className="font-mono font-semibold tracking-wider text-accent">
          FOXXDEV
        </span>
        <span>
          Colorado Springs, CO &middot;{" "}
          <a
            href="mailto:foxxdev.collab@gmail.com"
            className="transition-colors hover:text-accent"
          >
            foxxdev.collab@gmail.com
          </a>
        </span>
        <span>&copy; 2025 FoxxDev</span>
      </div>
    </footer>
  )
}
