import Groq from "groq-sdk";

import {
  getMovementsForDifficulty
} from "../src/data/movements.js";

import {
  getProgression
} from "../src/data/progression.js";

function buildPrompt({
  age,
  character,
  setting,
  profile,
  movements
}) {
  return `
You are the story engine for a children's
physical activity app.

The child is ALWAYS the main character.

CHILD AGE:
${age}

PROGRESSION LEVEL:
${profile.level}

PROGRESSION NAME:
${profile.name}

NUMBER OF STEPS:
${profile.steps}

TARGET MISSION LENGTH:
${profile.duration.min}-${profile.duration.max} minutes

MOVEMENT DIFFICULTY:
${profile.movementDifficulty}

STORY COMPLEXITY:
${profile.storyComplexity}

PARENT SUPPORT:
${profile.parentSupport}

CHARACTER:
${character}

SETTING:
${setting}

AVAILABLE CHALLENGE TYPES:
${profile.challengeTypes.join(", ")}

STORY LENGTH PER STEP:
Approximately ${profile.storyWords.min}-${profile.storyWords.max} words.

MOVEMENT TIME RANGE:
${profile.movementTime.min}-${profile.movementTime.max} seconds.

REPETITION RANGE:
${profile.repetitions.min}-${profile.repetitions.max} repetitions.

APPROVED MOVEMENTS:
${JSON.stringify(movements, null, 2)}

YOUR TASK:

Create one continuous adventure containing
EXACTLY ${profile.steps} steps.

Every step must follow this pattern:

STORY
↓
MOVEMENT
↓
PARENT CONFIRMS COMPLETION
↓
NEXT STORY

The story should make the movement feel
necessary.

For example:

"The bridge is covered in sleeping fireflies.
The hero needs to cross without waking them."

Movement:
tiptoe

Do NOT simply list unrelated exercises.

The child should feel like they are physically
helping the hero succeed in the story.

IMPORTANT SAFETY RULES:

- Keep activities suitable for a child aged ${age}.
- No dangerous activities.
- No climbing.
- No jumping from furniture.
- No running near stairs.
- No furniture as equipment.
- No special equipment.
- No dangerous obstacles.
- No violence.
- No frightening villains.
- No injuries.
- A parent remains nearby.
- Movements must come ONLY from the approved list.
- NEVER invent a movement.
- Exactly ONE movement per step.
- Do not combine two movements into one step.
- The child must complete the movement before the story continues.

AGE-SPECIFIC RULES:

For younger children:
- Keep sentences very short.
- Use familiar words.
- Make movements playful and obvious.
- Use animal imitation frequently.

For older children:
- Make the story more interesting.
- Give the child a small problem to solve.
- Use more varied movement types.
- Introduce memory, balance or direction challenges.
- Do not make the instructions confusing.

The final step should feel like a satisfying
story climax.

Return ONLY valid JSON.

Required format:

{
  "title": "Adventure title",
  "introduction": "1-2 sentences introducing the adventure",
  "estimatedMinutes": ${profile.duration.max},
  "benefit": "Short parent-friendly explanation",
  "badge": "Short badge name",
  "steps": [
    {
      "title": "Step title",
      "story": "Story section",
      "movementId": "approved movement ID"
    }
  ],
  "completionMessage": "Celebratory message"
}

There MUST be exactly ${profile.steps} objects
inside steps.

Do not return markdown.
`;
}


function validateMission(
  mission,
  profile,
  allowedMovements
) {
  if (
    !mission ||
    !Array.isArray(mission.steps)
  ) {
    throw new Error(
      "Invalid mission structure."
    );
  }

  if (
    mission.steps.length !==
    profile.steps
  ) {
    throw new Error(
      `Expected ${profile.steps} steps but received ${mission.steps.length}.`
    );
  }

  const allowed =
    new Map(
      allowedMovements.map(
        (movement) => [
          movement.id,
          movement
        ]
      )
    );

  const steps =
    mission.steps.map(
      (step, index) => {

        const movement =
          allowed.get(
            step.movementId
          );

        if (!movement) {
          throw new Error(
            `Invalid movement at step ${index + 1}.`
          );
        }

        return {
          title:
            String(
              step.title ||
              `Adventure Step ${index + 1}`
            ),

          story:
            String(
              step.story || ""
            ),

          movementId:
            movement.id,

          instruction:
            movement.instruction,

          movementType:
            movement.type,

          movementValue:
            movement.value
        };
      }
    );

  return {
    title:
      String(
        mission.title ||
        "Your Movement Mission"
      ),

    introduction:
      String(
        mission.introduction ||
        "Your adventure is about to begin!"
      ),

    estimatedMinutes:
      profile.duration.max,

    benefit:
      String(
        mission.benefit ||
        "Build movement and confidence through play."
      ),

    badge:
      String(
        mission.badge ||
        profile.name
      ),

    steps,

    completionMessage:
      String(
        mission.completionMessage ||
        "Amazing! You completed the whole adventure!"
      )
  };
}


