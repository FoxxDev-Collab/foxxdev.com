# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Portfolio and services website for **FoxxDev** (foxxdev.com) — sister site to foxxcyber.com. Built by Jeremiah Foxx: developer behind Bedrock (CMMC compliance SaaS) and RailOps (model railroad ops tool). The site serves as a personal developer portfolio and a soft landing page for managed web presence services for local businesses in Colorado Springs, CO.

Deployed on Vercel. Contact form uses Nodemailer + Gmail SMTP with Cloudflare Turnstile (invisible) for spam protection.

---

## Commands

- `npm run dev` — Start dev server with Turbopack
- `npm run build` — Production build
- `npm run lint` — ESLint (flat config, Next.js core-web-vitals + TypeScript rules)
- `npm run typecheck` — TypeScript type checking
- `npm run format` — Prettier formatting

---

## Tech Stack

- **Next.js 16** (App Router) with React 19
- **Tailwind CSS v4** via `@tailwindcss/postcss` (no `tailwind.config` — config lives in `app/globals.css` using `@theme inline`)
- **shadcn/ui v4** with Base UI primitives (`@base-ui/react`), not Radix
- **next-themes** for dark/light mode (class-based, with `d` hotkey toggle)
- **Geist** font family (sans + mono) via `next/font/google`
- **Nodemailer** for contact form email delivery via Gmail SMTP
- **Cloudflare Turnstile** (invisible widget) for bot protection — script tag only, no npm package
- **Vercel Analytics** (`@vercel/analytics`) — `<Analytics />` in root layout

### Additional dependencies to install
```bash
npm install nodemailer @types/nodemailer @vercel/analytics
```

---

## Architecture

- `app/` — Next.js App Router pages and layouts. Root layout wraps everything in `ThemeProvider`.
- `app/api/contact/route.ts` — POST handler: verify Turnstile token → send email via Nodemailer.
- `components/ui/` — shadcn/ui components. Add new ones with `npx shadcn@latest add <name>`.
- `components/` — Custom application components.
- `lib/utils.ts` — `cn()` helper (clsx + tailwind-merge).
- `hooks/` — Custom React hooks.
- `@/*` path alias maps to project root.

---

## Code Style

- Prettier: no semicolons, double quotes, 2-space indent, trailing commas (es5)
- Prettier sorts Tailwind classes (via `prettier-plugin-tailwindcss`, configured to recognize `cn` and `cva`)
- CSS theme uses oklch color space with CSS custom properties

---

## Design Direction

**Aesthetic**: Dark, warm, editorial. Trusted craftsman meets modern developer. Not startup-y, not corporate.

### Theme (defined in `app/globals.css` via `@theme inline`)
```css
@theme inline {
  --color-bg:         oklch(14% 0.008 85);
  --color-bg2:        oklch(17% 0.009 85);
  --color-bg3:        oklch(20% 0.010 85);
  --color-prose:      oklch(92% 0.010 85);
  --color-muted:      oklch(58% 0.010 85);
  --color-faint:      oklch(35% 0.010 85);
  --color-accent:     oklch(68% 0.13 65);
  --color-accent-lt:  oklch(74% 0.13 65);
  --color-green:      oklch(48% 0.10 155);
  --color-border:     oklch(100% 0 0 / 6%);
  --color-border2:    oklch(68% 0.13 65 / 20%);
}
```

**Typography**: Geist Sans for body/UI, Geist Mono for code blocks, terminal elements, and section eyebrows.

**Tone**: Direct, zero fluff. Speaks to developers and business owners equally. Quantify everything. No filler copy.

---

## Site Structure

Single-page layout (`app/page.tsx`). All sections use `id` anchors for nav scroll.

### Sections (in order)
1. **Nav** — Fixed, blur backdrop, logo left, links + theme toggle + CTA right
2. **Hero** — Two-column: headline/subtext/CTAs left, terminal card right (hidden on mobile)
3. **Marquee** — Scrolling tech stack strip
4. **Work** — Portfolio grid: Bedrock, RailOps, client sites (coming soon, dimmed)
5. **Services** — Sticky left column (price + description) + numbered service rows right
6. **About** — Two-column: bio text left, credential cards right
7. **Contact** — Two-column: copy/details left, form right
8. **Footer** — Logo, location, email, copyright

