export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{ background: "#008080", paddingBottom: "8px" }}
      aria-label="Site footer"
    >
      {/* Under construction banner */}
      <div
        style={{
          background: "#ffff00",
          borderTop: "2px solid #cccc00",
          borderBottom: "2px solid #cccc00",
          padding: "4px 0",
          overflow: "hidden",
        }}
        aria-hidden="true"
      >
        <marquee scrollamount="4" style={{ fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif", fontSize: "11px", fontWeight: "bold", color: "#000000" }}>
          &nbsp;&nbsp;&nbsp;
          [UNDER CONSTRUCTION] &nbsp;|&nbsp;
          This site is best viewed with Internet Explorer 6.0 at 800x600 resolution &nbsp;|&nbsp;
          Copyright &copy; {year} Foxx Dev &nbsp;|&nbsp;
          All rights reserved &nbsp;|&nbsp;
          No frames. No Flash. Pure HTML. &nbsp;|&nbsp;
          [UNDER CONSTRUCTION] &nbsp;|&nbsp;
          Powered by Windows 2000 Professional &nbsp;|&nbsp;
          &nbsp;&nbsp;&nbsp;
        </marquee>
      </div>

      {/* Classic Windows taskbar at the bottom */}
      <div
        className="win-taskbar"
        style={{
          background: "#d4d0c8",
          borderTop: "2px solid #ffffff",
          height: "28px",
          display: "flex",
          alignItems: "center",
          gap: "4px",
          padding: "0 4px",
          position: "relative",
        }}
        aria-label="Taskbar"
      >
        {/* Start button */}
        <button
          className="win-start-btn"
          aria-label="Start"
          type="button"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <rect x="0" y="0" width="6" height="6" fill="#f00" />
            <rect x="8" y="0" width="6" height="6" fill="#0f0" />
            <rect x="0" y="8" width="6" height="6" fill="#00f" />
            <rect x="8" y="8" width="6" height="6" fill="#ff0" />
          </svg>
          Start
        </button>

        {/* Separator */}
        <div
          style={{
            width: "1px",
            height: "18px",
            borderLeft: "1px solid #808080",
            borderRight: "1px solid #ffffff",
            margin: "0 2px",
          }}
          aria-hidden="true"
        />

        {/* Active window buttons */}
        <div
          style={{
            fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
            fontSize: "11px",
            background: "#d4d0c8",
            borderTop: "2px solid #808080",
            borderLeft: "2px solid #808080",
            borderBottom: "2px solid #ffffff",
            borderRight: "2px solid #ffffff",
            padding: "2px 8px",
            height: "22px",
            display: "flex",
            alignItems: "center",
            gap: "4px",
            minWidth: "140px",
          }}
        >
          <svg viewBox="0 0 14 14" width="12" height="12" aria-hidden="true">
            <circle cx="7" cy="7" r="6" fill="#1469ce" />
            <text x="7" y="10.5" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="serif">e</text>
          </svg>
          foxxdev.com — Internet Explorer
        </div>

        {/* System tray */}
        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            gap: "4px",
            borderTop: "1px solid #808080",
            borderLeft: "1px solid #808080",
            borderBottom: "1px solid #ffffff",
            borderRight: "1px solid #ffffff",
            padding: "1px 6px",
            height: "22px",
            background: "#d4d0c8",
          }}
          aria-label="System tray"
        >
          {/* Volume icon */}
          <svg viewBox="0 0 16 16" width="14" height="14" aria-label="Volume" aria-hidden="true">
            <path d="M3 5 L6 5 L10 2 L10 14 L6 11 L3 11 Z" fill="#000000" />
            <path d="M11 5 Q13 8 11 11" stroke="#000000" strokeWidth="1" fill="none" />
            <path d="M12 3 Q16 8 12 13" stroke="#000000" strokeWidth="1" fill="none" />
          </svg>
          {/* Network icon */}
          <svg viewBox="0 0 16 16" width="14" height="14" aria-label="Network" aria-hidden="true">
            <rect x="1" y="3" width="6" height="5" fill="#d4d0c8" stroke="#000" strokeWidth="1" />
            <rect x="1" y="4" width="6" height="3" fill="#1469ce" />
            <rect x="9" y="3" width="6" height="5" fill="#d4d0c8" stroke="#000" strokeWidth="1" />
            <rect x="9" y="4" width="6" height="3" fill="#1469ce" />
            <line x1="4" y1="8" x2="4" y2="11" stroke="#000" strokeWidth="1" />
            <line x1="12" y1="8" x2="12" y2="11" stroke="#000" strokeWidth="1" />
            <line x1="4" y1="11" x2="12" y2="11" stroke="#000" strokeWidth="1" />
          </svg>
          <span
            style={{
              fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
              fontSize: "11px",
            }}
          >
            {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>
      </div>

      {/* Copyright line below taskbar */}
      <div
        style={{
          fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
          fontSize: "10px",
          color: "#ffffff",
          textShadow: "1px 1px 0 #000000",
          textAlign: "center",
          padding: "4px",
        }}
      >
        &copy; {year} Foxx Dev &mdash; Jeremiah Price &mdash;{" "}
        <span style={{ color: "#ffff99" }}>Microsoft Windows 2000 Professional</span>
        {" "}&mdash; 5.00.2195 Service Pack 4
      </div>
    </footer>
  )
}
