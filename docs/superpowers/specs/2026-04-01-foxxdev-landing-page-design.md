# foxxdev.com Landing Page Design

## Purpose

foxxdev.com is the personal developer brand site for Jeremiah Price — the "indie dev studio" identity behind products like Bedrock (under Foxx Cyber) and ModelRailOps. The site's primary job is credibility: when someone Googles the builder behind one of these products, this page answers "who is this guy and should I trust him?" in under 5 seconds.

## Brand Architecture Context

- **foxxcyber.com** — Foxx Cyber LLC. Enterprise/security-focused. Bedrock, CMMC tooling.
- **foxxdev.com** — Foxx Dev. Personal builder brand. Studio umbrella.
- **modelrailops.com** — Standalone consumer product under Foxx Dev.

foxxdev.com is the connective tissue — it's about the person, not any single product.

## Page Type

Single page with sticky anchor nav. No routing, no blog, no multi-page structure. If those are needed later, the migration is straightforward.

## Sections

### Sticky Nav

- Dark background, minimal height
- "FOXX DEV" wordmark on the left — monospace (Geist Mono), amber/gold accent color
- Anchor links on the right: "About" and "Projects"
- Subtle bottom border or backdrop-blur treatment
- On mobile: links stay visible (only 2 links — no hamburger needed), wordmark and links may reduce in size

### Hero (full viewport height, centered)

Content stack, vertically centered:

1. **Name** — `JEREMIAH PRICE` — large, monospace (Geist Mono), all caps, off-white
2. **Tagline** — `Cybersecurity practitioner. Solo builder. Veteran.` — sans-serif (Geist Sans), muted gray, smaller than name
3. **Credentials** — `CISSP · CISM · TS/SCI · 11B SSG` — small, spaced, monospace. Typographic treatment only (no badge components). Separators could pick up the amber accent.
4. **Icon links** — GitHub, LinkedIn, Email — small icons in a row, muted color, subtle hover brightening. Low visual weight.

The hero is the entire answer to "who is this person." Nothing else competes for attention here.

### Projects Section

Anchor target: `#projects`

Two cards side by side (stacked on mobile):

**Bedrock**
- Short description: compliance/CMMC tooling for defense contractors
- Links to foxxcyber.com or the Bedrock product page
- No image

**ModelRailOps**
- Short description: operations platform for model railroaders
- Links to modelrailops.com
- No image

Card treatment:
- Subtle border (muted, low contrast against dark background)
- Slight hover effect: border-color shift toward amber/gold, or faint glow
- Text-forward — project name in monospace, description in sans-serif
- External link indicator (small arrow or icon)

Only show real, shipped products. No "coming soon" placeholders.

### Footer

- Minimal: `© 2026 Foxx Dev`
- Optional repeat of social/icon links
- No heavy content

## Visual Design

### Color Palette

- **Background:** near-black with a hint of navy (not pure #000). Something like `oklch(0.13 0.01 260)` or similar.
- **Primary text:** warm off-white. Not stark white — slightly warm.
- **Secondary text:** muted gray for tagline, descriptions, footer.
- **Accent:** amber/warm gold. Used sparingly — nav wordmark, credential separators, card hover states. This is the cassette-futurism signal.

### Typography

- **Geist Mono** — name, nav wordmark, credential line, project names. The "developer" signal.
- **Geist Sans** — tagline, descriptions, body text, nav links. Clean and readable.
- No other fonts needed. Both are already loaded in the project.

### Aesthetic

Modern with cassette-futurism undertones. The retro DNA shows in the color palette and monospace usage, not in the layout structure. No CRT effects, no scanlines, no terminal cosplay. The structure is clean and contemporary; the details carry the personality.

Optional for v1: a very faint grid or noise texture on the background. Can be added later without structural changes.

### Spacing & Layout

- Generous whitespace. The page has very little content — let it breathe.
- Hero is vertically centered in the viewport.
- Projects section has comfortable padding above and below.
- Max content width ~800-900px, centered.

## Responsive Behavior

- **Desktop:** hero centered, project cards side by side, nav with text links
- **Mobile:** hero still centered (content stacks naturally), project cards stack vertically, nav collapses or simplifies
- No breakpoint-specific content changes — same content at all sizes

## Technical Notes

- Built with Next.js App Router (already set up)
- Tailwind CSS v4 for styling (already configured)
- shadcn/ui available for components if needed, but this page is simple enough that custom components may be cleaner
- Dark theme only — no light/dark toggle needed (the ThemeProvider can be simplified or the default forced to dark)
- No external API calls, no dynamic data. Fully static.
- Smooth scroll behavior for anchor nav links

## Out of Scope

- Blog / content pages
- Contact form
- Analytics (can be added via Vercel Analytics later)
- SEO metadata beyond basics (title, description, OG tags)
- Animations beyond subtle hover states
