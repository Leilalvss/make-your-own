import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './StudentInscriptionHeader.css';

function StudentInscriptionHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="inscription-navbar">
      <div className="inscription-header-container">

        <a
          href="/"
          className="inscription-logo"
          aria-label="CodeLearnWay, accueil"
          onClick={closeMenu}
        >
          <span className="inscription-logo-icon">
            &lt;/&gt;
          </span>

          <span className="inscription-logo-wordmark">
            <span className="inscription-logo-code">Code</span>
            <span className="inscription-logo-learn">Learn</span>
            <span className="inscription-logo-way">Way</span>
          </span>
        </a>

        <button
          className="inscription-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div
          className={`inscription-header-menu ${
            menuOpen ? 'is-open' : ''
          }`}
        >
          <nav className="inscription-navigation">
            <a href="/" onClick={closeMenu}>Accueil</a>
            <a href="/a-propos" onClick={closeMenu}>À propos</a>
            <a href="/parcours" onClick={closeMenu}>Parcours</a>
            <a
              href="/connexion"
              className="inscription-login-link"
              onClick={closeMenu}
            >
              Connexion
            </a>
          </nav>
        </div>

      </div>
    </header>
  );
}

export default StudentInscriptionHeader;