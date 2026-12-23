import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function AProposHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <Link
        className="logo"
        to="/"
        aria-label="CodeLearnWay, accueil"
        onClick={closeMenu}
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
        aria-controls="apropos-header-menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <div
        className={`header-menu ${menuOpen ? 'is-open' : ''}`}
        id="apropos-header-menu"
      >
        <nav
          className="navigation"
          aria-label="Navigation principale"
        >
          <Link
            className="nav-link"
            to="/"
            onClick={closeMenu}
          >
            Accueil
          </Link>

          <Link
            className="nav-link"
            to="/parcours"
            onClick={closeMenu}
          >
            Parcours
          </Link>

          <Link
            className="login-button"
            to="/connexion"
            onClick={closeMenu}
          >
            Connexion
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default AProposHeader;