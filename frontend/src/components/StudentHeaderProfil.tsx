import { useState } from "react";
import { Menu, X } from "lucide-react";
import "./StudentHeaderProfil.css";

function StudentHeaderProfil() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="student-profile-header">
      {/* Logo */}
      <a
        className="profile-header-logo"
        href="/"
        aria-label="CodeLearnWay, accueil"
      >
        <span className="profile-logo-icon" aria-hidden="true">
          &lt;/&gt;
        </span>

        <span className="profile-logo-wordmark">
          <span className="profile-logo-code">Code</span>
          <span className="profile-logo-learn">Learn</span>
          <span className="profile-logo-way">Way</span>
        </span>
      </a>

      {/* Mobile menu button */}
      <button
        className="profile-menu-toggle"
        type="button"
        aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={menuOpen}
        aria-controls="profile-header-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      {/* Navigation */}
      <nav
        className={`profile-header-navigation ${
          menuOpen ? "is-open" : ""
        }`}
        id="profile-header-navigation"
        aria-label="Navigation étudiant"
      >
        <a
          href="/dashboard"
          className="profile-nav-link"
          onClick={closeMenu}
        >
          Dashboard
        </a>

        <a
          href="/parcours"
          className="profile-nav-link"
          onClick={closeMenu}
        >
          Parcours
        </a>

        <a
          href="/"
          className="profile-logout-link"
          onClick={closeMenu}
        >
          Déconnexion
        </a>
      </nav>
    </header>
  );
}

export default StudentHeaderProfil;