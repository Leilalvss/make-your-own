import {
  BookOpen,
  Bookmark,
  CircleHelp,
  Plus,
  ArrowRight,
} from 'lucide-react';

import AdministrationHeader from '../components/AdministrationHeader';
import Footer from '../components/Footer';
import './Administration.css';

function Administration() {
  const statistics = [
    {
      id: 'parcours',
      title: 'Parcours',
      count: 4,
      icon: BookOpen,
      className: 'admin-stat-blue',
    },
    {
      id: 'lecons',
      title: 'Leçons',
      count: 20,
      icon: Bookmark,
      className: 'admin-stat-green',
    },
    {
      id: 'questions',
      title: 'Questions',
      count: 60,
      icon: CircleHelp,
      className: 'admin-stat-purple',
    },
  ];

  const contentSections = [
    {
      id: 'parcours',
      title: 'Parcours de formation',
      description: 'Créer, modifier et supprimer un parcours.',
      action: 'Ajouter un parcours',
      icon: BookOpen,
      className: 'admin-content-blue',
      href: '/administration/parcours',
    },
    {
      id: 'lecons',
      title: 'Leçons',
      description: 'Créer, modifier et organiser les leçons.',
      action: 'Ajouter une leçon',
      icon: Bookmark,
      className: 'admin-content-green',
      href: '/administration/lecons',
    },
    {
      id: 'questions',
      title: 'Questions et réponses',
      description: 'Créer et modifier les QCM et Vrai/Faux.',
      action: 'Ajouter une question',
      icon: CircleHelp,
      className: 'admin-content-purple',
      href: '/administration/questions',
    },
  ];

  return (
    <div className="admin-page">
      <AdministrationHeader />

      <main className="admin-main">

        {/* Zone 2 - Vue d'ensemble */}
        <section className="admin-overview">
          <div className="admin-section-heading">
            <h1>Administration</h1>
            <p>
              Gérez les parcours, les leçons et les questions.
            </p>
          </div>

          <div className="admin-statistics">
            {statistics.map((stat) => {
              const Icon = stat.icon;

              return (
                <article
                  className={`admin-stat-card ${stat.className}`}
                  key={stat.id}
                >
                  <Icon size={22} strokeWidth={1.7} />

                  <strong>{stat.count}</strong>

                  <span>{stat.title}</span>
                </article>
              );
            })}
          </div>
        </section>

        {/* Zone 3 - Gestion des contenus */}
        <section className="admin-content-management">
          <div className="admin-section-heading">
            <h2>Gestion des contenus pédagogiques</h2>
          </div>

          <div className="admin-content-list">
            {contentSections.map((section) => {
              const Icon = section.icon;

              return (
                <article
                  className={`admin-content-card ${section.className}`}
                  key={section.id}
                >
                  <div className="admin-content-card-info">
                    <div className="admin-content-title">
                      <Icon size={19} strokeWidth={1.8} />
                      <h3>{section.title}</h3>
                    </div>

                    <p>{section.description}</p>

                    <a
                      href={section.href}
                      className="admin-add-link"
                    >
                      <Plus size={15} strokeWidth={2.5} />
                      {section.action}
                    </a>
                  </div>

                  <a
                    href={section.href}
                    className="admin-content-arrow"
                    aria-label={`Gérer ${section.title}`}
                  >
                    <ArrowRight size={20} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

export default Administration;