"use client"

import { useState } from "react"

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
]

function StartLogo() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <rect x="0" y="0" width="6" height="6" fill="#f00" />
      <rect x="8" y="0" width="6" height="6" fill="#0f0" />
      <rect x="0" y="8" width="6" height="6" fill="#00f" />
      <rect x="8" y="8" width="6" height="6" fill="#ff0" />
    </svg>
  )
}

function Clock() {
  const [time, setTime] = useState(() => {
    const d = new Date()
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  })

  if (typeof window !== "undefined") {
    // update every minute
  }

  return <span className="text-[11px]">{time}</span>
}

export function Nav() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null)

  return (
    <>
      {/* Top menu bar — mimics IE/Explorer menu bar */}
      <header className="fixed inset-x-0 top-0 z-50" style={{ background: "#d4d0c8" }}>
        {/* Address / branding bar */}
        <div
          className="flex items-center gap-2 px-2 py-1"
          style={{
            borderBottom: "1px solid #808080",
            background: "#d4d0c8",
          }}
        >
          {/* Fake IE logo area */}
          <div
            className="flex items-center gap-1 px-2 py-0.5"
            style={{
              borderTop: "1px solid #ffffff",
              borderLeft: "1px solid #ffffff",
              borderBottom: "1px solid #808080",
              borderRight: "1px solid #808080",
              background: "#d4d0c8",
            }}
          >
            <StartLogo />
            <span
              style={{
                fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                fontSize: "11px",
                fontWeight: "bold",
                letterSpacing: "0.5px",
              }}
            >
              FOXX DEV
            </span>
          </div>

          {/* Address bar */}
          <div className="flex flex-1 items-center gap-1">
            <span
              style={{
                fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                fontSize: "11px",
              }}
            >
              Address
            </span>
            <div
              className="flex flex-1 items-center gap-1 px-1"
              style={{
                borderTop: "1px solid #808080",
                borderLeft: "1px solid #808080",
                borderBottom: "1px solid #ffffff",
                borderRight: "1px solid #ffffff",
                background: "#ffffff",
                height: "20px",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="8" cy="8" r="7" fill="#1469ce" />
                <text x="8" y="12" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                  e
                </text>
              </svg>
              <span
                style={{
                  fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                  fontSize: "11px",
                  color: "#000080",
                  textDecoration: "underline",
                }}
              >
                http://foxxdev.com/
              </span>
            </div>
            <button className="win-btn" style={{ minWidth: 48, padding: "1px 8px" }}>
              Go
            </button>
          </div>

          {/* System tray area */}
          <div
            className="flex items-center gap-2 px-2"
            style={{
              borderTop: "1px solid #808080",
              borderLeft: "1px solid #808080",
              borderBottom: "1px solid #ffffff",
              borderRight: "1px solid #ffffff",
              height: "20px",
              background: "#d4d0c8",
              fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
              fontSize: "11px",
            }}
          >
            <Clock />
          </div>
        </div>

        {/* Navigation menu bar */}
        <nav
          className="win-menubar"
          aria-label="Main navigation"
          style={{ borderBottom: "2px solid #808080" }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="win-menuitem"
              style={{
                fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                fontSize: "11px",
                color: "#000000",
                textDecoration: "underline",
              }}
              onMouseEnter={() => setActiveMenu(link.label)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              {link.label}
            </a>
          ))}
          <span
            style={{
              marginLeft: "auto",
              fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
              fontSize: "10px",
              color: "#000080",
              padding: "2px 6px",
              fontStyle: "italic",
            }}
          >
            Best viewed in 800x600 resolution
          </span>
        </nav>
      </header>
    </>
  )
}