---

## Component Structure

```
app/
  layout.tsx              ← ThemeProvider, Geist fonts, Turnstile script, Analytics
  page.tsx                ← all sections composed here
  globals.css             ← Tailwind v4 @theme inline + base styles
  api/
    contact/
      route.ts            ← POST: verify Turnstile → send via Nodemailer

components/
  nav.tsx                 ← fixed nav with theme toggle (d hotkey via next-themes)
  hero.tsx                ← two-column hero with terminal card
  marquee.tsx             ← auto-scrolling tech strip
  work.tsx                ← portfolio grid cards
  services.tsx            ← sticky split layout with numbered rows
  about.tsx               ← bio + credential cards
  contact.tsx             ← form with Turnstile (must be "use client")
  footer.tsx
  ui/                     ← shadcn/ui components (Base UI backed)
```

---

## Environment Variables

Add to Vercel project settings and `.env.local` (never commit `.env.local`):

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=foxxdev.collab@gmail.com
SMTP_PASS=                          # Gmail App Password — not account password
CONTACT_TO=foxxdev.collab@gmail.com
TURNSTILE_SECRET_KEY=               # Cloudflare Turnstile dashboard → Secret Key
NEXT_PUBLIC_TURNSTILE_SITE_KEY=     # Cloudflare Turnstile dashboard → Site Key
```

**Gmail App Password**: Google Account → Security → 2-Step Verification → App Passwords → generate for "Mail".

**Turnstile**: dash.cloudflare.com → Turnstile → Add site → Widget type: **Invisible**.

---

## Key Implementations

### Turnstile script in `app/layout.tsx`
```tsx
import Script from "next/script"

// Inside <body>, before closing tag:
<Script
  src="https://challenges.cloudflare.com/turnstile/v0/api.js"
  strategy="lazyOnload"
