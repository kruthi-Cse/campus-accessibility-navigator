import "dotenv/config";
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";
import campusData from "./Data/campusData.json" with { type: "json" };

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Please enter a valid message."
      });
    }

    const response = await ai.models.generateContent({
  model: "gemini-3.1-flash-lite",
  contents: `
You are an AI Campus Accessibility Assistant.

Verified campus information:
${JSON.stringify(campusData)}

User question: ${message}

Answer using only verified campus information.
Never invent locations, facilities or accessible routes.
`,
  config: {
    httpOptions: {
      timeout: 20000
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

    res.json(result);

  } catch (error) {
    console.error("Gemini error:", error);

    res.status(500).json({
      error: "AI assistant could not process your request."
    });
  }
});

app.listen(5000, () => {
  console.log("Campus AI backend running on port 5000");
});

