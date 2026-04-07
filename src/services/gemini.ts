import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface MuscleAnalysis {
  muscleMassEstimate: string;
  bodyFatEstimate: string;
  muscleDefinition: "Low" | "Moderate" | "High" | "Elite";
  keyObservations: string[];
  recommendations: string[];
}

export async function analyzeMuscleMass(base64Image: string): Promise<MuscleAnalysis> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Image.split(",")[1] || base64Image,
          },
        },
        {
          text: `Analyze this image for body composition and muscle mass. 
          Provide an estimate of muscle mass and body fat percentage (as ranges if needed).
          Identify muscle definition level.
          List key observations about muscle groups (e.g., core, delts, quads).
          Provide 3-4 actionable fitness recommendations based on the visual assessment.
          
          IMPORTANT: This is for educational/fitness tracking purposes only. 
          Return the response in JSON format.`,
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          muscleMassEstimate: { type: Type.STRING },
          bodyFatEstimate: { type: Type.STRING },
          muscleDefinition: { 
            type: Type.STRING,
            enum: ["Low", "Moderate", "High", "Elite"]
          },
          keyObservations: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          recommendations: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
        },
        required: ["muscleMassEstimate", "bodyFatEstimate", "muscleDefinition", "keyObservations", "recommendations"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
}
