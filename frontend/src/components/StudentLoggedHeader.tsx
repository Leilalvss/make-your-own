
import { useState } from 'react';
import './StudentLoggedHeader.css';

function StudentLoggedHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="logged-navbar">
      <a
        className="logged-logo"
        href="#accueil"
        aria-label="CodeLearnWay, accueil"
      >
        <span className="logged-logo-icon" aria-hidden="true">
          &lt;/&gt;
        </span>

        <span className="logged-logo-wordmark">
          <span className="logged-logo-code">Code</span>
          <span className="logged-logo-learn">Learn</span>
          <span className="logged-logo-way">Way</span>
        </span>
      </a>

      <button
        className="logged-menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={menuOpen}
        aria-controls="logged-header-menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <div
        className={`logged-header-menu ${menuOpen ? 'is-open' : ''}`}
        id="logged-header-menu"
      >
        <nav
          className="logged-navigation"
          aria-label="Navigation principale"
        >
          <a
            className="logged-nav-link"
            href="#dashboard"
            onClick={closeMenu}
          >
            Dashboard
          </a>

          <a
            className="logged-nav-link"
            href="#parcours"
            onClick={closeMenu}
          >
            Parcours
          </a>

          <a
            className="logged-nav-link"
            href="#mon-profil"
            onClick={closeMenu}
          >
            Mon profil
          </a>
        </nav>

        <div className="logged-header-actions">
          <a
            className="logged-logout-button"
            href="#deconnexion"
            onClick={closeMenu}
          >
            Déconnexion
          </a>
        </div>
      </div>
    </header>
  );
}

export default StudentLoggedHeader;