import { useState } from 'react';
import { ArrowLeft, Plus, Pencil, Trash2 } from 'lucide-react';

import AdministrationHeader from '../components/AdministrationHeader';
import Footer from '../components/Footer';
import SupprimerUneQuestion from './SupprimerUneQuestion';

import './GestionDesQuestions.css';

interface Question {
  id: number;
  title: string;
  type: 'QCM' | 'Vrai / Faux';
}

interface Lecon {
  id: number;
  title: string;
  questions: Question[];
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
      {
        id: 1,
        title: 'Les variables',
        questions: [
          {
            id: 1,
            title: 'Que vaut la variable prenom ?',
            type: 'QCM',
          },
          {
            id: 2,
            title: 'Le mot-clé let permet-il de déclarer une variable ?',
            type: 'Vrai / Faux',
          },
        ],
      },
      {
        id: 2,
        title: 'Les types de données',
        questions: [
          {
            id: 3,
            title: 'Quel type représente une chaîne de caractères ?',
            type: 'QCM',
          },
        ],
      },
      {
        id: 3,
        title: 'Les conditions',
        questions: [
          {
            id: 4,
            title: 'À quoi sert une condition if ?',
            type: 'QCM',
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'HTML / CSS',
    lecons: [
      {
        id: 4,
        title: 'Introduction au HTML',
        questions: [
          {
            id: 5,
            title: 'Quel élément représente un titre principal en HTML ?',
            type: 'QCM',
          },
        ],
      },
      {
        id: 5,
        title: 'Les bases du CSS',
        questions: [
          {
            id: 6,
            title: 'Le CSS permet-il de modifier le style d’une page web ?',
            type: 'Vrai / Faux',
          },
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'Git / GitHub',
    lecons: [
      {
        id: 6,
        title: 'Découvrir Git',
        questions: [
          {
            id: 7,
            title: 'À quoi sert Git ?',
            type: 'QCM',
          },
        ],
      },
    ],
  },
  {
    id: 4,
    title: 'Python débutant',
    lecons: [
      {
        id: 7,
        title: 'Introduction à Python',
        questions: [
          {
            id: 8,
            title: 'Quel mot-clé permet de déclarer une fonction en Python ?',
            type: 'QCM',
          },
        ],
      },
    ],
  },
];

function GestionDesQuestions() {
  const [parcours, setParcours] = useState<Parcours[]>(initialParcours);

  const [selectedParcoursId, setSelectedParcoursId] =
    useState<number>(1);

  const [selectedLeconId, setSelectedLeconId] =
    useState<number>(1);

  const [questionASupprimer, setQuestionASupprimer] =
    useState<Question | null>(null);

  const selectedParcours = parcours.find(
    (item) => item.id === selectedParcoursId
  );

  const selectedLecon = selectedParcours?.lecons.find(
    (item) => item.id === selectedLeconId
  );

  const handleParcoursChange = (id: number) => {
    setSelectedParcoursId(id);

    const nouveauParcours = parcours.find(
      (item) => item.id === id
    );

    setSelectedLeconId(
      nouveauParcours?.lecons[0]?.id ?? 0
    );
  };

  const handleDelete = (questionId: number) => {
    setParcours((previousParcours) =>
      previousParcours.map((item) =>
        item.id === selectedParcoursId
          ? {
              ...item,
              lecons: item.lecons.map((lecon) =>
                lecon.id === selectedLeconId
                  ? {
                      ...lecon,
                      questions: lecon.questions.filter(
                        (question) => question.id !== questionId
                      ),
                    }
                  : lecon
              ),
            }
          : item
      )
    );

    setQuestionASupprimer(null);
  };

  return (
    <div className="gestion-questions-page">

      <AdministrationHeader />

      <main className="gestion-questions-main">

        <section className="gestion-questions-container">

          {/* PAGE HEADING */}
          <div className="gestion-questions-heading">

            <h1>Gestion des questions</h1>

            <p>
              Consultez, ajoutez, modifiez et organisez les questions
              de vos leçons.
            </p>

            <a
              href="/administration"
              className="gestion-questions-back"
            >
              <ArrowLeft size={17} />
              <span>Retour à l’administration</span>
            </a>

          </div>

          {/* QUESTIONS SECTION */}
          <section className="gestion-questions-section">

            <div className="gestion-questions-section-header">

              <h2>Questions</h2>

              <a
                href={`/administration/questions/ajouter?parcours=${selectedParcoursId}&lecon=${selectedLeconId}`}
                className="gestion-questions-add-button"
              >
                <Plus size={17} />
                <span>Ajouter une question</span>
              </a>

            </div>

            {/* PARCOURS SELECT */}
            <div className="gestion-questions-filter">

              <label htmlFor="questions-parcours-select">
                Parcours de formation
              </label>

              <select
                id="questions-parcours-select"
                value={selectedParcoursId}
                onChange={(event) =>
                  handleParcoursChange(Number(event.target.value))
                }
              >
                {parcours.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>

            </div>

            {/* LECON SELECT */}
            <div className="gestion-questions-filter">

              <label htmlFor="questions-lecon-select">
                Leçon
              </label>

              <select
                id="questions-lecon-select"
                value={selectedLeconId}
                onChange={(event) =>
                  setSelectedLeconId(Number(event.target.value))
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

            {/* QUESTIONS LIST */}
            <div className="gestion-questions-list">

              {selectedLecon && selectedLecon.questions.length > 0 ? (
                selectedLecon.questions.map((question, index) => (
                  <article
                    className="gestion-questions-card"
                    key={question.id}
                  >

                    <div className="gestion-questions-card-info">

                      <span className="gestion-questions-number">
                        Question {index + 1}
                      </span>

                      <h3>{question.title}</h3>

                      <p>
                        Type : {question.type}
                      </p>

                    </div>

                    <div className="gestion-questions-card-actions">

                      <a
                        href={`/administration/questions/${question.id}/modifier`}
                        className="gestion-questions-edit"
                        aria-label={`Modifier ${question.title}`}
                        title="Modifier"
                      >
                        <Pencil size={18} />
                      </a>

                      <button
                        type="button"
                        className="gestion-questions-delete"
                        aria-label={`Supprimer ${question.title}`}
                        title="Supprimer"
                        onClick={() =>
                          setQuestionASupprimer(question)
                        }
                      >
                        <Trash2 size={19} />
                      </button>

                    </div>

                  </article>
                ))
              ) : (
                <p className="gestion-questions-empty">
                  Aucune question disponible pour cette leçon.
                </p>
              )}

            </div>

          </section>

        </section>

      </main>

      <Footer />

      {/* DELETE QUESTION MODAL */}
      {questionASupprimer && (
        <SupprimerUneQuestion
          question={{
            id: questionASupprimer.id,
            enonce: questionASupprimer.title,
          }}
          onConfirm={handleDelete}
          onCancel={() => setQuestionASupprimer(null)}
        />
      )}

    </div>
  );
}

export default GestionDesQuestions;