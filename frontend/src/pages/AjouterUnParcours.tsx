import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

import AdministrationHeader from '../components/AdministrationHeader';
import Footer from '../components/Footer';

import './AjouterUnParcours.css';

function AjouterUnParcours() {
  const [nomParcours, setNomParcours] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Le formulaire sera connecté au backend ultérieurement.
    console.log({
      nomParcours,
      description,
    });
  };

  const handleCancel = () => {
    setNomParcours('');
    setDescription('');
  };

  return (
    <div className="ajouter-parcours-page">
      <AdministrationHeader />

      <main className="ajouter-parcours-main">
        <section className="ajouter-parcours-container">

          {/* En-tête de la page */}
          <div className="ajouter-parcours-heading">
            <h1>Ajouter un parcours</h1>

            <p>
              Créez un nouveau parcours de formation.
            </p>

            <a
              href="/administration/parcours"
              className="ajouter-parcours-back"
            >
              <ArrowLeft size={18} />
              <span>Retour aux parcours</span>
            </a>
          </div>

          {/* Formulaire */}
          <form
            className="ajouter-parcours-form"
            onSubmit={handleSubmit}
          >
            <div className="ajouter-parcours-field">
              <label htmlFor="nomParcours">
                Nom du parcours
              </label>

              <input
                id="nomParcours"
                type="text"
                placeholder="Ex. : JavaScript débutant"
                value={nomParcours}
                onChange={(event) =>
                  setNomParcours(event.target.value)
                }
                required
              />
            </div>

            <div className="ajouter-parcours-field">
              <label htmlFor="descriptionParcours">
                Description
              </label>

              <textarea
                id="descriptionParcours"
                placeholder="Décrivez le parcours de formation..."
                value={description}
                onChange={(event) =>
                  setDescription(event.target.value)
                }
                required
              />
            </div>

            {/* Actions */}
            <div className="ajouter-parcours-actions">
              <button
                type="submit"
                className="ajouter-parcours-submit"
              >
                Enregistrer
              </button>

              <button
                type="button"
                className="ajouter-parcours-cancel"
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

export default AjouterUnParcours;