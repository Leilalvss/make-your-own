import { useState } from "react";
import {
  UserRound,
  LockKeyhole,
  ArrowRight,
  Save,
  CheckCircle2,
} from "lucide-react";

import StudentHeaderProfil from "../components/StudentHeaderProfil";
import Footer from "../components/Footer";
import "./MonProfil.css";

function MonProfil() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [showProfileMessage, setShowProfileMessage] = useState(false);

  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const handleProfileSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setShowProfileMessage(true);
  };

  const handlePasswordSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (newPassword !== confirmPassword) {
      setPasswordMessage("Les mots de passe ne correspondent pas.");
      return;
    }

    setPasswordMessage(
      "La modification du mot de passe sera disponible après la connexion au backend."
    );
  };

  return (
    <div className="profile-page">
      <StudentHeaderProfil />

      <main className="profile-main">
        {/* Zone 2 - Informations personnelles */}
        <section className="profile-section">
          <div className="profile-section-heading">
            <h1>Mon profil</h1>
            <p>
              Consultez et modifiez vos informations personnelles.
            </p>
          </div>

          <div className="profile-card">
            <div className="profile-user-info">
              <div className="profile-avatar">
                <UserRound size={27} strokeWidth={1.8} />
              </div>

              <div>
                <h2>Profil utilisateur</h2>
                <p>Membre depuis : 22/10/2026</p>
              </div>
            </div>

            <form
              className="profile-form"
              onSubmit={handleProfileSubmit}
            >
              <div className="profile-field">
                <label htmlFor="lastName">Nom :</label>
                <input
                  id="lastName"
                  type="text"
                  placeholder="Nom"
                  value={lastName}
                  onChange={(event) => {
                    setLastName(event.target.value);
                    setShowProfileMessage(false);
                  }}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="firstName">Prénom :</label>
                <input
                  id="firstName"
                  type="text"
                  placeholder="Prénom"
                  value={firstName}
                  onChange={(event) => {
                    setFirstName(event.target.value);
                    setShowProfileMessage(false);
                  }}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="email">E-mail :</label>
                <input
                  id="email"
                  type="email"
                  placeholder="votre@email.com"
                  value="votre@email.com"
                  readOnly
                />
              </div>

              <p className="profile-email-note">
                L'adresse e-mail est affichée en lecture seule dans cette version.
              </p>

              {showProfileMessage && (
                <div className="profile-feedback">
                  <CheckCircle2 size={17} />
                  Modifications prises en compte dans cette démonstration.
                </div>
              )}

              <div className="profile-form-action">
                <button type="submit" className="profile-save-button">
                  <Save size={16} />
                  Enregistrer les modifications
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Zone 3 - Sécurité du compte */}
        <section className="security-section">
          <div className="security-card">
            <div className="security-info">
              <div className="security-icon">
                <LockKeyhole size={23} strokeWidth={1.8} />
              </div>

              <div>
                <h2>Mot de passe</h2>
                <p>
                  Modifiez votre mot de passe pour sécuriser votre compte.
                </p>
              </div>
            </div>

            <button
              type="button"
              className="password-toggle-button"
              onClick={() => {
                setShowPasswordForm(!showPasswordForm);
                setPasswordMessage("");
              }}
            >
              {showPasswordForm
                ? "Fermer"
                : "Modifier mon mot de passe"}
              <ArrowRight size={17} />
            </button>

            {showPasswordForm && (
              <form
                className="password-form"
                onSubmit={handlePasswordSubmit}
              >
                <div className="profile-field">
                  <label htmlFor="currentPassword">
                    Mot de passe actuel :
                  </label>
                  <input
                    id="currentPassword"
                    type="password"
                    placeholder="Mot de passe actuel"
                    value={currentPassword}
                    onChange={(event) =>
                      setCurrentPassword(event.target.value)
                    }
                    required
                  />
                </div>

                <div className="profile-field">
                  <label htmlFor="newPassword">
                    Nouveau mot de passe :
                  </label>
                  <input
                    id="newPassword"
                    type="password"
                    placeholder="Nouveau mot de passe"
                    value={newPassword}
                    onChange={(event) =>
                      setNewPassword(event.target.value)
                    }
                    required
                  />
                </div>

                <div className="profile-field">
                  <label htmlFor="confirmPassword">
                    Confirmer le mot de passe :
                  </label>
                  <input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirmer le mot de passe"
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(event.target.value)
                    }
                    required
                  />
                </div>

                {passwordMessage && (
                  <p className="password-feedback">
                    {passwordMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="profile-save-button"
                >
                  Enregistrer
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default MonProfil;