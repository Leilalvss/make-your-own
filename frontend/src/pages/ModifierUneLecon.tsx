import { useState, type ChangeEvent, type FormEvent } from 'react';

import AdministrationHeader from '../components/AdministrationHeader';
import Footer from '../components/Footer';

import './ModifierUneLecon.css';

export interface LeconFormData {
  parcours: string;
  titre: string;
  description: string;
  contenu: string;
  code: string;
  ordre: number;
}

interface ModifierUneLeconProps {
  initialData?: LeconFormData;
  onSave?: (data: LeconFormData) => void;
  onCancel?: () => void;
}

const defaultData: LeconFormData = {
  parcours: 'JavaScript débutant',
  titre: '',
  description: '',
  contenu: '',
  code: 'let prenom = "Marie";\nconsole.log(prenom);',
  ordre: 1,
};

function ModifierUneLecon({
  initialData = defaultData,
  onSave,
  onCancel,
}: ModifierUneLeconProps) {
  const [formData, setFormData] = useState<LeconFormData>(initialData);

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (onSave) {
      onSave(formData);
    } else {
      console.log('Leçon modifiée :', formData);
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      window.history.back();
    }
  };

  return (
    <div className="modifier-lecon-page">
      <AdministrationHeader />

      <main className="modifier-lecon-main">
        {/* CARTE EXTÉRIEURE */}
        <section className="modifier-lecon-container">

          <div className="modifier-lecon-heading">
            <h1>Modifier une leçon</h1>
            <p>
              Modifiez les informations et le contenu pédagogique de cette
              leçon.
            </p>
          </div>

          <button
            type="button"
            className="modifier-lecon-back"
            onClick={handleCancel}
          >
            <span>←</span>
            Retour aux leçons
          </button>

          {/* CARTE INTÉRIEURE */}
          <div className="modifier-lecon-form-card">
            <form
              className="modifier-lecon-form"
              onSubmit={handleSubmit}
            >
              <div className="modifier-lecon-field">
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
                  <option value="HTML / CSS">HTML / CSS</option>
                  <option value="Git / GitHub">Git / GitHub</option>
                  <option value="Python débutant">
                    Python débutant
                  </option>
                </select>
              </div>

              <div className="modifier-lecon-field">
                <label htmlFor="titre">Titre de la leçon</label>

                <input
                  id="titre"
                  name="titre"
                  type="text"
                  value={formData.titre}
                  onChange={handleChange}
                  placeholder="Ex. : Les variables"
                  required
                />
              </div>

              <div className="modifier-lecon-field">
                <label htmlFor="description">Description</label>

                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Décrivez brièvement le contenu de cette leçon..."
                  rows={3}
                  required
                />
              </div>

              <div className="modifier-lecon-field">
                <label htmlFor="contenu">Contenu pédagogique</label>

                <textarea
                  id="contenu"
                  name="contenu"
                  value={formData.contenu}
                  onChange={handleChange}
                  placeholder="Comprendre le rôle des variables et apprendre à déclarer une variable en JavaScript..."
                  rows={4}
                  required
                />
              </div>

              <div className="modifier-lecon-field">
                <label htmlFor="code">Exemple de code</label>

                <textarea
                  id="code"
                  name="code"
                  className="modifier-lecon-code-editor"
                  value={formData.code}
                  onChange={handleChange}
                  rows={3}
                  spellCheck={false}
                  placeholder="Écrivez votre exemple de code ici..."
                />
              </div>

              <div className="modifier-lecon-field">
                <label htmlFor="ordre">Ordre de la leçon</label>

                <input
                  id="ordre"
                  name="ordre"
                  type="number"
                  min="1"
                  value={formData.ordre}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="modifier-lecon-actions">
                <button
                  type="submit"
                  className="modifier-lecon-save-button"
                >
                  Enregistrer les modifications
                </button>

                <button
                  type="button"
                  className="modifier-lecon-cancel-button"
                  onClick={handleCancel}
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ModifierUneLecon;