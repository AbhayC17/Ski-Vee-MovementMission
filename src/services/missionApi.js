export async function generateMission(
  preferences
) {
  const response = await fetch(
    "/api/generate-mission",
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json"
      },

      body: JSON.stringify(
        preferences
      )
    }
  );

  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error(
      "The server returned an invalid response."
    );
  }

  if (!response.ok) {
    throw new Error(
      data.error ||
      "Unable to create the mission."
    );
  }

  if (!data.mission) {
    throw new Error(
      "No mission was generated."
    );
  }

  return data.mission;
}