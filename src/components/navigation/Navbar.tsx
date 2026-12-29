import { useState } from "react";
import { Menu, Shield, X } from "lucide-react";
import { Link } from "react-router";
import ThemeSwitcher from "../ui/ThemeSwitcher";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <Shield size={16} />
          </span>
          <span className="brand-name">Biozid Bhuiyan Tonoy</span>
        </Link>

        <nav
          className={`nav-links ${open ? "nav-open" : ""}`}
          aria-label="Primary navigation"
        >
          <a href="/#about" onClick={closeMenu}>
            About
          </a>
          <a href="/#experience" onClick={closeMenu}>
            Experience
          </a>
          <a href="/#expertise" onClick={closeMenu}>
            Expertise
          </a>
          <a href="/#projects" onClick={closeMenu}>
            Projects
          </a>
          <a href="/#journal" onClick={closeMenu}>
            Journal
          </a>
          <a href="/#contact" onClick={closeMenu}>
            Contact
          </a>

          <div className="nav-theme-mobile">
            <span className="nav-theme-label">Theme</span>
            <ThemeSwitcher onSelect={closeMenu} />
          </div>
        </nav>

        <div className="navbar-actions">
          <div className="nav-theme-desktop">
            <ThemeSwitcher compact />
          </div>

          <button
            type="button"
            className="menu-button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
