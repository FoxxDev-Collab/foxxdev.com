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
