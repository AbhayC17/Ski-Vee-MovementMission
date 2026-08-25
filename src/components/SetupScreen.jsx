import {
  Sparkles,
  Clock,
  Users,
  Heart,
  ArrowRight
} from "lucide-react";

import { getProgression } from "../data/progression";

export default function SetupScreen({
  preferences,
  setPreferences,
  characters,
  settings,
  onStart,
  loading,
  error
}) {
  const profile =
    getProgression(
      preferences.age
    );

  return (
    <div className="setup-card">

      <div className="eyebrow">
        <Sparkles size={16} />
        Create a new adventure
      </div>

      <h1>
        Make your child the{" "}
        <span>hero</span> of the story.
      </h1>

      <p className="lead">
        Every mission grows with your child.
        Younger children get shorter, simpler
        adventures. Older children get longer,
        more challenging missions.
      </p>

      {/* AGE */}

      <section className="setup-section">

        <h2>Child's age</h2>

        <div className="choice-row">

          {[2, 3, 4, 5, 6, 7, 8].map(
            (age) => (
              <button
                key={age}
                className={`choice ${
                  preferences.age === age
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  setPreferences({
                    ...preferences,
                    age
                  })
                }
              >
                {age}
              </button>
            )
          )}

        </div>

      </section>

      {/* PROGRESSION PREVIEW */}

      <div className="progression-preview">

        <div className="progression-icon">
          ⭐
        </div>

        <div>

          <strong>
            {profile.name}
          </strong>

          <p>
            {profile.steps} movement steps
            {" • "}
            {profile.duration.min}–
            {profile.duration.max} minutes
          </p>

        </div>

      </div>

      {/* CHARACTER */}

      <section className="setup-section">

        <h2>Choose a hero</h2>

        <div className="choice-grid">

          {characters.map(
            (character) => (

              <button
                key={character.id}
                className={`character-card ${
                  preferences.character.id ===
                  character.id
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  setPreferences({
                    ...preferences,
                    character
                  })
                }
              >

                <span>
                  {character.emoji}
                </span>

                <strong>
                  {character.name}
                </strong>

              </button>

            )
          )}

        </div>

      </section>

      {/* SETTING */}

      <section className="setup-section">

        <h2>Choose an adventure</h2>

        <div className="choice-grid">

          {settings.map(
            (setting) => (

              <button
                key={setting.id}
                className={`character-card ${
                  preferences.setting.id ===
                  setting.id
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  setPreferences({
                    ...preferences,
                    setting
                  })
                }
              >

                <span>
                  {setting.emoji}
                </span>

                <strong>
                  {setting.name}
                </strong>

              </button>

            )
          )}

        </div>

      </section>

      <div className="setup-footer">

        <div className="mission-meta">

          <span>
            <Clock size={17} />
            {profile.duration.min}–
            {profile.duration.max} min
          </span>

          <span>
            <Users size={17} />
            Parent + child
          </span>

          <span>
            <Heart size={17} />
            Movement + play
          </span>

        </div>

        <button
          className="primary-button"
          onClick={onStart}
          disabled={loading}
        >

          {loading
            ? "Creating adventure..."
            : (
              <>
                Create My Mission
                <ArrowRight size={20} />
              </>
            )
          }

        </button>

      </div>

      {error && (
        <div className="error-box">
          {error}
        </div>
      )}

      <p className="safety-note">
        A grown-up should stay with the child
        during the mission. Keep the play area
        clear and stop if anything feels
        uncomfortable.
      </p>

    </div>
  );
}