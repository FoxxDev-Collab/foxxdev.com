import { Mail } from "lucide-react"

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  )
}

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/jeremiahprice",
    Icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/jeremiahprice",
    Icon: LinkedinIcon,
  },
  {
    label: "Email",
    href: "mailto:jeremiah@foxxdev.com",
    Icon: Mail,
  },
]

const certBadges = ["CISSP", "CISM", "TS/SCI", "11B SSG"]

function WinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style={{ flexShrink: 0 }}>
      <circle cx="8" cy="8" r="7" fill="#1469ce" />
      <text x="8" y="11.5" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold" fontFamily="serif">
        i
      </text>
    </svg>
  )
}

export function Hero() {
  return (
    <section
      id="about"
      className="flex min-h-svh flex-col items-center justify-center px-4"
      style={{ paddingTop: "80px", background: "#008080" }}
      aria-label="About Jeremiah Price"
    >
      {/* Desktop icons top-left */}
      <div
        className="absolute left-4 top-20 flex flex-col gap-4"
        aria-hidden="true"
      >
        {/* My Computer icon */}
        <div className="flex flex-col items-center gap-1 cursor-pointer w-16">
          <div style={{ width: 32, height: 32 }}>
            <svg viewBox="0 0 32 32" width="32" height="32">
              <rect x="2" y="4" width="28" height="20" rx="1" fill="#d4d0c8" stroke="#000" strokeWidth="1" />
              <rect x="4" y="6" width="24" height="14" fill="#000080" />
              <rect x="10" y="25" width="12" height="3" fill="#d4d0c8" />
              <rect x="6" y="28" width="20" height="2" fill="#d4d0c8" stroke="#808080" strokeWidth="1" />
            </svg>
          </div>
          <span className="win-icon-label" style={{ fontSize: "10px" }}>My Computer</span>
        </div>

        {/* Recycle Bin icon */}
        <div className="flex flex-col items-center gap-1 cursor-pointer w-16">
          <div style={{ width: 32, height: 32 }}>
            <svg viewBox="0 0 32 32" width="32" height="32">
              <rect x="8" y="10" width="16" height="18" rx="1" fill="#d4d0c8" stroke="#000" strokeWidth="1" />
              <rect x="6" y="8" width="20" height="3" fill="#d4d0c8" stroke="#000" strokeWidth="1" />
              <rect x="12" y="4" width="8" height="4" rx="1" fill="#d4d0c8" stroke="#000" strokeWidth="1" />
              <line x1="12" y1="14" x2="12" y2="24" stroke="#808080" strokeWidth="1" />
              <line x1="16" y1="14" x2="16" y2="24" stroke="#808080" strokeWidth="1" />
              <line x1="20" y1="14" x2="20" y2="24" stroke="#808080" strokeWidth="1" />
            </svg>
          </div>
          <span className="win-icon-label" style={{ fontSize: "10px" }}>Recycle Bin</span>
        </div>
      </div>

      {/* Main "About Me" dialog window */}
      <div
        className="win-window w-full max-w-lg"
        role="dialog"
        aria-labelledby="about-title"
      >
        {/* Title bar */}
        <div className="win-titlebar">
          <div className="flex items-center gap-1">
            <WinIcon />
            <span id="about-title" style={{ fontSize: "11px", fontWeight: "bold" }}>
              Jeremiah Price — User Profile
            </span>
          </div>
          <div className="flex items-center gap-1">
            <div className="win-titlebar-btn" aria-label="Minimize">_</div>
            <div className="win-titlebar-btn" aria-label="Maximize" style={{ fontSize: "8px" }}>
              □
            </div>
            <div
              className="win-titlebar-btn"
              aria-label="Close"
              style={{ fontWeight: "bold", fontSize: "10px" }}
            >
              ✕
            </div>
          </div>
        </div>

        {/* Menu bar */}
        <div className="win-menubar">
          <span className="win-menuitem">File</span>
          <span className="win-menuitem">Edit</span>
          <span className="win-menuitem">View</span>
          <span className="win-menuitem">Help</span>
        </div>

        {/* Window body */}
        <div style={{ background: "#d4d0c8", padding: "16px" }}>

          {/* Info pane with icon */}
          <div
            className="flex gap-3"
            style={{
              borderTop: "2px solid #ffffff",
              borderLeft: "2px solid #ffffff",
              borderBottom: "2px solid #808080",
              borderRight: "2px solid #808080",
              padding: "12px",
              background: "#ffffff",
              marginBottom: "12px",
            }}
          >
            {/* User icon placeholder */}
            <div
              style={{
                width: 48,
                height: 48,
                background: "#000080",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" width="32" height="32" fill="#ffffff">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
            </div>

            <div>
              <div
                style={{
                  fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#000080",
                  letterSpacing: "1px",
                }}
              >
                JEREMIAH PRICE
              </div>
              <div
                style={{
                  fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                  fontSize: "11px",
                  color: "#000000",
                  marginTop: "2px",
                }}
              >
                Cybersecurity Practitioner &bull; Solo Builder &bull; Veteran
              </div>
              <div
                style={{
                  fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                  fontSize: "10px",
                  color: "#808080",
                  marginTop: "2px",
                  fontStyle: "italic",
                }}
              >
                CEO, Foxx Dev &mdash; Building for the future since 2000
              </div>
            </div>
          </div>

          {/* Certifications group box */}
          <fieldset
            className="win-groupbox"
            style={{ marginBottom: "12px" }}
          >
            <legend>Certifications &amp; Clearances</legend>
            <div className="flex flex-wrap gap-2" style={{ padding: "4px 0" }}>
              {certBadges.map((cert) => (
                <span
                  key={cert}
                  style={{
                    fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                    fontSize: "11px",
                    background: "#d4d0c8",
                    borderTop: "2px solid #ffffff",
                    borderLeft: "2px solid #ffffff",
                    borderBottom: "2px solid #808080",
                    borderRight: "2px solid #808080",
                    padding: "2px 8px",
                    fontWeight: "bold",
                  }}
                >
                  {cert}
                </span>
              ))}
            </div>
          </fieldset>

          {/* Scrolling marquee */}
          <div
            style={{
              borderTop: "1px solid #808080",
              borderLeft: "1px solid #808080",
              borderBottom: "1px solid #ffffff",
              borderRight: "1px solid #ffffff",
              background: "#000000",
              color: "#00ff00",
              fontFamily: "Courier New, monospace",
              fontSize: "11px",
              padding: "3px 6px",
              overflow: "hidden",
              marginBottom: "12px",
              height: "22px",
            }}
          >
            <marquee scrollamount="3">
              *** WELCOME TO FOXXDEV.COM *** CISSP Certified *** CISM *** TS/SCI Clearance *** US Army 11B SSG (Ret.) *** Securing the digital frontier since Y2K *** UNDER CONSTRUCTION *** Best viewed in Internet Explorer 6.0 ***
            </marquee>
          </div>

          {/* Social links as buttons */}
          <div style={{ marginBottom: "8px" }}>
            <div
              style={{
                fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                fontSize: "11px",
                fontWeight: "bold",
                marginBottom: "6px",
              }}
            >
              Connect:
            </div>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="win-btn flex items-center gap-1"
                  style={{
                    textDecoration: "none",
                    color: "#000000",
                    fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                    fontSize: "11px",
                  }}
                  aria-label={link.label}
                >
                  <link.Icon className="size-3" aria-hidden="true" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* OK / Cancel dialog buttons */}
          <hr className="win-separator" />
          <div className="flex justify-end gap-2" style={{ paddingTop: "8px" }}>
            <a
              href="#projects"
              className="win-btn"
              style={{
                textDecoration: "none",
                color: "#000000",
                fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                fontSize: "11px",
              }}
            >
              View Projects
            </a>
            <a
              href="mailto:jeremiah@foxxdev.com"
              className="win-btn"
              style={{
                textDecoration: "none",
                color: "#000000",
                fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                fontSize: "11px",
              }}
            >
              Contact
            </a>
          </div>
        </div>

        {/* Status bar at bottom of window */}
        <div
          className="win-statusbar flex gap-1"
          aria-label="Status"
        >
          <div className="win-statusbar-panel flex-1">foxxdev.com</div>
          <div className="win-statusbar-panel">Internet Zone</div>
        </div>
      </div>

      {/* Visitor counter — retro flair */}
      <div
        style={{
          marginTop: "16px",
          fontFamily: "Courier New, monospace",
          fontSize: "10px",
          color: "#ffffff",
          textShadow: "1px 1px 0 #000000",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
        aria-hidden="true"
      >
        <span>Visitors:</span>
        {["1", "3", "3", "7"].map((d, i) => (
          <span
            key={i}
            style={{
              display: "inline-block",
              background: "#000000",
              color: "#ff0000",
              fontFamily: "Courier New, monospace",
              fontWeight: "bold",
              fontSize: "14px",
              padding: "1px 4px",
              border: "1px solid #808080",
            }}
          >
            {d}
          </span>
        ))}
        <span
          style={{ color: "#ffff00", fontWeight: "bold" }}
          className="win-blink"
        >
          NEW!
        </span>
      </div>
    </section>
  )
}
