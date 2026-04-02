# foxxdev.com Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page credibility site for foxxdev.com with sticky anchor nav, hero section, projects section, and footer — dark theme with cassette-futurism accents.

**Architecture:** Single page (`app/page.tsx`) composed of section components. Custom color palette applied via CSS custom properties in `globals.css`. Dark-only theme (no toggle). Lucide icons for social links, no external icon libraries needed.

**Tech Stack:** Next.js 16 App Router, Tailwind CSS v4, Geist/Geist Mono (already loaded), Lucide React (already installed)

**Spec:** `docs/superpowers/specs/2026-04-01-foxxdev-landing-page-design.md`

---

## File Structure

```
app/
  globals.css          — MODIFY: replace shadcn default palette with custom dark palette + amber accent
  layout.tsx           — MODIFY: force dark theme, add metadata (title, description, OG tags), add smooth scroll
  page.tsx             — MODIFY: replace scaffold with composed landing page sections
components/
  nav.tsx              — CREATE: sticky anchor nav with wordmark and links
  hero.tsx             — CREATE: full-viewport hero with name, tagline, credentials, social links
  projects.tsx         — CREATE: two-card projects section
  footer.tsx           — CREATE: minimal footer
```

---

### Task 1: Custom Color Palette

**Files:**
- Modify: `app/globals.css`

Replace the default shadcn light/dark palette with a dark-only palette matching the spec: near-black navy background, warm off-white text, muted gray secondary, amber/gold accent.

- [ ] **Step 1: Replace the color palette in globals.css**

Replace the `:root` and `.dark` blocks and the `@theme inline` section. Keep the Tailwind/shadcn imports and the `@layer base` block. The new palette is dark-only — `:root` gets the dark values directly, no `.dark` override needed.

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";

@custom-variant dark (&:is(.dark *));

@theme inline {
    --font-heading: var(--font-sans);
    --font-sans: var(--font-sans);
    --color-accent-amber: var(--accent-amber);
    --color-accent-amber-hover: var(--accent-amber-hover);
    --color-background: var(--background);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-muted: var(--muted);
    --color-border: var(--border);
    --color-card: var(--card);
    --color-card-foreground: var(--card-foreground);
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-secondary: var(--secondary);
    --color-secondary-foreground: var(--secondary-foreground);
    --color-ring: var(--ring);
    --color-input: var(--input);
    --color-destructive: var(--destructive);
    --color-popover: var(--popover);
    --color-popover-foreground: var(--popover-foreground);
    --color-accent: var(--accent);
    --color-accent-foreground: var(--accent-foreground);
    --radius-sm: calc(var(--radius) * 0.6);
    --radius-md: calc(var(--radius) * 0.8);
    --radius-lg: var(--radius);
    --radius-xl: calc(var(--radius) * 1.4);
    --radius-2xl: calc(var(--radius) * 1.8);
    --radius-3xl: calc(var(--radius) * 2.2);
    --radius-4xl: calc(var(--radius) * 2.6);
}

