
import "dotenv/config";
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";
import campusData from "./Data/campusData.json" with { type: "json" };

const app = express();

app.use(cors());
app.use(express.json({ limit: "20mb" }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const conversations = new Map();


// Calculate distance between two campus locations (in metres)
function calculateDistance(location1, location2) {
  const [lat1, lon1] = location1.coordinates;
  const [lat2, lon2] = location2.coordinates;

  const earthRadius = 6371000;

  const toRadians = degree => degree * Math.PI / 180;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
    Math.cos(toRadians(lat2)) *
    Math.sin(dLon / 2) ** 2;

  return 2 * earthRadius *
    Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Find nearby campus locations
function getNearbyLocations(locationName, limit = 5) {
  const location = campusData.locations.find(
    item => item.name.toLowerCase() === locationName.toLowerCase()
  );

  if (!location) return [];

  return campusData.locations
    .filter(item => item.id !== location.id)
    .map(item => ({
      name: item.name,
      distanceInMetres: Math.round(
        calculateDistance(location, item)
      )
    }))
    .sort((a, b) =>
      a.distanceInMetres - b.distanceInMetres
    )
    .slice(0, limit);
}


async function generateWithRetry(request) {
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await ai.models.generateContent(request);
    } catch (error) {
      const isTemporaryError =
        error.status === 503 ||
        error.message?.includes("UNAVAILABLE");

      if (!isTemporaryError || attempt === maxAttempts) {
        throw error;
      }

      console.log(
        `Gemini temporarily unavailable. Retrying (${attempt + 1}/${maxAttempts})...`
      );

      await new Promise(resolve =>
        setTimeout(resolve, 1000 * attempt)
      );
    }
  }
}

const verifiedCampusFacts = `
- The AICTE IDEA Lab is beside the Department of Computer Science and Engineering (CSE) block.
`;

app.post("/api/chat", async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Please enter a valid message."
      });
    }

    if (!sessionId || typeof sessionId !== "string") {
      return res.status(400).json({
        error: "Session ID is required."
      });
    }

    const history = conversations.get(sessionId) || [];
    const nearbyInformation = campusData.locations.map(location => ({
  location: location.name,
  nearbyPlaces: getNearbyLocations(location.name)
}));


    const prompt = `
You are the AI Campus Navigator and Accessibility Assistant for JNNCE.

Your job is to help students, visitors and staff understand and navigate the campus.

VERIFIED CAMPUS INFORMATION:
${JSON.stringify(campusData, null, 2)}
Approximate nearby locations (straight-line distances, not walking distances):
${JSON.stringify(nearbyInformation)}

ADDITIONAL VERIFIED CAMPUS FACTS:
${verifiedCampusFacts}

PREVIOUS CONVERSATION:
${history.map(item =>
  `${item.role}: ${item.content}`
).join("\n")}

CURRENT QUESTION:
${message}

IMPORTANT ANSWERING RULES:

1. LOCATION QUESTIONS:
- When someone asks "Where is the library?", "Where can I find the CSE block?" or similar questions, answer with useful campus location information.
- Use the location name, description and verified nearby landmarks.
- Never answer merely "It is located at JNNCE." The user already knows they are asking about JNNCE.
- Example: "The AICTE IDEA Lab is beside the CSE block."

2. PURPOSE QUESTIONS:
- Answer questions such as "What can I do there?", "What is this place used for?" and "Why should I go there?"
- Use the location's name, description and listed facilities to explain its purpose.
- You may explain obvious, ordinary uses of clearly identified places. For example, students can read and study in a library, eat at a canteen and play basketball at a basketball court.
- Do not invent special services, equipment or facilities.

3. FACILITY QUESTIONS:
- Use the sections and items in the campus data.
- Mention relevant departments, laboratories, offices and facilities.
- Do not list every floor unless the user asks for all facilities.

4. FLOOR QUESTIONS:
- If asked "Which floor is the AI Lab on?", search the sections of the relevant building.
- Mention the correct floor and building.
- If the requested facility is not listed, say its floor is not verified.
- Understand follow-ups such as "What is on the first floor?" using conversation history.

5. NEARBY LOCATION QUESTIONS:
- Use the approximate nearby-location information provided.
- Distances are straight-line estimates, not walking distances.
- Understand questions such as "What is beside it?", "What is near the library?" and "Is it near the CSE block?"
- The AICTE IDEA Lab is beside the CSE block.
- Never describe a place as beside, opposite or inside another place unless that relationship is explicitly verified.

6. DIRECTIONS:
- Recognise questions such as "How do I reach the library from the Main Gate?"
- Set intent to "navigate" for requests asking for directions or routes.
- Use actual route information only if it has been provided to you.
- Coordinates alone do not provide verified walking directions.
- If route instructions are unavailable, explain politely that the route needs to be checked on the campus map.
- Never invent turns, paths, distances or travel times.

7. ACCESSIBILITY:
- true means verified available.
- false means verified unavailable.
- null means not yet verified.
- Never guess wheelchair accessibility, stairs, ramps, shade, lighting, drinking water, restrooms or benches.
- Never claim a route is accessible without verified route information.
- Recognise wheelchair, fewer stairs, shaded routes and safer routes.
- Recognise requests for drinking water, accessible restrooms and resting areas.

8. CONVERSATION:
- Understand follow-up questions using conversation history.
- If the user says "there", "it", "that building" or "what about its floor", identify the relevant previous location.
- Respond naturally to greetings, thanks and goodbyes.
- Answer in simple, friendly, student-friendly English.
- Keep answers concise but useful.
- Never repeat the user's question as the answer.
- Never display coordinates unless explicitly requested.
- If a location or detail is missing, clearly say it is not in the verified campus information.
- Do not make up information just to provide an answer.
- Politely handle unrelated questions.

9. DESTINATION:
- If a campus location is identified, put its exact name in the destination field.
- If no destination is identified, use an empty string.
- For follow-up questions, use the location from conversation history when appropriate.

10. INTENT:
- "navigate" for directions and route requests.
- "question" for campus information, facilities, location and accessibility questions.
- "other" for greetings and unrelated questions.

Return a useful, natural reply in the reply field.
`;

    const response = await generateWithRetry({
      model: "gemini-3.5-flash-lite",

      contents: prompt,

      config: {
        httpOptions: {
          timeout: 60000
        },

        responseMimeType: "application/json",

        responseSchema: {
          type: "OBJECT",
          properties: {
            intent: {
              type: "STRING",
              enum: ["navigate", "question", "other"]
            },

            destination: {
              type: "STRING"
            },

            accessibility_preference: {
              type: "STRING",
              enum: [
                "wheelchair",
                "fewer_stairs",
                "shaded",
                "safer_route",
                "drinking_water",
                "accessible_restroom",
                "resting_area",
                "distance_time",
                "none",
                "unknown"
              ]
            },

            reply: {
              type: "STRING"
            }
          },

          required: [
            "intent",
            "destination",
            "accessibility_preference",
            "reply"
          ]
        }
      }
    });

    const result = JSON.parse(response.text);

    history.push(
      { role: "user", content: message },
      { role: "assistant", content: result.reply }
    );

    conversations.set(sessionId, history.slice(-10));

    res.json(result);

  } catch (error) {
    console.error("Gemini error:", error);

    res.status(500).json({
      error: "AI assistant could not process your request."
    });
  }
});




app.post("/api/transcribe", async (req, res) => {
  try {
    const { audioData, mimeType } = req.body;

    if (!audioData || typeof audioData !== "string") {
      return res.status(400).json({
        error: "No audio was received."
      });
    }

    const audioMimeType = mimeType || "audio/wav";

    const response = await generateWithRetry({
      model: "gemini-3.5-flash-lite",

      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Transcribe the spoken audio accurately.
              Support both English and Kannada.
              Preserve the language spoken.
              Return only the transcription.
              Do not translate the speech.`
            },
            {
              inlineData: {
                mimeType: audioMimeType,
                data: audioData
              }
            }
          ]
        }
      ]
    });

    res.json({
      transcript: response.text.trim()
    });

  } catch (error) {
    console.error("Audio transcription error:", error);

    res.status(500).json({
      error: "Could not transcribe the audio."
    });
  }
});


app.listen(5000, () => {
  console.log("Campus AI backend running on port 5000");
});
