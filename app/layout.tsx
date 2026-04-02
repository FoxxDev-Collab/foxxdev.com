import { Geist, Geist_Mono } from "next/font/google"
import type { Metadata } from "next"
import { ThemeProvider } from "next-themes"
import Script from "next/script"
import { Analytics } from "@vercel/analytics/next"

import "./globals.css"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: "FoxxDev — Jeremiah Foxx",
  description:
    "Developer behind Bedrock and RailOps. I build platforms, tools, and web presence for businesses that need it done right — and kept running.",
  openGraph: {
    title: "FoxxDev — Jeremiah Foxx",
    description:
      "Developer behind Bedrock and RailOps. I build platforms, tools, and web presence for businesses that need it done right — and kept running.",
    url: "https://foxxdev.com",
    siteName: "FoxxDev",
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
      className={cn(geist.variable, geistMono.variable, "font-sans")}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          {children}
        </ThemeProvider>
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="lazyOnload"
        />
        <Analytics />
      </body>
    </html>
  )
}
