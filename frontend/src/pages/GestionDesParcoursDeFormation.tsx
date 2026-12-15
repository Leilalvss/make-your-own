import { useState } from 'react';
import { ArrowLeft, Plus, Pencil, Trash2 } from 'lucide-react';

import AdministrationHeader from '../components/AdministrationHeader';
import Footer from '../components/Footer';
import SupprimerUnParcours from './SupprimerUnParcours';

import './GestionDesParcoursDeFormation.css';

interface Parcours {
  id: number;
  title: string;
  description: string;
}

const initialParcours: Parcours[] = [
  {
    id: 1,
    title: 'JavaScript débutant',
    description: 'Apprendre les bases de JavaScript',
  },
  {
    id: 2,
    title: 'HTML / CSS',
    description: 'Créer des pages web',
  },
  {
    id: 3,
    title: 'Git / GitHub',
    description: 'Découvrir la gestion de versions',
  },
  {
    id: 4,
    title: 'Python débutant',
    description: 'Découvrir les bases de Python',
  },
];

function GestionDesParcoursDeFormation() {
  const [parcours, setParcours] = useState<Parcours[]>(initialParcours);

  const [selectedParcours, setSelectedParcours] =
    useState<Parcours | null>(null);

  // Ouvrir la fenêtre de confirmation
  const handleDelete = (item: Parcours) => {
    setSelectedParcours(item);
  };

  // Confirmer la suppression
  const handleConfirmDelete = (id: number) => {
    setParcours((previousParcours) =>
      previousParcours.filter((item) => item.id !== id)
    );

    setSelectedParcours(null);
  };

  // Fermer la fenêtre de confirmation
  const handleCancelDelete = () => {
    setSelectedParcours(null);
  };

  return (
    <div className="gestion-parcours-page">

      <AdministrationHeader />

      <main className="gestion-parcours-main">

        <section className="gestion-parcours-container">

          <div className="gestion-parcours-heading">
            <h1>Gestion des parcours de formation</h1>

            <p>
              Créez, modifiez et gérez les parcours de formation.
            </p>

            <a
              href="/administration"
              className="gestion-parcours-back"
            >
              <ArrowLeft size={17} />
              <span>Retour à l’administration</span>
            </a>
          </div>

          <section className="gestion-parcours-list-section">

            <div className="gestion-parcours-list-header">

              <h2>Parcours de formation</h2>

              <a
                href="/administration/parcours/ajouter"
                className="gestion-parcours-add-button"
              >
                <Plus size={17} />
                <span>Ajouter un parcours</span>
              </a>

            </div>

            <div className="gestion-parcours-list">

              {parcours.map((item) => (
                <article
                  className="gestion-parcours-card"
                  key={item.id}
                >

                  <div className="gestion-parcours-card-info">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <div className="gestion-parcours-card-actions">

                    <a
                      href={`/administration/parcours/${item.id}/modifier`}
                      className="gestion-parcours-edit"
                      aria-label={`Modifier ${item.title}`}
                      title="Modifier"
                    >
                      <Pencil size={19} />
                    </a>

                    <button
                      type="button"
                      className="gestion-parcours-delete"
                      aria-label={`Supprimer ${item.title}`}
                      title="Supprimer"
                      onClick={() => handleDelete(item)}
                    >
                      <Trash2 size={20} />
                    </button>

                  </div>

                </article>
              ))}

              {parcours.length === 0 && (
                <p className="gestion-parcours-empty">
                  Aucun parcours de formation disponible.
                </p>
              )}

            </div>

          </section>

        </section>

      </main>

      <Footer />

      {/* Fenêtre modale de confirmation */}
      {selectedParcours && (
        <SupprimerUnParcours
          parcours={selectedParcours}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}

    </div>
  );
}

export default GestionDesParcoursDeFormation;