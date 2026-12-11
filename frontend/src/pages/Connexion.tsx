import { useState, type FormEvent } from 'react';
import StudentInscriptionHeader from '../components/StudentInscriptionHeader';
import Footer from '../components/Footer';
import './Connexion.css';

function Connexion() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      setMessage('Veuillez remplir tous les champs.');
      return;
    }

    setMessage(
      'Le formulaire est valide. La connexion doit être connectée au backend.'
    );
  };

  return (
    <div className="connexion-page">
      <StudentInscriptionHeader />

      <main className="connexion-main">
        <section className="connexion-container">

          <div className="connexion-heading">
            <h1>Connexion</h1>
          </div>

          <form
            className="connexion-form"
            onSubmit={handleSubmit}
          >
            <div className="connexion-field">
              <label htmlFor="connexion-email">
                E-mail:
              </label>

              <input
                id="connexion-email"
                type="email"
                placeholder="votre@email.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage('');
                }}
                autoComplete="email"
                required
              />
            </div>

            <div className="connexion-field">
              <label htmlFor="connexion-password">
                Mot de passe:
              </label>

              <input
                id="connexion-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setMessage('');
                }}
                autoComplete="current-password"
                required
              />
            </div>

            <div className="connexion-forgot-password">
              <a href="/mot-de-passe-oublie">
                Mot de passe oublié ?
              </a>
            </div>

            {message && (
              <p
                className="connexion-message"
                role="status"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="connexion-submit-button"
            >
              Se connecter
            </button>

            <p className="connexion-register-text">
              Pas encore de compte ?
              {' '}
              <a href="/inscription">Inscription</a>
            </p>
          </form>

        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Connexion;