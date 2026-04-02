const projects = [
  {
    name: "Bedrock",
    description:
      "CMMC compliance and cybersecurity tooling for defense contractors.",
    href: "https://foxxcyber.com",
    icon: "shield",
    type: "Application",
    size: "4.2 MB",
    modified: "3/15/2026",
  },
  {
    name: "ModelRailOps",
    description:
      "Operations platform for model railroad enthusiasts.",
    href: "https://modelrailops.com",
    icon: "folder",
    type: "Application",
    size: "2.8 MB",
    modified: "3/28/2026",
  },
]

function FolderIcon() {
  return (
    <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
      <path d="M2 8 Q2 6 4 6 L13 6 L15 9 L28 9 Q30 9 30 11 L30 26 Q30 28 28 28 L4 28 Q2 28 2 26 Z" fill="#ffcc44" stroke="#cc8800" strokeWidth="1" />
      <path d="M2 12 L30 12 L30 26 Q30 28 28 28 L4 28 Q2 28 2 26 Z" fill="#ffdd66" stroke="#cc8800" strokeWidth="1" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
      <path d="M16 3 L28 8 L28 18 Q28 26 16 30 Q4 26 4 18 L4 8 Z" fill="#000080" stroke="#000060" strokeWidth="1" />
      <path d="M16 7 L24 11 L24 18 Q24 23 16 26 Q8 23 8 18 L8 11 Z" fill="#1469ce" />
      <polyline points="11,16 15,20 22,12" stroke="#ffffff" strokeWidth="2.5" fill="none" />
    </svg>
  )
}

function ExplorerHeader({ title }: { title: string }) {
  return (
    <div>
      {/* Title bar */}
      <div className="win-titlebar">
        <div className="flex items-center gap-1">
          <FolderIcon />
          <span style={{ fontSize: "11px", fontWeight: "bold" }}>{title}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="win-titlebar-btn" aria-label="Minimize">_</div>
          <div className="win-titlebar-btn" aria-label="Maximize" style={{ fontSize: "8px" }}>□</div>
          <div className="win-titlebar-btn" aria-label="Close" style={{ fontWeight: "bold", fontSize: "10px" }}>✕</div>
        </div>
      </div>
      {/* Menu bar */}
      <div className="win-menubar">
        <span className="win-menuitem">File</span>
        <span className="win-menuitem">Edit</span>
        <span className="win-menuitem">View</span>
        <span className="win-menuitem">Favorites</span>
        <span className="win-menuitem">Tools</span>
        <span className="win-menuitem">Help</span>
      </div>
    </div>
  )
}

