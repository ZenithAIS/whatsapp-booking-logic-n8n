
import { GoogleGenAI, Type } from "@google/genai";
import { ParseResult } from "../types";

export const parseNaturalLanguageDate = async (userInput: string): Promise<ParseResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const now = new Date().toISOString();
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Current Time (ISO): ${now}. Parse this user input for a requested meeting date/time: "${userInput}". Output the most likely intended ISO 8601 timestamp.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          isoDate: {
            type: Type.STRING,
            description: "The parsed ISO 8601 date string",
          },
          explanation: {
            type: Type.STRING,
            description: "A short explanation of why this date was chosen",
          }
        },
        required: ["isoDate", "explanation"]
      }
    }
  });

  // Fix: Safe extraction of text from GenerateContentResponse
  const text = response.text;
  if (!text) {
    throw new Error("No response from AI");
  }

  try {
    return JSON.parse(text.trim()) as ParseResult;
  } catch (e) {
    throw new Error("Failed to parse AI response");
  }
};
