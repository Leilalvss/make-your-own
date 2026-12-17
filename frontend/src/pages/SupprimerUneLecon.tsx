import { AlertTriangle, X } from 'lucide-react';

import './SupprimerUneLecon.css';

interface Lecon {
  id: number;
  title: string;
}

interface SupprimerUneLeconProps {
  lecon: Lecon;
  onConfirm: (id: number) => void;
  onCancel: () => void;
}

function SupprimerUneLecon({
  lecon,
  onConfirm,
  onCancel,
}: SupprimerUneLeconProps) {

  const handleDelete = () => {
    onConfirm(lecon.id);
  };

  return (
    <div
      className="supprimer-lecon-overlay"
      onClick={onCancel}
    >
      <section
        className="supprimer-lecon-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="supprimer-lecon-title"
        onClick={(event) => event.stopPropagation()}
      >

        {/* Close button */}
        <button
          type="button"
          className="supprimer-lecon-close"
          onClick={onCancel}
          aria-label="Fermer"
        >
          <X size={20} />
        </button>

        {/* Confirmation card */}
        <div className="supprimer-lecon-card">

          {/* Warning icon */}
          <div className="supprimer-lecon-warning">
            <AlertTriangle
              size={30}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </div>

          {/* Confirmation message */}
          <div className="supprimer-lecon-message">

            <h2 id="supprimer-lecon-title">
              Supprimer cette leçon ?
            </h2>

            <p className="supprimer-lecon-question">
              Voulez-vous vraiment supprimer la leçon
              {' « '}
              <strong>{lecon.title}</strong>
              {' » ?'}
            </p>

            <p className="supprimer-lecon-info">
              Cette action peut être irréversible.
            </p>

          </div>

          {/* Action buttons */}
          <div className="supprimer-lecon-actions">

            <button
              type="button"
              className="supprimer-lecon-delete"
              onClick={handleDelete}
            >
              Supprimer
            </button>

            <button
              type="button"
              className="supprimer-lecon-cancel"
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

export default SupprimerUneLecon;