export function Projects() {
  return (
    <section
      id="projects"
      style={{
        background: "#008080",
        padding: "40px 16px 48px",
      }}
      aria-label="Projects"
    >
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>

        {/* Section label — looks like a desktop folder label */}
        <div
          style={{
            fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
            fontSize: "11px",
            fontWeight: "bold",
            color: "#ffffff",
            textShadow: "1px 1px 0 #000000",
            marginBottom: "12px",
            letterSpacing: "1px",
            textTransform: "uppercase",
          }}
        >
          My Projects
        </div>

        {/* Windows Explorer shell window */}
        <div className="win-window">
          <ExplorerHeader title="My Projects — Windows Explorer" />

          {/* Toolbar */}
          <div
            style={{
              background: "#d4d0c8",
              borderBottom: "1px solid #808080",
              padding: "2px 4px",
              display: "flex",
              gap: "4px",
              alignItems: "center",
            }}
          >
            {["Back", "Forward", "Up"].map((btn) => (
              <button
                key={btn}
                className="win-btn"
                style={{ minWidth: 40, padding: "1px 6px", fontSize: "11px" }}
                aria-label={btn}
              >
                {btn}
              </button>
            ))}
            <div className="win-separator" style={{ width: "1px", height: "18px", borderTop: "none", borderLeft: "1px solid #808080", borderRight: "1px solid #ffffff", margin: "0 4px" }} />
            <div
              style={{
                flex: 1,
                background: "#ffffff",
                borderTop: "1px solid #808080",
                borderLeft: "1px solid #808080",
                borderBottom: "1px solid #ffffff",
                borderRight: "1px solid #ffffff",
                height: "20px",
                display: "flex",
                alignItems: "center",
                padding: "0 6px",
                fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                fontSize: "11px",
              }}
              aria-label="Location bar"
            >
              C:\Users\Jeremiah\My Projects
            </div>
          </div>

          {/* Content area: split pane */}
          <div style={{ display: "flex", minHeight: "300px" }}>
            {/* Left panel — file tree */}
            <div
              style={{
                width: "160px",
                borderRight: "1px solid #808080",
                background: "#ffffff",
                padding: "4px",
                fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                fontSize: "11px",
                flexShrink: 0,
              }}
              aria-label="File tree"
            >
              <div style={{ fontWeight: "bold", marginBottom: "4px", color: "#000080" }}>
                Folders
              </div>
              <div style={{ paddingLeft: "8px" }}>
                <div style={{ marginBottom: "2px", display: "flex", alignItems: "center", gap: "4px" }}>
                  <span>+</span>
                  <span>Desktop</span>
                </div>
                <div style={{ paddingLeft: "12px", marginBottom: "2px", display: "flex", alignItems: "center", gap: "4px" }}>
                  <span>-</span>
                  <span style={{ fontWeight: "bold", color: "#000080", textDecoration: "underline" }}>My Projects</span>
                </div>
                {projects.map((p) => (
                  <div
                    key={p.name}
                    style={{
                      paddingLeft: "20px",
                      marginBottom: "2px",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      cursor: "pointer",
                      color: "#000080",
                      textDecoration: "underline",
                    }}
                  >
                    <span style={{ fontSize: "9px" }}>|__</span>
                    <span>{p.name}</span>
                  </div>
                ))}
                <div style={{ marginBottom: "2px", display: "flex", alignItems: "center", gap: "4px" }}>
                  <span>+</span>
                  <span>My Computer</span>
                </div>
                <div style={{ marginBottom: "2px", display: "flex", alignItems: "center", gap: "4px" }}>
                  <span>+</span>
                  <span>Network</span>
                </div>
              </div>
            </div>

            {/* Right panel — file listing */}
            <div
              style={{
                flex: 1,
                background: "#ffffff",
                padding: "4px",
                overflow: "auto",
              }}
            >
              {/* Column headers */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 80px 60px 100px",
                  borderBottom: "1px solid #d4d0c8",
                  paddingBottom: "2px",
                  marginBottom: "4px",
                }}
              >
                {["Name", "Type", "Size", "Modified"].map((col) => (
                  <div
                    key={col}
                    className="win-raised"
                    style={{
                      fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                      fontSize: "11px",
                      padding: "2px 4px",
                      cursor: "pointer",
                      background: "#d4d0c8",
                    }}
                  >
                    {col}
                  </div>
                ))}
              </div>

              {/* File rows */}
              {projects.map((project, idx) => (
                <a
                  key={project.name}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 80px 60px 100px",
                    padding: "6px 4px",
                    textDecoration: "none",
                    color: "#000000",
                    borderBottom: "1px solid #f0f0f0",
                    alignItems: "start",
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.background = "#000080"
                    ;(e.currentTarget as HTMLElement).style.color = "#ffffff"
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.background = "transparent"
                    ;(e.currentTarget as HTMLElement).style.color = "#000000"
                  }}
                  aria-label={`Open ${project.name}`}
                >
                  {/* Name column */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                    {project.icon === "shield" ? <ShieldIcon /> : <FolderIcon />}
                    <div>
                      <div
                        style={{
                          fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                          fontSize: "12px",
                          fontWeight: "bold",
                          textDecoration: "underline",
                        }}
                      >
                        {project.name}
                      </div>
                      <div
                        style={{
                          fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                          fontSize: "10px",
                          color: "inherit",
                          opacity: 0.8,
                          marginTop: "2px",
                        }}
                      >
                        {project.description}
                      </div>
                    </div>
                  </div>
                  {/* Type column */}
                  <div
                    style={{
                      fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                      fontSize: "11px",
                      paddingTop: "2px",
                    }}
                  >
                    {project.type}
                  </div>
                  {/* Size column */}
                  <div
                    style={{
                      fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                      fontSize: "11px",
                      paddingTop: "2px",
                    }}
                  >
                    {project.size}
                  </div>
                  {/* Modified column */}
                  <div
                    style={{
                      fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                      fontSize: "11px",
                      paddingTop: "2px",
                    }}
                  >
                    {project.modified}
                  </div>
                </a>
              ))}

              {/* Empty space with tip */}
              <div
                style={{
                  padding: "16px 8px",
                  fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                  fontSize: "10px",
                  color: "#808080",
                  fontStyle: "italic",
                }}
              >
                Double-click an item to open it. Click a column header to sort.
              </div>
            </div>
          </div>

          {/* Status bar */}
          <div
            className="win-statusbar flex gap-1"
            aria-label="Explorer status bar"
          >
            <div className="win-statusbar-panel" style={{ flex: 2 }}>
              {projects.length} object(s)
            </div>
            <div className="win-statusbar-panel" style={{ flex: 1 }}>
              7.0 MB
            </div>
            <div className="win-statusbar-panel" style={{ flex: 1 }}>
              Internet Zone
            </div>
          </div>
        </div>

        {/* Taskbar shortcut hint */}
        <div
          style={{
            marginTop: "8px",
            fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
            fontSize: "10px",
            color: "#ffffff",
            textShadow: "1px 1px 0 #000000",
            fontStyle: "italic",
          }}
          aria-hidden="true"
        >
          Tip: Double-click to visit project websites
        </div>
      </div>
    </section>
  )
}
