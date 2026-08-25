import { useState } from "react";

import {
  Volume2,
  VolumeX,
  Sparkles
} from "lucide-react";

import { characters } from "./data/characters";
import { settings } from "./data/settings";
import { movements } from "./data/movements";
import { getProgression } from "./data/progression";

import {
  generateMission
} from "./services/missionApi";

import SetupScreen from "./components/SetupScreen";
import MissionIntro from "./components/MissionIntro";
import MissionStep from "./components/MissionStep";
import CompleteScreen from "./components/CompleteScreen";

export default function App() {

  const [screen, setScreen] =
    useState("setup");

  const [mission, setMission] =
    useState(null);

  const [stepIndex, setStepIndex] =
    useState(0);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [soundEnabled, setSoundEnabled] =
    useState(false);

  const [preferences, setPreferences] =
    useState({
      age: 3,

      character:
        characters[0],

      setting:
        settings[0]
    });

  async function createMission() {

    setLoading(true);
    setError("");

    try {

      const generatedMission =
        await generateMission({
          age:
            preferences.age,

          character:
            preferences.character.name,

          setting:
            preferences.setting.name
        });

      setMission(
        generatedMission
      );

      setStepIndex(0);

      setScreen("intro");

    } catch (error) {

      setError(
        error.message ||
        "Something went wrong."
      );

    } finally {

      setLoading(false);

    }
  }

  function startStory() {

    setStepIndex(0);
    setScreen("step");

  }

  function completeStep() {

    if (
      stepIndex >=
      mission.steps.length - 1
    ) {

      setScreen("complete");

      return;
    }

    setStepIndex(
      (current) =>
        current + 1
    );
  }

  function restartMission() {

    setStepIndex(0);
    setScreen("intro");

  }

  function chooseAnotherMission() {

    setMission(null);
    setStepIndex(0);
    setScreen("setup");

  }

  function toggleSound() {

    setSoundEnabled(
      (current) => !current
    );

  }

  const currentStep =
    mission?.steps?.[
      stepIndex
    ];

  const currentMovement =
    movements.find(
      (movement) =>
        movement.id ===
        currentStep?.movementId
    );

  const profile =
    getProgression(
      preferences.age
    );

  return (
    <main className="app-shell">

      <div className="ambient ambient-one" />

      <div className="ambient ambient-two" />

      <header className="topbar">

        <button
          className="brand"
          onClick={
            chooseAnotherMission
          }
        >

          <span className="brand-mark">
            <Sparkles size={18} />
          </span>

          Movement Missions

        </button>

        <button
          className="sound-button"
          onClick={toggleSound}
          aria-label="Toggle narration"
        >

          {soundEnabled
            ? <Volume2 size={19} />
            : <VolumeX size={19} />
          }

        </button>

      </header>

      <section className="page">

        {screen === "setup" && (

          <SetupScreen
            preferences={
              preferences
            }
            setPreferences={
              setPreferences
            }
            characters={
              characters
            }
            settings={
              settings
            }
            onStart={
              createMission
            }
            loading={
              loading
            }
            error={
              error
            }
          />

        )}

        {screen === "intro" &&
          mission && (

            <MissionIntro
              mission={
                mission
              }
              character={
                preferences.character
              }
              onStart={
                startStory
              }
            />

          )}

        {screen === "step" &&
          mission &&
          currentStep &&
          currentMovement && (

            <MissionStep
              mission={
                mission
              }
              step={
                currentStep
              }
              stepIndex={
                stepIndex
              }
              movement={
                currentMovement
              }
              onComplete={
                completeStep
              }
            />

          )}

        {screen === "complete" &&
          mission && (

            <CompleteScreen
              mission={
                mission
              }
              onRestart={
                restartMission
              }
              onAnother={
                chooseAnotherMission
              }
            />

          )}

      </section>

    </main>
  );
}