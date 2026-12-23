import AProposHeader from '../components/AProposHeader';
import Footer from '../components/Footer';

import {
  BookOpen,
  ClipboardCheck,
  Star,
  TrendingUp,
} from 'lucide-react';

import './APropos.css';

const features = [
  {
    title: 'Leçons',
    description: 'Apprendre étape par étape',
    icon: BookOpen,
    color: 'apropos-feature-lavender',
  },
  {
    title: 'Quiz',
    description: 'Tester ses connaissances',
    icon: ClipboardCheck,
    color: 'apropos-feature-blue',
  },
  {
    title: 'XP',
    description: 'Gagner des points',
    icon: Star,
    color: 'apropos-feature-peach',
  },
  {
    title: 'Progression',
    description: 'Suivre son évolution',
    icon: TrendingUp,
    color: 'apropos-feature-mint',
  },
];

function APropos() {
  return (
    <div className="apropos-page">
      <AProposHeader />

      <main className="apropos-main">
        {/* Zone 2 - Présentation */}
        <section
          className="apropos-presentation"
          aria-labelledby="apropos-title"
        >
          <h1 id="apropos-title">
            CodeLearnWay est une plateforme d’apprentissage dédiée
            aux personnes qui souhaitent découvrir la programmation
            et développer leurs compétences informatiques à leur rythme.
          </h1>
        </section>

        {/* Zone 3 - Ce que propose la plateforme */}
        <section
          className="apropos-features"
          aria-labelledby="apropos-features-title"
        >
          <div className="apropos-features-content">
            <h2 id="apropos-features-title">
              Ce que propose la plateforme
            </h2>

            <p className="apropos-features-description">
              Notre objectif est de rendre l’apprentissage de la
              programmation accessible à tous, en proposant un parcours
              progressif, des leçons simples et des activités interactives
              adaptées aux débutants.
            </p>

            <div className="apropos-feature-grid">
              {features.map((feature) => (
                <article
                  className={`apropos-feature-card ${feature.color}`}
                  key={feature.title}
                >
                  <div className="apropos-feature-icon">
                    <feature.icon
                      size={22}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="apropos-feature-text">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Zone 4 - Footer */}
      <Footer />
    </div>
  );
}

export default APropos;