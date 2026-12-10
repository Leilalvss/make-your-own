
import { useState } from 'react';
import './Header.css';
import { Link } from 'react-router-dom';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <Link
        className="logo"
        to="/"
        aria-label="CodeLearnWay, accueil"
      >
        <span className="logo-icon" aria-hidden="true">
          &lt;/&gt;
        </span>

        <span className="logo-wordmark">
          <span className="logo-code">Code</span>
          <span className="logo-learn">Learn</span>
          <span className="logo-way">Way</span>
        </span>
      </Link>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={menuOpen}
        aria-controls="header-menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <div
        className={`header-menu ${menuOpen ? 'is-open' : ''}`}
        id="header-menu"
      >
        <nav
          className="navigation"
          aria-label="Navigation principale"
        >
          <a
            className="nav-link"
            href="#parcours"
            onClick={() => setMenuOpen(false)}
          >
            Parcours
          </a>

          <a
            className="nav-link"
            href="#a-propos"
            onClick={() => setMenuOpen(false)}
          >
            À propos
          </a>
        </nav>

        <div className="header-actions">
          <Link
            className="signup-button"
            to="/register"
            onClick={() => setMenuOpen(false)}
          >
            Inscription
          </Link>

          <a
            className="login-button"
            href="#connexion"
            onClick={() => setMenuOpen(false)}
          >
            Connexion
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
