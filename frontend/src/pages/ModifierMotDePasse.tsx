import { useState } from 'react';

import StudentLoggedHeader from '../components/StudentLoggedHeader';
import Footer from '../components/Footer';

import './ModifierMotDePasse.css';

function ModifierMotDePasse() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (newPassword.length < 8) {
      setErrorMessage(
        'Le nouveau mot de passe doit contenir au moins 8 caractères.'
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage(
        'Les deux nouveaux mots de passe ne correspondent pas.'
      );
      return;
    }

    if (currentPassword === newPassword) {
      setErrorMessage(
        'Le nouveau mot de passe doit être différent de l’ancien.'
      );
      return;
    }

    setErrorMessage(
      'La vérification est réussie. La modification doit être connectée au backend.'
    );
  };

  const handleCancel = () => {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setErrorMessage('');
  };

  return (
    <div className="password-page">
      <StudentLoggedHeader />

      <main className="password-main">
        <section className="password-container">
          <h1 className="password-page-title">
            Formulaire de modification du mot de passe
          </h1>

          <form
            className="password-form"
            onSubmit={handleSubmit}
          >
            <div className="password-field">
              <label htmlFor="current-password">
                Mot de passe actuel
              </label>

              <input
                id="current-password"
                type="password"
                value={currentPassword}
                onChange={(event) => {
                  setCurrentPassword(event.target.value);
                  setErrorMessage('');
                }}
                placeholder="Saisissez votre mot de passe actuel"
                autoComplete="current-password"
                required
              />
            </div>

            <div className="password-field">
              <label htmlFor="new-password">
                Nouveau mot de passe
              </label>

              <input
                id="new-password"
                type="password"
                value={newPassword}
                onChange={(event) => {
                  setNewPassword(event.target.value);
                  setErrorMessage('');
                }}
                placeholder="Saisissez votre nouveau mot de passe"
                autoComplete="new-password"
                required
              />
            </div>

            <div className="password-field">
              <label htmlFor="confirm-password">
                Confirmer le nouveau mot de passe
              </label>

              <input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  setErrorMessage('');
                }}
                placeholder="Confirmez votre nouveau mot de passe"
                autoComplete="new-password"
                required
              />
            </div>

            <p className="password-security-info">
              Votre nouveau mot de passe doit respecter les règles de sécurité.
            </p>

            {errorMessage && (
              <p
                className="password-message"
                role="status"
              >
                {errorMessage}
              </p>
            )}

            <div className="password-form-actions">
              <button
                className="password-submit-button"
                type="submit"
              >
                Modifier mon mot de passe
              </button>

              <button
                className="password-cancel-button"
                type="button"
                onClick={handleCancel}
              >
                Annuler
              </button>
            </div>
          </form>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ModifierMotDePasse;