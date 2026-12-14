import { useState } from 'react';
import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
} from 'lucide-react';

import AdministrationHeader from '../components/AdministrationHeader';
import Footer from '../components/Footer';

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

  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      'Voulez-vous vraiment supprimer ce parcours ?'
    );

    if (confirmed) {
      setParcours((currentParcours) =>
        currentParcours.filter((item) => item.id !== id)
      );
    }
  };

  return (
    <div className="gestion-parcours-page">
      <AdministrationHeader />

      <main className="gestion-parcours-main">
        <section className="gestion-parcours-container">

          {/* Page Heading */}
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

          {/* Parcours List */}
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
                      onClick={() => handleDelete(item.id)}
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
    </div>
  );
}

export default GestionDesParcoursDeFormation;