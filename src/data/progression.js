export const progression = {
  2: {
    age: 2,
    level: 1,
    name: "Little Explorer",

    steps: 4,

    duration: {
      min: 3,
      max: 4
    },

    movementDifficulty: 1,

    movementTime: {
      min: 5,
      max: 10
    },

    repetitions: {
      min: 3,
      max: 5
    },

    storyComplexity: "very_simple",

    storyWords: {
      min: 5,
      max: 12
    },

    challengeTypes: [
      "animal imitation",
      "simple movement",
      "freeze"
    ],

    parentSupport: "high",

    description:
      "Very simple movements with short instructions. Parent demonstrates each activity."
  },

  3: {
    age: 3,
    level: 1,
    name: "Little Explorer",

    steps: 4,

    duration: {
      min: 4,
      max: 5
    },

    movementDifficulty: 1,

    movementTime: {
      min: 5,
      max: 10
    },

    repetitions: {
      min: 3,
      max: 5
    },

    storyComplexity: "very_simple",

    storyWords: {
      min: 6,
      max: 15
    },

    challengeTypes: [
      "animal imitation",
      "simple movement",
      "freeze"
    ],

    parentSupport: "high",

    description:
      "Very simple movements and short story sections."
  },

  4: {
    age: 4,
    level: 2,
    name: "Brave Explorer",

    steps: 5,

    duration: {
      min: 5,
      max: 6
    },

    movementDifficulty: 2,

    movementTime: {
      min: 8,
      max: 12
    },

    repetitions: {
      min: 4,
      max: 6
    },

    storyComplexity: "simple",

    storyWords: {
      min: 10,
      max: 20
    },

    challengeTypes: [
      "animal imitation",
      "jumping",
      "balancing",
      "walking"
    ],

    parentSupport: "medium",

    description:
      "More variety and slightly longer challenges."
  },

  5: {
    age: 5,
    level: 2,
    name: "Brave Explorer",

    steps: 6,

    duration: {
      min: 6,
      max: 7
    },

    movementDifficulty: 2,

    movementTime: {
      min: 8,
      max: 15
    },

    repetitions: {
      min: 5,
      max: 7
    },

    storyComplexity: "simple",

    storyWords: {
      min: 12,
      max: 24
    },

    challengeTypes: [
      "jumping",
      "balancing",
      "animal movement",
      "quick movement"
    ],

    parentSupport: "medium",

    description:
      "Children can handle more varied movements and slightly longer story sections."
  },

  6: {
    age: 6,
    level: 3,
    name: "Adventure Hero",

    steps: 7,

    duration: {
      min: 7,
      max: 8
    },

    movementDifficulty: 3,

    movementTime: {
      min: 10,
      max: 15
    },

    repetitions: {
      min: 6,
      max: 8
    },

    storyComplexity: "moderate",

    storyWords: {
      min: 15,
      max: 30
    },

    challengeTypes: [
      "speed",
      "balance",
      "jumping",
      "animal movement",
      "direction changes"
    ],

    parentSupport: "medium",

    description:
      "Introduces more coordination, balance and faster movements."
  },

  7: {
    age: 7,
    level: 3,
    name: "Adventure Hero",

    steps: 8,

    duration: {
      min: 8,
      max: 9
    },

    movementDifficulty: 3,

    movementTime: {
      min: 10,
      max: 20
    },

    repetitions: {
      min: 6,
      max: 10
    },

    storyComplexity: "moderate",

    storyWords: {
      min: 18,
      max: 35
    },

    challengeTypes: [
      "speed",
      "balance",
      "jumping",
      "coordination",
      "direction changes"
    ],

    parentSupport: "low",

    description:
      "More challenging movements and story-based challenges."
  },

  8: {
    age: 8,
    level: 4,
    name: "Mission Master",

    steps: 10,

    duration: {
      min: 9,
      max: 11
    },

    movementDifficulty: 4,

    movementTime: {
      min: 15,
      max: 25
    },

    repetitions: {
      min: 8,
      max: 12
    },

    storyComplexity: "advanced",

    storyWords: {
      min: 20,
      max: 40
    },

    challengeTypes: [
      "speed",
      "balance",
      "jumping",
      "coordination",
      "direction changes",
      "memory challenge",
      "hero challenge"
    ],

    parentSupport: "low",

    description:
      "Longer missions with varied movement challenges and more engaging story progression."
  }
};

export function getProgression(age) {
  return (
    progression[Number(age)] ||
    progression[3]
  );
}