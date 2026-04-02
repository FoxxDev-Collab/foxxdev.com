import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Foxx Dev — Jeremiah Price | Personal Homepage",
  description:
    "Welcome to my personal homepage! Cybersecurity practitioner, solo builder, and veteran. Building Bedrock, ModelRailOps, and more. Best viewed in Internet Explorer 6.0.",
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
    <html lang="en">
      <head>
        {/* Tahoma is a system font — no need to load from Google. 
            We inject it as a web-safe stack via CSS body rule. */}
      </head>
      <body
        style={{
          margin: 0,
          padding: 0,
          fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
          fontSize: "11px",
          background: "#008080",
          minHeight: "100vh",
        }}
      >
        {children}
      </body>
    </html>
  )
}