:root {
    /* Background: near-black with navy hint */
    --background: oklch(0.13 0.01 260);
    --foreground: oklch(0.93 0.01 80);

    /* Cards: slightly lighter than bg */
    --card: oklch(0.16 0.01 260);
    --card-foreground: oklch(0.93 0.01 80);

    /* Muted/secondary text */
    --muted: oklch(0.20 0.01 260);
    --muted-foreground: oklch(0.55 0.005 260);

    /* Accent: amber/warm gold */
    --accent-amber: oklch(0.75 0.15 75);
    --accent-amber-hover: oklch(0.82 0.15 75);

    /* Primary maps to amber for interactive elements */
    --primary: oklch(0.75 0.15 75);
    --primary-foreground: oklch(0.13 0.01 260);

    /* Secondary */
    --secondary: oklch(0.20 0.01 260);
    --secondary-foreground: oklch(0.93 0.01 80);

    /* Accent (shadcn semantic) */
    --accent: oklch(0.20 0.01 260);
    --accent-foreground: oklch(0.93 0.01 80);

    /* Borders */
    --border: oklch(0.25 0.01 260);
    --input: oklch(0.25 0.01 260);
    --ring: oklch(0.75 0.15 75);

    /* Popover */
    --popover: oklch(0.16 0.01 260);
    --popover-foreground: oklch(0.93 0.01 80);

    /* Destructive */
    --destructive: oklch(0.577 0.245 27.325);

    --radius: 0.625rem;
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
  html {
    @apply font-sans scroll-smooth;
  }
}
```

- [ ] **Step 2: Verify the dev server renders with new colors**

Run: `npm run dev`

Open browser, confirm page has near-black background with warm off-white text. The existing Button component should render with amber styling.

- [ ] **Step 3: Commit**

```bash
git add app/globals.css
git commit -m "style: replace default palette with dark cassette-futurism theme"
```

---

### Task 2: Simplify Layout for Dark-Only Theme

**Files:**
- Modify: `app/layout.tsx`
- Modify: `components/theme-provider.tsx`

Force dark class on `<html>`, remove the theme toggle hotkey since this is dark-only. Add page metadata.

- [ ] **Step 1: Update layout.tsx**

Replace the entire file:

```tsx
import { Geist, Geist_Mono } from "next/font/google"
import type { Metadata } from "next"

import "./globals.css"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: "Foxx Dev — Jeremiah Price",
  description:
    "Cybersecurity practitioner, solo builder, and veteran. Building Bedrock, ModelRailOps, and more.",
  openGraph: {
    title: "Foxx Dev — Jeremiah Price",
    description:
      "Cybersecurity practitioner, solo builder, and veteran. Building Bedrock, ModelRailOps, and more.",
    url: "https://foxxdev.com",
    siteName: "Foxx Dev",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "dark antialiased",
        geist.variable,
        geistMono.variable,
        "font-sans"
      )}
    >
      <body>{children}</body>
    </html>
  )
}
```

- [ ] **Step 2: Delete theme-provider.tsx**

The ThemeProvider and hotkey toggle are no longer needed. Delete `components/theme-provider.tsx`.

```bash
rm components/theme-provider.tsx
```

- [ ] **Step 3: Verify dev server**

Run: `npm run dev`

Page should render dark. No console errors about missing ThemeProvider.

- [ ] **Step 4: Run typecheck**

Run: `npm run typecheck`

Expected: passes with no errors (no remaining imports of ThemeProvider).

- [ ] **Step 5: Commit**

```bash
git add app/layout.tsx
git add components/theme-provider.tsx
git commit -m "refactor: force dark theme, remove ThemeProvider, add metadata"
```

---

### Task 3: Sticky Nav Component

**Files:**
- Create: `components/nav.tsx`

- [ ] **Step 1: Create the nav component**

```tsx
import { cn } from "@/lib/utils"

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
```

- [ ] **Step 2: Verify it renders**

Temporarily import `<Nav />` into `app/page.tsx` at the top of the returned JSX. Check the dev server — sticky dark nav bar should appear at the top with "FOXX DEV" in amber and two anchor links.

- [ ] **Step 3: Commit**

```bash
git add components/nav.tsx
git commit -m "feat: add sticky anchor nav component"
```

---

### Task 4: Hero Component

**Files:**
- Create: `components/hero.tsx`

- [ ] **Step 1: Create the hero component**

```tsx
import { Github, Linkedin, Mail } from "lucide-react"

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/jeremiahprice",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/jeremiahprice",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:jeremiah@foxxdev.com",
    icon: Mail,
  },
]

