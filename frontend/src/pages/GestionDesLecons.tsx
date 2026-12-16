import { useState } from 'react';
import { ArrowLeft, Plus, Pencil, Trash2 } from 'lucide-react';

import AdministrationHeader from '../components/AdministrationHeader';
import Footer from '../components/Footer';

import SupprimerUneLecon from './SupprimerUneLecon';

import './GestionDesLecons.css';

interface Lecon {
  id: number;
  title: string;
  description: string;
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
        description: 'Découvrir les variables en JavaScript',
      },
      {
        id: 2,
        title: 'Les types de données',
        description: 'Comprendre les différents types de données',
      },
      {
        id: 3,
        title: 'Les conditions',
        description: 'Utiliser if et else',
      },
      {
        id: 4,
        title: 'Les boucles',
        description: 'Répéter des instructions',
      },
    ],
  },
  {
    id: 2,
    title: 'HTML / CSS',
    lecons: [
      {
        id: 5,
        title: 'Introduction au HTML',
        description: 'Découvrir la structure d’une page web',
      },
      {
        id: 6,
        title: 'Les bases du CSS',
        description: 'Comprendre les styles et les sélecteurs',
      },
    ],
  },
  {
    id: 3,
    title: 'Git / GitHub',
    lecons: [
      {
        id: 7,
        title: 'Découvrir Git',
        description: 'Comprendre le contrôle de version',
      },
      {
        id: 8,
        title: 'Les commandes essentielles',
        description: 'Utiliser les principales commandes Git',
      },
    ],
  },
  {
    id: 4,
    title: 'Python débutant',
    lecons: [
      {
        id: 9,
        title: 'Introduction à Python',
        description: 'Découvrir les bases du langage Python',
      },
      {
        id: 10,
        title: 'Les variables en Python',
        description: 'Déclarer et utiliser des variables',
      },
    ],
  },
];

function GestionDesLecons() {
  const [parcours, setParcours] = useState<Parcours[]>(initialParcours);

  const [selectedParcoursId, setSelectedParcoursId] = useState<number>(1);

  // Leçon sélectionnée pour la suppression
  const [leconASupprimer, setLeconASupprimer] = useState<Lecon | null>(null);

  const selectedParcours = parcours.find(
    (item) => item.id === selectedParcoursId
  );

  // Ouvrir la fenêtre de confirmation
  const handleOpenDelete = (lecon: Lecon) => {
    setLeconASupprimer(lecon);
  };

  // Confirmer la suppression
  const handleConfirmDelete = (leconId: number) => {
    setParcours((previousParcours) =>
      previousParcours.map((item) =>
        item.id === selectedParcoursId
          ? {
              ...item,
              lecons: item.lecons.filter(
                (lecon) => lecon.id !== leconId
              ),
            }
          : item
      )
    );

    // Fermer la fenêtre après la suppression
    setLeconASupprimer(null);
  };

  // Annuler la suppression
  const handleCancelDelete = () => {
    setLeconASupprimer(null);
  };

  return (
    <div className="gestion-lecons-page">

      <AdministrationHeader />

      <main className="gestion-lecons-main">

        <section className="gestion-lecons-container">

          {/* PAGE HEADING */}
          <div className="gestion-lecons-heading">

            <h1>Gestion des leçons</h1>

            <p>
              Consultez, ajoutez, modifiez et organisez les leçons
              de vos parcours de formation.
            </p>

            <a
              href="/administration"
              className="gestion-lecons-back"
            >
              <ArrowLeft size={17} />
              <span>Retour à l’administration</span>
            </a>

          </div>

          {/* LESSON LIST */}
          <section className="gestion-lecons-section">

            <div className="gestion-lecons-section-header">

              <h2>Liste des leçons</h2>

              <a
                href={`/administration/lecons/ajouter?parcours=${selectedParcoursId}`}
                className="gestion-lecons-add-button"
              >
                <Plus size={17} />
                <span>Ajouter une leçon</span>
              </a>

            </div>

            {/* PARCOURS SELECT */}
            <div className="gestion-lecons-filter">

              <label htmlFor="parcours-select">
                Parcours de formation
              </label>

              <select
                id="parcours-select"
                value={selectedParcoursId}
                onChange={(event) =>
                  setSelectedParcoursId(Number(event.target.value))
                }
              >
                {parcours.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>

            </div>

            {/* LESSONS */}
            <div className="gestion-lecons-list">

              {selectedParcours && selectedParcours.lecons.length > 0 ? (
                selectedParcours.lecons.map((lecon, index) => (
                  <article
                    className="gestion-lecons-card"
                    key={lecon.id}
                  >

                    <div className="gestion-lecons-card-info">

                      <span className="gestion-lecons-number">
                        Leçon {index + 1}
                      </span>

                      <h3>{lecon.title}</h3>

                      <p>{lecon.description}</p>

                    </div>

                    <div className="gestion-lecons-card-actions">

                      {/* MODIFIER */}
                      <a
                        href={`/administration/lecons/${lecon.id}/modifier`}
                        className="gestion-lecons-edit"
                        aria-label={`Modifier ${lecon.title}`}
                        title="Modifier"
                      >
                        <Pencil size={18} />
                      </a>

                      {/* SUPPRIMER */}
                      <button
                        type="button"
                        className="gestion-lecons-delete"
                        aria-label={`Supprimer ${lecon.title}`}
                        title="Supprimer"
                        onClick={() => handleOpenDelete(lecon)}
                      >
                        <Trash2 size={19} />
                      </button>

                    </div>

                  </article>
                ))
              ) : (
                <p className="gestion-lecons-empty">
                  Aucune leçon disponible pour ce parcours.
                </p>
              )}

            </div>

          </section>

        </section>

      </main>

      <Footer />

      {/* MODAL DE SUPPRESSION */}
      {leconASupprimer && (
        <SupprimerUneLecon
          lecon={leconASupprimer}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}

    </div>
  );
}

export default GestionDesLecons;