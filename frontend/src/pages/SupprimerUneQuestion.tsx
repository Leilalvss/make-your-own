import { AlertTriangle, X } from 'lucide-react';

import './SupprimerUneQuestion.css';

interface Question {
  id: number;
  enonce: string;
}

interface SupprimerUneQuestionProps {
  question: Question;
  onConfirm: (id: number) => void;
  onCancel: () => void;
}

function SupprimerUneQuestion({
  question,
  onConfirm,
  onCancel,
}: SupprimerUneQuestionProps) {

  const handleDelete = () => {
    onConfirm(question.id);
  };

  return (
    <div
      className="supprimer-question-overlay"
      onClick={onCancel}
    >
      <section
        className="supprimer-question-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="supprimer-question-title"
        onClick={(event) => event.stopPropagation()}
      >

        {/* CLOSE BUTTON */}
        <button
          type="button"
          className="supprimer-question-close"
          onClick={onCancel}
          aria-label="Fermer"
        >
          <X size={20} />
        </button>

        {/* CONFIRMATION CARD */}
        <div className="supprimer-question-card">

          {/* WARNING ICON */}
          <div className="supprimer-question-warning">
            <AlertTriangle
              size={30}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </div>

          {/* CONFIRMATION MESSAGE */}
          <div className="supprimer-question-message">

            <h2 id="supprimer-question-title">
              Supprimer cette question ?
            </h2>

            <p className="supprimer-question-question">
              Voulez-vous vraiment supprimer la question
              {' « '}
              <strong>{question.enonce}</strong>
              {' » ?'}
            </p>

            <p className="supprimer-question-info">
              Cette action peut être irréversible.
            </p>

          </div>

          {/* ACTION BUTTONS */}
          <div className="supprimer-question-actions">

            <button
              type="button"
              className="supprimer-question-delete"
              onClick={handleDelete}
            >
              Supprimer
            </button>

            <button
              type="button"
              className="supprimer-question-cancel"
              onClick={onCancel}
            >
              Annuler
            </button>

          </div>

        </div>

      </section>
    </div>
  );
}

export default SupprimerUneQuestion;