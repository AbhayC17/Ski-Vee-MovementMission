import {
  useEffect,
  useState
} from "react";

import {
  ArrowRight,
  Check
} from "lucide-react";

import ProgressBar from "./ProgressBar";

export default function MissionStep({
  mission,
  step,
  stepIndex,
  movement,
  onComplete
}) {

  const [timer, setTimer] =
    useState(
      movement.type === "timer"
        ? movement.value
        : null
    );

  const [timerStarted, setTimerStarted] =
    useState(false);

  const [repsCompleted, setRepsCompleted] =
    useState(0);

  const timerFinished =
    movement.type !== "timer" ||
    timer === 0;

  const repsFinished =
    movement.type !== "reps" ||
    repsCompleted >= movement.value;

  const activityFinished =
    timerFinished &&
    repsFinished;

  useEffect(() => {

    if (
      movement.type !== "timer" ||
      !timerStarted ||
      timer === 0
    ) {
      return;
    }

    const interval =
      setInterval(() => {

        setTimer(
          (current) => {

            if (current <= 1) {
              clearInterval(
                interval
              );

              return 0;
            }

            return current - 1;
          }
        );

      }, 1000);

    return () =>
      clearInterval(interval);

  }, [
    timerStarted,
    movement.type
  ]);

  function handleRep() {

    setRepsCompleted(
      (current) =>
        Math.min(
          current + 1,
          movement.value
        )
    );

  }

  return (
    <div className="mission-card step-card">

      <ProgressBar
        current={
          stepIndex + 1
        }
        total={
          mission.steps.length
        }
      />

      <div className="step-content">

        <div className="story-art">
          {movement.emoji}
        </div>

        <div className="step-story">

          <div className="eyebrow">
            📖 The story continues
          </div>

          <h1>
            {step.title}
          </h1>

          <p className="story-text">
            {step.story}
          </p>

        </div>

        <div className="movement-box">

          <div className="movement-label">
            YOUR TURN
          </div>

          <h2>
            {movement.name}
          </h2>

          <p>
            {movement.instruction}
          </p>

          {/* TIMER MOVEMENT */}

          {movement.type === "timer" && (

            <div
              className={`timer ${
                timer === 0
                  ? "done"
                  : ""
              }`}
            >

              {!timerStarted ? (

                <button
                  className="timer-start"
                  onClick={() =>
                    setTimerStarted(true)
                  }
                >
                  Start
                </button>

              ) : timer === 0 ? (

                <Check size={40} />

              ) : (

                `${timer}s`

              )}

            </div>

          )}

          {/* REP MOVEMENT */}

          {movement.type === "reps" && (

            <div className="rep-area">

              <div className="rep-count">

                {repsCompleted}
                {" / "}
                {movement.value}

              </div>

              {!repsFinished && (

                <button
                  className="rep-button"
                  onClick={
                    handleRep
                  }
                >
                  {movement.emoji}
                  {" "}
                  I did one!
                </button>

              )}

              {repsFinished && (
                <div className="activity-done">
                  <Check size={28} />
                  Great job!
                </div>
              )}

            </div>

          )}

        </div>

        <button
          className="primary-button large"
          disabled={
            !activityFinished
          }
          onClick={
            onComplete
          }
        >

          {stepIndex ===
          mission.steps.length - 1
            ? "Finish the adventure"
            : "Continue the story"
          }

          <ArrowRight size={20} />

        </button>

      </div>

    </div>
  );
}