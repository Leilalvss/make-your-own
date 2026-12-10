import { useState, type FormEvent } from 'react';
import StudentInscriptionHeader from '../components/StudentInscriptionHeader';
import Footer from '../components/Footer';
import './Inscription.css';

function Inscription() {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password.length < 8) {
      setMessage(
        'Le mot de passe doit contenir au moins 8 caractères.'
      );
      return;
    }

    if (password !== confirmPassword) {
      setMessage(
        'Les deux mots de passe ne correspondent pas.'
      );
      return;
    }

    setMessage(
      'Le formulaire est valide. La création du compte doit être connectée au backend.'
    );
  };

  return (
    <div className="inscription-page">
      <StudentInscriptionHeader />

      <main className="inscription-main">
        <section className="inscription-container">

          <div className="inscription-heading">
            <h1>Créer un compte</h1>
            <p>
              Rejoignez CodeLearnWay et commencez à apprendre à coder.
            </p>
          </div>

          <form
            className="inscription-form"
            onSubmit={handleSubmit}
          >
            <div className="inscription-field">
              <label htmlFor="nom">Nom :</label>
              <input
                id="nom"
                type="text"
                placeholder="Nom"
                value={nom}
                onChange={(event) => {
                  setNom(event.target.value);
                  setMessage('');
                }}
                autoComplete="family-name"
                required
              />
            </div>

            <div className="inscription-field">
              <label htmlFor="prenom">Prénom :</label>
              <input
                id="prenom"
                type="text"
                placeholder="Prénom"
                value={prenom}
                onChange={(event) => {
                  setPrenom(event.target.value);
                  setMessage('');
                }}
                autoComplete="given-name"
                required
              />
            </div>

            <div className="inscription-field">
              <label htmlFor="email">E-mail :</label>
              <input
                id="email"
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

            <div className="inscription-field">
              <label htmlFor="password">Mot de passe :</label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setMessage('');
                }}
                autoComplete="new-password"
                required
              />
            </div>

            <div className="inscription-field">
              <label htmlFor="confirm-password">
                Confirmer le mot de passe :
              </label>
              <input
                id="confirm-password"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  setMessage('');
                }}
                autoComplete="new-password"
                required
              />
            </div>

            {message && (
              <p
                className="inscription-message"
                role="status"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="inscription-submit-button"
            >
              Créer mon compte
            </button>

            <p className="inscription-login-text">
              Déjà un compte ?
              {' '}
              <a href="/connexion">Connexion</a>
            </p>
          </form>

        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Inscription;