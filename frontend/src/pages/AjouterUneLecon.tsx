import { useState, type FormEvent, type ChangeEvent } from 'react';
import { ArrowLeft } from 'lucide-react';

import AdministrationHeader from '../components/AdministrationHeader';
import Footer from '../components/Footer';

import './AjouterUneLecon.css';

interface LeconFormData {
  parcours: string;
  titre: string;
  description: string;
  contenu: string;
  ordre: number;
}

function AjouterUneLecon() {
  const [formData, setFormData] = useState<LeconFormData>({
    parcours: 'JavaScript débutant',
    titre: '',
    description: '',
    contenu: '',
    ordre: 1,
  });

  // Gestion des changements dans le formulaire
  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: name === 'ordre' ? Number(value) : value,
    }));
  };

  // Enregistrement de la leçon
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    console.log('Nouvelle leçon :', formData);
  };

  // Annulation
  const handleCancel = () => {
    window.history.back();
  };

  return (
    <div className="ajouter-lecon-page">

      <AdministrationHeader />

      <main className="ajouter-lecon-main">

        {/* =========================================
            CARD PRINCIPAL
        ========================================= */}

        <section className="ajouter-lecon-container-card">

          {/* Titre et description */}

          <div className="ajouter-lecon-heading">
            <h1>Ajouter une leçon</h1>

            <p>
              Ajoutez une nouvelle leçon à un parcours de formation.
            </p>
          </div>

          {/* Retour aux leçons */}

          <button
            type="button"
            className="retour-lecons-button"
            onClick={handleCancel}
          >
            <ArrowLeft size={17} />
            Retour aux leçons
          </button>

          {/* =========================================
              CARD FORMULAIRE
          ========================================= */}

          <section className="ajouter-lecon-form-card">

            <form
              className="ajouter-lecon-form"
              onSubmit={handleSubmit}
            >

              {/* Parcours de formation */}

              <div className="form-group">
                <label htmlFor="parcours">
                  Parcours de formation
                </label>

                <select
                  id="parcours"
                  name="parcours"
                  value={formData.parcours}
                  onChange={handleChange}
                  required
                >
                  <option value="JavaScript débutant">
                    JavaScript débutant
                  </option>

                  <option value="HTML/CSS">
                    HTML/CSS
                  </option>

                  <option value="Git/GitHub">
                    Git/GitHub
                  </option>

                  <option value="Python débutant">
                    Python débutant
                  </option>
                </select>
              </div>

              {/* Titre de la leçon */}

              <div className="form-group">
                <label htmlFor="titre">
                  Titre de la leçon
                </label>

                <input
                  type="text"
                  id="titre"
                  name="titre"
                  placeholder="Ex. : Les variables"
                  value={formData.titre}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Description */}

              <div className="form-group">
                <label htmlFor="description">
                  Description
                </label>

                <input
                  type="text"
                  id="description"
                  name="description"
                  placeholder="Décrivez brièvement le contenu de cette leçon..."
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Contenu pédagogique */}

              <div className="form-group">
                <label htmlFor="contenu">
                  Contenu pédagogique
                </label>

                <textarea
                  id="contenu"
                  name="contenu"
                  placeholder="Saisissez l'explication, les exemples et le code de la leçon..."
                  value={formData.contenu}
                  onChange={handleChange}
                  rows={3}
                  required
                />
              </div>

              {/* Ordre de la leçon */}

              <div className="form-group">
                <label htmlFor="ordre">
                  Ordre de la leçon
                </label>

                <input
                  type="number"
                  id="ordre"
                  name="ordre"
                  min="1"
                  value={formData.ordre}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Boutons d'action */}

              <div className="ajouter-lecon-actions">

                <button
                  type="submit"
                  className="btn-enregistrer-lecon"
                >
                  Enregistrer la leçon
                </button>

                <button
                  type="button"
                  className="btn-annuler-lecon"
                  onClick={handleCancel}
                >
                  Annuler
                </button>

              </div>

            </form>

          </section>

        </section>

      </main>

      <Footer />

    </div>
  );
}

export default AjouterUneLecon;