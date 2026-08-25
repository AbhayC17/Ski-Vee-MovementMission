import {
  Trophy,
  RotateCcw,
  Sparkles
} from "lucide-react";

export default function CompleteScreen({
  mission,
  onRestart,
  onAnother
}) {
  return (
    <div className="mission-card complete-card">

      <div className="confetti">
        ✦ ✧ ✦
      </div>

      <div className="badge">
        <Trophy size={42} />
      </div>

      <div className="eyebrow">
        Adventure complete
      </div>

      <h1>
        Mission Complete!
      </h1>

      <p className="lead">
        {mission.completionMessage}
      </p>

      <div className="reward">

        <span>
          🏅
        </span>

        <div>

          <strong>
            {mission.badge}
          </strong>

          <small>
            You earned a new adventure badge!
          </small>

        </div>

      </div>

      <div className="complete-actions">

        <button
          className="primary-button"
          onClick={onRestart}
        >
          <RotateCcw size={19} />
          Play again
        </button>

        <button
          className="secondary-button"
          onClick={onAnother}
        >
          <Sparkles size={19} />
          Try another mission
        </button>

      </div>

    </div>
  );
}