function createFallbackMission({
  character,
  setting,
  profile,
  movements
}) {
  const movementPool =
    [...movements]
      .sort(
        (a, b) =>
          a.difficulty -
          b.difficulty
      );

  const selected = [];

  for (
    let i = 0;
    i < profile.steps;
    i++
  ) {
    selected.push(
      movementPool[
        i % movementPool.length
      ]
    );
  }

  const storyTemplates = [
    `Our hero begins the adventure in the ${setting}.`,

    `Something interesting appears ahead. The hero needs to keep moving.`,

    `The path changes. Our hero must use a new way to travel.`,

    `A friendly animal shows the hero what to do next.`,

    `The adventure gets a little more exciting.`,

    `The hero discovers a new part of the ${setting}.`,

    `The final part of the journey is getting closer.`,

    `The hero can see the finish line!`,

    `One last challenge stands in the way.`,

    `The hero is almost home. This is the big finish!`
  ];

  return {
    title:
      `${character}'s ${setting} Adventure`,

    introduction:
      `${character} needs your help! Together, you have a fun adventure to complete.`,

    estimatedMinutes:
      profile.duration.max,

    benefit:
      "Movement, coordination and quality time together.",

    badge:
      profile.name,

    steps:
      selected.map(
        (movement, index) => ({
          title:
            `Adventure Step ${index + 1}`,

          story:
            storyTemplates[
              index %
              storyTemplates.length
            ],

          movementId:
            movement.id,

          instruction:
            movement.instruction,

          movementType:
            movement.type,

          movementValue:
            movement.value
        })
      ),

    completionMessage:
      `Amazing! You helped ${character} complete the entire adventure!`
  };
}


export default async function handler(
  request,
  response
) {
  if (request.method !== "POST") {
    return response
      .status(405)
      .json({
        error:
          "Method not allowed."
      });
  }

  try {
    const {
      age = 3,
      character = "Rabbit",
      setting = "Forest"
    } = request.body || {};

    const numericAge =
      Number(age);

    if (
      numericAge < 2 ||
      numericAge > 8
    ) {
      return response
        .status(400)
        .json({
          error:
            "Age must be between 2 and 8."
        });
    }

    const profile =
      getProgression(
        numericAge
      );

    const allowedMovements =
      getMovementsForDifficulty(
        numericAge,
        profile.movementDifficulty
      );

    if (
      allowedMovements.length === 0
    ) {
      throw new Error(
        "No movements available for this age."
      );
    }

    // Development fallback
    if (!process.env.GROQ_API_KEY) {
      return response.json({
        mission:
          createFallbackMission({
            character,
            setting,
            profile,
            movements:
              allowedMovements
          }),

        fallback: true
      });
    }

    const groq =
      new Groq({
        apiKey:
          process.env.GROQ_API_KEY
      });

    const prompt =
      buildPrompt({
        age: numericAge,
        character,
        setting,
        profile,
        movements:
          allowedMovements
      });

    const completion =
      await groq.chat.completions.create({
        model:
          "llama-3.1-8b-instant",

        temperature: 0.8,

        response_format: {
          type: "json_object"
        },

        messages: [
          {
            role: "system",
            content:
              "You generate safe, age-appropriate interactive children's movement stories. Return JSON only."
          },

          {
            role: "user",
            content: prompt
          }
        ]
      });

    const content =
      completion
        .choices?.[0]
        ?.message
        ?.content;

    if (!content) {
      throw new Error(
        "AI returned no content."
      );
    }

    const generated =
      JSON.parse(content);

    const mission =
      validateMission(
        generated,
        profile,
        allowedMovements
      );

    return response.json({
      mission,
      progression: profile
    });

  } catch (error) {
    console.error(
      "Mission generation error:",
      error
    );

    const body =
      request.body || {};

    const numericAge =
      Number(
        body.age || 3
      );

    const profile =
      getProgression(
        numericAge
      );

    const allowedMovements =
      getMovementsForDifficulty(
        numericAge,
        profile.movementDifficulty
      );

    return response.json({
      mission:
        createFallbackMission({
          character:
            body.character ||
            "Rabbit",

          setting:
            body.setting ||
            "Forest",

          profile,

          movements:
            allowedMovements
        }),

      fallback: true
    });
  }
}