import {
  Sparkles,
  Clock,
  Users,
  Play
} from "lucide-react";

export default function MissionIntro({
  mission,
  character,
  onStart
}) {
  return (
    <div className="mission-card intro-card">

      <div className="story-art floating">
        {character.emoji}
      </div>

      <div className="eyebrow">
        <Sparkles size={16} />
        Your adventure is ready
      </div>

      <h1>
        {mission.title}
      </h1>

      <p className="lead">
        {mission.introduction}
      </p>

      <div className="info-pills">

        <span>
          <Clock size={16} />

          {mission.estimatedMinutes}
          {" "}
          minutes
        </span>

        <span>
          <Users size={16} />
          Parent + child
        </span>

      </div>

      <div className="step-preview">

        <strong>
          Your adventure
        </strong>

        <div className="step-dots">

          {mission.steps.map(
            (_, index) => (
              <span
                key={index}
                className="step-dot"
              >
                {index + 1}
              </span>
            )
          )}

        </div>

        <small>
          {mission.steps.length}
          {" "}
          movement challenges
        </small>

      </div>

      <div className="benefit-box">

        <strong>
          What your child gets from it
        </strong>

        <p>
          {mission.benefit}
        </p>

      </div>

      <button
        className="primary-button large"
        onClick={onStart}
      >

        <Play
          size={21}
          fill="currentColor"
        />

        Start the story

      </button>

    </div>
  );
}