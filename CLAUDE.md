# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Portfolio website for foxxdev.com (sister site to foxxcyber.com). Deployed on Vercel.

## Commands

- `npm run dev` — Start dev server with Turbopack
- `npm run build` — Production build
- `npm run lint` — ESLint (flat config, Next.js core-web-vitals + TypeScript rules)
- `npm run typecheck` — TypeScript type checking
- `npm run format` — Prettier formatting

## Tech Stack

- **Next.js 16** (App Router) with React 19
- **Tailwind CSS v4** via `@tailwindcss/postcss` (no `tailwind.config` — config lives in `app/globals.css` using `@theme inline`)
- **shadcn/ui v4** with Base UI primitives (`@base-ui/react`), not Radix
- **next-themes** for dark/light mode (class-based, with `d` hotkey toggle)
- **Geist** font family (sans + mono) via `next/font/google`

## Architecture

- `app/` — Next.js App Router pages and layouts. Root layout wraps everything in `ThemeProvider`.
- `components/ui/` — shadcn/ui components. Add new ones with `npx shadcn@latest add <name>`.
- `components/` — Custom application components.
- `lib/utils.ts` — `cn()` helper (clsx + tailwind-merge).
- `hooks/` — Custom React hooks.
- `@/*` path alias maps to project root.

## Code Style

- Prettier: no semicolons, double quotes, 2-space indent, trailing commas (es5)
- Prettier sorts Tailwind classes (via `prettier-plugin-tailwindcss`, configured to recognize `cn` and `cva`)
- CSS theme uses oklch color space with CSS custom properties
