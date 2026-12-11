import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './AdministrationHeader.css';

function AdministrationHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="admin-navbar">
      <div className="admin-header-container">
        <a
          href="/"
          className="admin-logo"
          aria-label="CodeLearnWay, accueil"
          onClick={closeMenu}
        >
          <span className="admin-logo-icon">&lt;/&gt;</span>

          <span className="admin-logo-wordmark">
            <span className="admin-logo-code">Code</span>
            <span className="admin-logo-learn">Learn</span>
            <span className="admin-logo-way">Way</span>
          </span>
        </a>

        <button
          className="admin-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`admin-header-menu ${menuOpen ? 'is-open' : ''}`}>
          <nav className="admin-navigation" aria-label="Navigation principale">
            <a href="/dashboard" onClick={closeMenu}>Dashboard</a>
            <a href="/parcours" onClick={closeMenu}>Parcours</a>
            <a href="/mon-profil" onClick={closeMenu}>Mon profil</a>
            <a
              href="/administration"
              className="admin-nav-active"
              onClick={closeMenu}
            >
              Administration
            </a>
            <a
              href="/connexion"
              className="admin-logout-link"
              onClick={closeMenu}
            >
              Déconnexion
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default AdministrationHeader;