export function Footer() {
  return (
    <footer className="border-t border-border/50 px-6 py-10">
      <div className="mx-auto max-w-3xl text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Foxx Dev
      </div>
    </footer>
  )
}
