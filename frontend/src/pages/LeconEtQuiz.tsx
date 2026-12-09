import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import Footer from "../components/Footer";
import ResultatDuQuiz from "../components/ResultatDuQuiz";
import "./LeconEtQuiz.css";

const answers = [
  { id: "A", text: "prenom" },
  { id: "B", text: "Marie" },
  { id: "C", text: "console" },
];

const correctAnswer = "B";

function LeconEtQuiz() {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const isCorrect = selectedAnswer === correctAnswer;

  const handleVerify = () => {
    if (selectedAnswer) {
      setShowResult(true);
    }
  };

  const handleRetry = () => {
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const handleNext = () => {
    setShowResult(false);
    setIsVerified(true);
  };

  return (
    <div className="lesson-page">
      {/* En-tête de la leçon */}
      <header className="lesson-header">
        <div className="lesson-brand">
          <a
            className="lesson-logo"
            href="/"
            aria-label="CodeLearnWay, accueil"
          >
            <span className="lesson-logo-icon" aria-hidden="true">
              &lt;/&gt;
            </span>

            <span className="lesson-logo-wordmark">
              <span className="lesson-logo-code">Code</span>
              <span className="lesson-logo-learn">Learn</span>
              <span className="lesson-logo-way">Way</span>
            </span>
          </a>

          <a href="/" className="lesson-back-link">
            <ArrowLeft size={16} />
            JavaScript débutant
          </a>
        </div>
      </header>

      <main className="lesson-main">
        {/* Contenu pédagogique */}
        <section className="lesson-content">
          <h1>Comprendre les variables</h1>

          <p>
            Une variable permet de stocker une valeur que l'on peut utiliser
            dans un programme.
          </p>

          <div className="lesson-code">
            <pre>
              <code>
                <span className="code-comment">Exemple de code</span>
                {"\n"}
                <span className="code-keyword">let</span> prenom ={" "}
                <span className="code-string">"Marie"</span>;
                {"\n"}
                console.log(prenom);
              </code>
            </pre>
          </div>
        </section>

        {/* Quiz / Exercice */}
        <section className="lesson-quiz">
          <h2>Vérifions ta compréhension !</h2>

          <p className="quiz-question">Que va afficher ce code ?</p>

          <div className="quiz-code">
            <code>console.log(prenom);</code>
          </div>

          <div className="quiz-answers">
            {answers.map((answer) => {
              const selected = selectedAnswer === answer.id;

              return (
                <button
                  key={answer.id}
                  type="button"
                  className={`quiz-answer ${selected ? "selected" : ""}`}
                  onClick={() => setSelectedAnswer(answer.id)}
                  disabled={showResult || isVerified}
                >
                  <span>{answer.id}.</span>
                  <span>{answer.text}</span>
                </button>
              );
            })}
          </div>

          <div className="quiz-action">
            <button
              type="button"
              className="verify-button"
              onClick={handleVerify}
              disabled={!selectedAnswer || showResult || isVerified}
            >
              Vérifier ma réponse
            </button>
          </div>
        </section>

        {/* Navigation entre les leçons */}
        <nav className="lesson-navigation">
          <a href="/" className="previous-lesson">
            <ArrowLeft size={17} />
            Leçon précédente
          </a>

          <button
            type="button"
            className="next-lesson"
            disabled={!isVerified}
          >
            Étape suivante
            <ArrowRight size={17} />
          </button>
        </nav>
      </main>

      <Footer />

      {/* Résultat du quiz - Modal */}
      {showResult && (
        <ResultatDuQuiz
          isCorrect={isCorrect}
          onRetry={handleRetry}
          onNext={handleNext}
        />
      )}
    </div>
  );
}

export default LeconEtQuiz;