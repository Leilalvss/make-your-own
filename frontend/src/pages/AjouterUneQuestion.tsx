import { useState } from 'react';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';

import AdministrationHeader from '../components/AdministrationHeader';
import Footer from '../components/Footer';

import './AjouterUneQuestion.css';

interface Reponse {
  id: number;
  text: string;
}

interface Lecon {
  id: number;
  title: string;
}

interface Parcours {
  id: number;
  title: string;
  lecons: Lecon[];
}

const initialParcours: Parcours[] = [
  {
    id: 1,
    title: 'JavaScript débutant',
    lecons: [
      { id: 1, title: 'Les variables' },
      { id: 2, title: 'Les types de données' },
      { id: 3, title: 'Les conditions' },
      { id: 4, title: 'Les boucles' },
    ],
  },
  {
    id: 2,
    title: 'HTML / CSS',
    lecons: [
      { id: 5, title: 'Introduction au HTML' },
      { id: 6, title: 'Les bases du CSS' },
    ],
  },
  {
    id: 3,
    title: 'Git / GitHub',
    lecons: [
      { id: 7, title: 'Découvrir Git' },
      { id: 8, title: 'Les commandes essentielles' },
    ],
  },
  {
    id: 4,
    title: 'Python débutant',
    lecons: [
      { id: 9, title: 'Introduction à Python' },
      { id: 10, title: 'Les variables en Python' },
    ],
  },
];

type TypeQuestion = 'QCM' | 'Vrai / Faux';

