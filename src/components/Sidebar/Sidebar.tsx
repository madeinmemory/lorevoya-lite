// IMPORTS

import "./Sidebar.css";
import { useState } from "react";
import { Folder, Settings, Menu, X } from "lucide-react";

function Sidebar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <h2>
            Lorevoya<span className="brand-badge"> Lite</span>
          </h2>
          <p className="brand-subtitle">Localization Workspace</p>
        </div>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <nav className={menuOpen ? "sidebar-nav open" : "sidebar-nav"}>
        <button className="projects-button nav-button">
          <Folder size={18} />
          Projects
        </button>
        <button className="settings-button nav-button">
          <Settings size={18} />
          Settings
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;
