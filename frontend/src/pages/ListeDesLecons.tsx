
import StudentMainHeader from '../components/StudentMainHeader';
import Footer from '../components/Footer';
import {
  CircleCheck,
  Play,
  LockKeyhole,
} from 'lucide-react';
import './ListeDesLecons.css';

const lessons = [
  {
    id: 1,
    title: 'Leçon 1',
    subtitle: 'Les variables',
    status: 'completed',
  },
  {
    id: 2,
    title: 'Leçon 2 · En cours',
    subtitle: 'Les types de données',
    status: 'current',
  },
  {
    id: 3,
    title: 'Leçon 3 · À débloquer',
    subtitle: 'Les conditions',
    status: 'locked',
  },
  {
    id: 4,
    title: 'Leçon 4 · À débloquer',
    subtitle: 'Les boucles',
    status: 'locked',
  },
  {
    id: 5,
    title: 'Leçon 5 · À débloquer',
    subtitle: 'Les fonctions',
    status: 'locked',
  },
];

function ListeDesLecons() {
  const completedLessons = 1;
  const totalLessons = 20;
  const progress =
    (completedLessons / totalLessons) * 100;

  return (
    <div className="lessons-layout">
      <StudentMainHeader />

      <main className="lessons-page">
        <div className="lessons-container">

          {/* Zone 2 : En-tête du parcours */}

          <section className="course-header">
            <div className="course-info">
              <h1>JavaScript débutant</h1>
              <p>Parcours de formation</p>
            </div>

            <div
              className="course-progress"
              aria-label={`${completedLessons} leçon sur ${totalLessons} terminée`}
            >
              <div
                className="progress-track"
                role="progressbar"
                aria-valuenow={completedLessons}
                aria-valuemin={0}
                aria-valuemax={totalLessons}
              >
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <span className="progress-label">
                {completedLessons}/{totalLessons} leçons
              </span>
            </div>
          </section>

          {/* Zone 3 : Chemin d'apprentissage */}

          <section className="learning-path">
            <div className="lessons-list">
              {lessons.map((lesson) => (
                <article
                    key={lesson.id}
                    className={`lesson-node ${lesson.status}`}
                    aria-label={`${lesson.title} : ${lesson.subtitle}`}
                    >
                    <div className="lesson-icon">
                        {lesson.status === 'completed' && (
                        <CircleCheck size={25} strokeWidth={2} />
                        )}

                        {lesson.status === 'current' && (
                        <Play size={22} fill="currentColor" />
                        )}

                        {lesson.status === 'locked' && (
                        <LockKeyhole size={19} />
                        )}
                    </div>

                    <div className="lesson-content">
                        <h2>{lesson.title}</h2>
                        <p>{lesson.subtitle}</p>
                    </div>
                </article>
              ))}
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ListeDesLecons;