function AjouterUneQuestion() {
  const params = new URLSearchParams(window.location.search);
  const initialLeconId = Number(params.get('lecon')) || 1;

  const parcoursInitial =
    initialParcours.find((item) =>
      item.lecons.some((lecon) => lecon.id === initialLeconId)
    ) ?? initialParcours[0];

  const [parcoursId, setParcoursId] = useState(parcoursInitial.id);
  const [leconId, setLeconId] = useState(initialLeconId);

  const [typeQuestion, setTypeQuestion] = useState<TypeQuestion>('QCM');

  const [enonce, setEnonce] = useState('');

  const [reponses, setReponses] = useState<Reponse[]>([
    { id: 1, text: 'Marie' },
    { id: 2, text: 'Jean' },
    { id: 3, text: 'Paul' },
  ]);

  const [bonneReponse, setBonneReponse] = useState<number>(3);
  const [explication, setExplication] = useState('');

  const selectedParcours = initialParcours.find(
    (item) => item.id === parcoursId
  );

  const handleParcoursChange = (id: number) => {
    const nouveauParcours = initialParcours.find(
      (item) => item.id === id
    );

    setParcoursId(id);
    setLeconId(nouveauParcours?.lecons[0]?.id ?? 0);
  };

  const handleAddReponse = () => {
    const nextId =
      Math.max(0, ...reponses.map((reponse) => reponse.id)) + 1;

    setReponses((previous) => [
      ...previous,
      { id: nextId, text: '' },
    ]);
  };

  const handleChangeReponse = (id: number, text: string) => {
    setReponses((previous) =>
      previous.map((reponse) =>
        reponse.id === id ? { ...reponse, text } : reponse
      )
    );
  };

  const handleDeleteReponse = (id: number) => {
    if (reponses.length <= 2) {
      return;
    }

    setReponses((previous) =>
      previous.filter((reponse) => reponse.id !== id)
    );

    if (bonneReponse === id) {
      const nouvelleReponse = reponses.find(
        (reponse) => reponse.id !== id
      );

      setBonneReponse(nouvelleReponse?.id ?? 0);
    }
  };

  const handleTypeChange = (type: TypeQuestion) => {
    setTypeQuestion(type);

    if (type === 'Vrai / Faux') {
      setReponses([
        { id: 1, text: 'Vrai' },
        { id: 2, text: 'Faux' },
      ]);
      setBonneReponse(1);
    } else {
      setReponses([
        { id: 1, text: '' },
        { id: 2, text: '' },
        { id: 3, text: '' },
      ]);
      setBonneReponse(1);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!enonce.trim()) {
      return;
    }

    if (
      typeQuestion === 'QCM' &&
      reponses.some((reponse) => !reponse.text.trim())
    ) {
      return;
    }

    // Le branchement à l'API sera ajouté ultérieurement.
    window.alert('La question est prête à être enregistrée.');

  };

  const handleCancel = () => {
    window.location.href = '/administration/questions';
  };

  return (
    <div className="ajouter-question-page">

      <AdministrationHeader />

      <main className="ajouter-question-main">

        <section className="ajouter-question-container">

          {/* PAGE HEADING */}
          <div className="ajouter-question-heading">

            <h1>Ajouter une question</h1>

            <p>
              Créez une nouvelle question pour enrichir vos leçons
              et évaluer les connaissances des étudiants.
            </p>

            <a
              href="/administration/questions"
              className="ajouter-question-back"
            >
              <ArrowLeft size={17} />
              <span>Retour aux questions</span>
            </a>

          </div>

          {/* FORM CARD */}
          <form
            className="ajouter-question-form"
            onSubmit={handleSubmit}
          >

            {/* PARCOURS */}
            <div className="ajouter-question-field">

              <label htmlFor="ajouter-question-parcours">
                Parcours de formation
              </label>

              <select
                id="ajouter-question-parcours"
                value={parcoursId}
                onChange={(event) =>
                  handleParcoursChange(Number(event.target.value))
                }
              >
                {initialParcours.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>

            </div>

            {/* LECON */}
            <div className="ajouter-question-field">

              <label htmlFor="ajouter-question-lecon">
                Leçon
              </label>

              <select
                id="ajouter-question-lecon"
                value={leconId}
                onChange={(event) =>
                  setLeconId(Number(event.target.value))
                }
                disabled={!selectedParcours?.lecons.length}
              >
                {selectedParcours?.lecons.map((lecon) => (
                  <option key={lecon.id} value={lecon.id}>
                    {lecon.title}
                  </option>
                ))}
              </select>

            </div>

            {/* TYPE QUESTION */}
            <div className="ajouter-question-field">

              <label>Type de question</label>

              <div className="ajouter-question-type-options">

                <button
                  type="button"
                  className={`ajouter-question-type-button ${
                    typeQuestion === 'QCM' ? 'active' : ''
                  }`}
                  onClick={() => handleTypeChange('QCM')}
                  aria-pressed={typeQuestion === 'QCM'}
                >
                  QCM
                </button>

                <button
                  type="button"
                  className={`ajouter-question-type-button ${
                    typeQuestion === 'Vrai / Faux' ? 'active' : ''
                  }`}
                  onClick={() => handleTypeChange('Vrai / Faux')}
                  aria-pressed={typeQuestion === 'Vrai / Faux'}
                >
                  Vrai / Faux
                </button>

              </div>

            </div>

            {/* QUESTION TEXT */}
            <div className="ajouter-question-field">

              <label htmlFor="ajouter-question-enonce">
                Énoncé de la question
              </label>

              <textarea
                id="ajouter-question-enonce"
                value={enonce}
                onChange={(event) => setEnonce(event.target.value)}
                placeholder="Ex. : Que vaut la variable prenom ?"
                rows={2}
                required
              />

            </div>

            {/* ANSWERS */}
            <div className="ajouter-question-field">

              <label>Réponses proposées</label>

              <div className="ajouter-question-answers">

                {reponses.map((reponse, index) => (
                  <div
                    className="ajouter-question-answer-row"
                    key={reponse.id}
                  >

                    <span className="ajouter-question-answer-letter">
                      {typeQuestion === 'QCM'
                        ? String.fromCharCode(65 + index)
                        : index === 0
                          ? 'V'
                          : 'F'}
                    </span>

                    <input
                      type="text"
                      value={reponse.text}
                      onChange={(event) =>
                        handleChangeReponse(
                          reponse.id,
                          event.target.value
                        )
                      }
                      placeholder={`Réponse ${index + 1}`}
                      disabled={typeQuestion === 'Vrai / Faux'}
                      required
                    />

                    {typeQuestion === 'QCM' && (
                      <button
                        type="button"
                        className="ajouter-question-remove-answer"
                        onClick={() => handleDeleteReponse(reponse.id)}
                        aria-label={`Supprimer la réponse ${index + 1}`}
                        title="Supprimer la réponse"
                        disabled={reponses.length <= 2}
                      >
                        <Trash2 size={19} />
                      </button>
                    )}

                  </div>
                ))}

              </div>

              {typeQuestion === 'QCM' && (
                <button
                  type="button"
                  className="ajouter-question-add-answer"
                  onClick={handleAddReponse}
                >
                  <Plus size={16} />
                  <span>Ajouter une réponse</span>
                </button>
              )}

            </div>

            {/* CORRECT ANSWER */}
            <div className="ajouter-question-correct">

              <span className="ajouter-question-correct-title">
                Bonne réponse
              </span>

              {reponses.map((reponse, index) => (
                <label
                  className="ajouter-question-correct-option"
                  key={reponse.id}
                >

                  <input
                    type="radio"
                    name="bonne-reponse"
                    value={reponse.id}
                    checked={bonneReponse === reponse.id}
                    onChange={() => setBonneReponse(reponse.id)}
                  />

                  <span>
                    {typeQuestion === 'QCM'
                      ? `${String.fromCharCode(65 + index)} — `
                      : ''}
                    {reponse.text || `Réponse ${index + 1}`}
                  </span>

                </label>
              ))}

            </div>

            {/* EXPLANATION */}
            <div className="ajouter-question-field">

              <label htmlFor="ajouter-question-explication">
                Explication (facultatif)
              </label>

              <textarea
                id="ajouter-question-explication"
                value={explication}
                onChange={(event) => setExplication(event.target.value)}
                placeholder="Expliquez pourquoi cette réponse est correcte..."
                rows={2}
              />

            </div>

            {/* ACTIONS */}
            <div className="ajouter-question-actions">

              <button
                type="submit"
                className="ajouter-question-save"
              >
                Enregistrer la question
              </button>

              <button
                type="button"
                className="ajouter-question-cancel"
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

export default AjouterUneQuestion;