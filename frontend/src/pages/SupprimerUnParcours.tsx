import { AlertTriangle, X } from 'lucide-react';

import './SupprimerUnParcours.css';

interface Parcours {
  id: number;
  title: string;
  description: string;
}

interface SupprimerUnParcoursProps {
  parcours: Parcours;
  onConfirm: (id: number) => void;
  onCancel: () => void;
}

function SupprimerUnParcours({
  parcours,
  onConfirm,
  onCancel,
}: SupprimerUnParcoursProps) {

  const handleDelete = () => {
    onConfirm(parcours.id);
  };

  return (
    <div
      className="supprimer-parcours-overlay"
      onClick={onCancel}
    >
      <section
        className="supprimer-parcours-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="supprimer-parcours-title"
        onClick={(event) => event.stopPropagation()}
      >

        {/* Close button */}
        <button
          type="button"
          className="supprimer-parcours-close"
          onClick={onCancel}
          aria-label="Fermer"
        >
          <X size={20} />
        </button>

        {/* Confirmation card */}
        <div className="supprimer-parcours-card">

          {/* Warning icon */}
          <div className="supprimer-parcours-warning">
            <AlertTriangle
              size={30}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </div>

          {/* Confirmation message */}
          <div className="supprimer-parcours-message">

            <h2 id="supprimer-parcours-title">
              Supprimer ce parcours ?
            </h2>

            <p className="supprimer-parcours-question">
              Voulez-vous vraiment supprimer le parcours
              {' « '}
              <strong>{parcours.title}</strong>
              {' » ?'}
            </p>

            <p className="supprimer-parcours-info">
              Vérifiez les leçons et les progressions associées
              avant de confirmer.
            </p>

          </div>

          {/* Action buttons */}
          <div className="supprimer-parcours-actions">

            <button
              type="button"
              className="supprimer-parcours-delete"
              onClick={handleDelete}
            >
              Supprimer
            </button>

            <button
              type="button"
              className="supprimer-parcours-cancel"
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

export default SupprimerUnParcours;