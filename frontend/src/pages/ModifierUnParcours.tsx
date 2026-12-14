import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

import AdministrationHeader from '../components/AdministrationHeader';
import Footer from '../components/Footer';

import './ModifierUnParcours.css';

function ModifierUnParcours() {
  const [nomParcours, setNomParcours] = useState('JavaScript débutant');

  const [description, setDescription] = useState(
    'Apprenez les bases du langage JavaScript.'
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Le formulaire sera connecté au backend ultérieurement.
    console.log({
      nomParcours,
      description,
    });
  };

  const handleCancel = () => {
    window.location.href = '/administration/parcours';
  };

  return (
    <div className="modifier-parcours-page">
      <AdministrationHeader />

      <main className="modifier-parcours-main">
        <section className="modifier-parcours-container">

          {/* En-tête de la page */}
          <div className="modifier-parcours-heading">
            <h1>Modifier un parcours</h1>

            <p>
              Modifiez les informations de ce parcours.
            </p>

            <a
              href="/administration/parcours"
              className="modifier-parcours-back"
            >
              <ArrowLeft size={18} />
              <span>Retour aux parcours</span>
            </a>
          </div>

          {/* Formulaire de modification */}
          <form
            className="modifier-parcours-form"
            onSubmit={handleSubmit}
          >
            <div className="modifier-parcours-field">
              <label htmlFor="nomParcours">
                Nom du parcours
              </label>

              <input
                id="nomParcours"
                type="text"
                value={nomParcours}
                onChange={(event) =>
                  setNomParcours(event.target.value)
                }
                required
              />
            </div>

            <div className="modifier-parcours-field">
              <label htmlFor="descriptionParcours">
                Description
              </label>

              <textarea
                id="descriptionParcours"
                value={description}
                onChange={(event) =>
                  setDescription(event.target.value)
                }
                required
              />
            </div>

            {/* Actions */}
            <div className="modifier-parcours-actions">
              <button
                type="submit"
                className="modifier-parcours-submit"
              >
                Enregistrer les modifications
              </button>

              <button
                type="button"
                className="modifier-parcours-cancel"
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

export default ModifierUnParcours;