/>
```

### API route `app/api/contact/route.ts`
```ts
import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(req: NextRequest) {
  const { name, email, website, message, turnstileToken } = await req.json()

  // 1. Verify Turnstile token
  const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret: process.env.TURNSTILE_SECRET_KEY,
      response: turnstileToken,
    }),
  })
  const { success } = await verify.json()
  if (!success) return NextResponse.json({ error: "Verification failed." }, { status: 400 })

  // 2. Send email via Nodemailer
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  })

  await transporter.sendMail({
    from: `"FoxxDev Contact" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_TO,
    replyTo: email,
    subject: `New contact from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nWebsite: ${website || "none"}\n\n${message}`,
  })

  return NextResponse.json({ success: true })
}
```

### Contact component `components/contact.tsx`
```tsx
"use client"
// Invisible Turnstile widget:
// <div className="cf-turnstile" data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} data-size="invisible" />
//
// On submit:
// 1. Call window.turnstile.execute() to trigger invisible challenge
// 2. Get token via window.turnstile.getResponse()
// 3. POST JSON { name, email, website, message, turnstileToken } to /api/contact
// 4. On success: show "Got it — I'll be in touch within one business day."
// 5. On error:  show "Something went wrong. Email me at foxxdev.collab@gmail.com"
// 6. Disable submit button while pending
// 7. Call window.turnstile.reset() after submission
```

---

## Content

### Hero
```
Tag:   Colorado Springs, CO · Available for projects
H1:    I build software
       that actually
       gets used.
Sub:   Developer behind Bedrock and RailOps. I build platforms, tools,
       and web presence for businesses that need it done right — and kept running.
CTA1:  See the Work →
CTA2:  Work Together
```

### Terminal card (hero right column, Geist Mono)
```
$ whoami
  name      Jeremiah Foxx
  role      Developer · CISSP · CISM
  location  Colorado Springs, CO

$ ls ./projects
  bedrock/   CMMC compliance platform
  railops/   Model railroad ops SaaS
  foxxdev/   Web presence for businesses

$ cat status.json
  open_to   web projects · consulting
  stack     Next.js · Go · AWS · Vercel

$ _   ← blinking cursor
```

### Work cards
- **Bedrock** — Badge: "Live · Foxx Cyber LLC" (green dot) · CMMC compliance platform for DoD contractors. NIST 800-171 assessments, evidence management, audit-ready reporting. · Chips: Next.js, Go, AWS ECS, RDS, CMMC 2.0, NIST RMF
- **RailOps** — Badge: "In Development" (amber dot) · Browser-based ops management for model railroad clubs. Car forwarding, session planning, roster management. · Chips: React, TypeScript, Vercel, SVG Assets, SaaS
- **Local Business Web Projects** — Badge: "Portfolio · Coming Soon" · opacity-45, pointer-events-none · First client sites launching soon. · Chips: Next.js, Vercel, Tailwind, Local SEO

### Services
```
Price: $149/month · No long-term contract · Cancel anytime

01  Custom Web Design       Mobile-first, up to 5 pages, built to convert.
02  Managed Hosting         Enterprise infrastructure, SSL included. You never touch a server.
03  Ongoing Maintenance     Up to 2 content updates/month, performance monitoring, basic fixes.
04  Lead Capture Setup      Forms, click-to-call, and clear CTAs from day one.
05  Google Business Profile Setup and basic optimization for local Search and Maps.
06  Monthly Reporting       Plain-language traffic, leads, and ranking summary.
```

### About
```
I'm Jeremiah Foxx — software developer and cybersecurity professional in Colorado Springs.
During the day I work in federal defense. The rest of the time I build: Bedrock (CMMC
compliance SaaS), RailOps (model railroad ops tool), and FoxxDev (managed web presence
for local businesses).

I hold CISSP and CISM certifications with 10+ years building secure, production-grade
systems. The sites I build are maintained by someone who understands infrastructure and
takes uptime seriously.

Tight stack. Tight scope. No bloated agencies, no handoffs, no surprises.

Credential cards:
CISSP  — Certified Information Systems Security Professional
CISM   — Certified Information Security Manager
10+    — Years in software, defense, and infrastructure
CO     — Colorado Springs — local and available
```

### Contact
```
H2:      Let's build something.
Body:    Need a web presence built and maintained, or want to talk about a software
         project? Reach out. I'll respond within one business day.
Email:   foxxdev.collab@gmail.com
Location: Colorado Springs, CO

Form:
- Name (required)
- Email (required)
- Website URL (optional) — placeholder: "Leave blank if you don't have one"
- Message — placeholder: "Tell me about your project..."
- Submit: "Send Message →"
```

### Footer
```
FoxxDev  |  Colorado Springs, CO · foxxdev.collab@gmail.com  |  © 2025 FoxxDev
```

---

## Constraints

- No Formspree or any third-party form service — Nodemailer + SMTP only
- No framer-motion, GSAP, or animation libraries — CSS transitions and Tailwind animate only
- No lorem ipsum — use copy above verbatim
- No images required at launch — typography and color only; next/image ready for later
- No hardcoded secrets — all credentials via environment variables
- TypeScript strict mode throughout
- Tailwind v4 only — no `tailwind.config.js`, all theme tokens in `globals.css` via `@theme inline`
- Use `cn()` from `lib/utils.ts` for all conditional class logic
- shadcn/ui components use Base UI (`@base-ui/react`) — not Radix

---

## Definition of Done

- [ ] `npm run build` passes with zero errors
- [ ] `npm run typecheck` passes with zero errors
- [ ] `npm run lint` passes clean
- [ ] Site renders correctly at 375px (mobile) and 1440px (desktop)
- [ ] Dark/light mode toggle works via `d` hotkey and persists via next-themes
- [ ] All nav links smooth-scroll to correct sections
- [ ] Turnstile widget loads invisibly — no checkbox, no visible UI element
- [ ] `/api/contact` verifies Turnstile token before sending email
- [ ] Contact form shows inline success/error state without page reload
- [ ] Email delivered to `foxxdev.collab@gmail.com` on valid submission
- [ ] Vercel Analytics present in root layout
- [ ] No console errors on load
- [ ] Lighthouse mobile score ≥ 90