export function Hero() {
  return (
    <section
      id="about"
      className="flex min-h-svh flex-col items-center justify-center px-6 pt-14"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <h1 className="font-mono text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          JEREMIAH PRICE
        </h1>
        <p className="max-w-md text-lg text-muted-foreground">
          Cybersecurity practitioner. Solo builder. Veteran.
        </p>
        <p className="font-mono text-sm tracking-widest text-muted-foreground">
          <span>CISSP</span>
          <span className="text-accent-amber"> · </span>
          <span>CISM</span>
          <span className="text-accent-amber"> · </span>
          <span>TS/SCI</span>
          <span className="text-accent-amber"> · </span>
          <span>11B SSG</span>
        </p>
        <div className="mt-2 flex gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <link.icon className="size-5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
```

**Note:** The `socialLinks` hrefs are placeholders. The implementer should ask the user for real URLs or leave them for the user to update.

- [ ] **Step 2: Verify it renders**

Import `<Hero />` into `app/page.tsx` below `<Nav />`. Check: name large and monospace, tagline muted, credential dots in amber, icon links visible and hoverable.

- [ ] **Step 3: Commit**

```bash
git add components/hero.tsx
git commit -m "feat: add hero section with credentials and social links"
```

---

### Task 5: Projects Component

**Files:**
- Create: `components/projects.tsx`

- [ ] **Step 1: Create the projects component**

```tsx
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
```

- [ ] **Step 2: Verify it renders**

Import `<Projects />` into `app/page.tsx` below `<Hero />`. Check: two cards side by side on desktop, stacked on mobile. Hover shows amber border shift and arrow color change.

- [ ] **Step 3: Commit**

```bash
git add components/projects.tsx
git commit -m "feat: add projects section with Bedrock and ModelRailOps cards"
```

---

### Task 6: Footer Component

**Files:**
- Create: `components/footer.tsx`

- [ ] **Step 1: Create the footer component**

```tsx
export function Footer() {
  return (
    <footer className="border-t border-border/50 px-6 py-10">
      <div className="mx-auto max-w-3xl text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Foxx Dev
      </div>
    </footer>
  )
}
```

- [ ] **Step 2: Verify it renders**

Import `<Footer />` into `app/page.tsx` below `<Projects />`. Check: thin top border, centered copyright text, muted.

- [ ] **Step 3: Commit**

```bash
git add components/footer.tsx
git commit -m "feat: add minimal footer"
```

---

### Task 7: Compose the Page

**Files:**
- Modify: `app/page.tsx`

Assemble all sections into the final page. This task may already be partially done if components were added during verification in earlier tasks.

- [ ] **Step 1: Replace page.tsx with composed layout**

```tsx
import { Nav } from "@/components/nav"
import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 2: Full page verification**

Run: `npm run dev`

Walk through:
1. Page loads dark with amber nav wordmark
2. Nav is sticky on scroll
3. Hero is centered in viewport — name, tagline, credentials, icons all visible
4. Scrolling down reveals Projects section with two cards
5. Cards hover effect works (border color shift, arrow color)
6. Footer appears at bottom
7. Nav anchor links ("About", "Projects") scroll smoothly to sections
8. Resize to mobile — everything stacks, nav links remain visible

- [ ] **Step 3: Run lint and typecheck**

```bash
npm run lint && npm run typecheck
```

Expected: both pass with no errors.

- [ ] **Step 4: Run production build**

```bash
npm run build
```

Expected: build succeeds.

- [ ] **Step 5: Commit**

```bash
git add app/page.tsx
git commit -m "feat: compose landing page from section components"
```

---

### Task 8: Cleanup

**Files:**
- Modify: `components/.gitkeep` — delete (directory now has files)
- Modify: `components/ui/button.tsx` — keep for now (no harm, may be useful later)

- [ ] **Step 1: Remove .gitkeep files from populated directories**

```bash
rm components/.gitkeep
```

- [ ] **Step 2: Final verification**

```bash
npm run lint && npm run typecheck && npm run build
```

All should pass.

- [ ] **Step 3: Commit**

```bash
git add components/.gitkeep
git commit -m "chore: remove .gitkeep from populated components directory"
```
