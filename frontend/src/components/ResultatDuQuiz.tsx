import { CheckCircle2, XCircle, Zap, ArrowRight, RotateCcw } from "lucide-react";
import "./ResultatDuQuiz.css";

interface ResultatDuQuizProps {
  isCorrect: boolean;
  onRetry: () => void;
  onNext: () => void;
}

function ResultatDuQuiz({
  isCorrect,
  onRetry,
  onNext,
}: ResultatDuQuizProps) {
  return (
    <div
      className="quiz-result-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-result-title"
    >
      <div
        className={`quiz-result-modal ${
          isCorrect ? "result-success" : "result-error"
        }`}
      >
        {isCorrect ? (
          <>
            <div className="result-heading">
              <CheckCircle2 size={25} strokeWidth={2.2} />
              <h2 id="quiz-result-title">Bonne réponse ! 🎉</h2>
            </div>

            <p className="result-message">
              Bravo ! Tu as gagné des XP.
            </p>

            <div className="result-xp">
              <Zap size={25} strokeWidth={1.7} />
              <span>+10 XP</span>
            </div>

            <div className="result-actions">
              <button
                type="button"
                className="result-next-button"
                onClick={onNext}
              >
                Question suivante
                <ArrowRight size={19} />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="result-heading">
              <XCircle size={25} strokeWidth={2.2} />
              <h2 id="quiz-result-title">Pas tout à fait !</h2>
            </div>

            <p className="result-message">
              Ce n'est pas la bonne réponse. Réessaie !
            </p>

            <p className="result-hint">
              Indice : relis attentivement le code et essaie encore.
            </p>

            <div className="result-actions">
              <button
                type="button"
                className="result-retry-button"
                onClick={onRetry}
              >
                Réessayer
                <RotateCcw size={18} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ResultatDuQuiz;