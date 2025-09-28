import { GoogleGenAI, Type } from "@google/genai";
import type { WorkoutPlan } from '../types';

const API_KEY = (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : undefined;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const workoutPlanSchema = {
  type: Type.OBJECT,
  properties: {
    planName: {
      type: Type.STRING,
      description: "A creative and motivational name for the workout plan.",
    },
    description: {
      type: Type.STRING,
      description: "A brief, one-sentence description of the plan's focus.",
    },
    workouts: {
      type: Type.ARRAY,
      description: "A list of exercises for the workout session.",
      items: {
        type: Type.OBJECT,
        properties: {
          exercise: {
            type: Type.STRING,
            description: "The name of the exercise.",
          },
          sets: {
            type: Type.INTEGER,
            description: "The number of sets to perform.",
          },
          reps: {
            type: Type.STRING,
            description: "The number of repetitions per set (e.g., '8-12', '15', 'AMRAP').",
          },
          targetMuscle: {
            type: Type.STRING,
            description: "The primary muscle group targeted by the exercise.",
          },
        },
        required: ["exercise", "sets", "reps", "targetMuscle"],
      },
    },
  },
  required: ["planName", "description", "workouts"],
};


export const generateWorkoutPlan = async (prompt: string): Promise<Omit<WorkoutPlan, 'id'>> => {
  if (!API_KEY) {
    throw new Error("Gemini API key is not configured.");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a workout plan based on the following user request. Ensure the response adheres to the provided JSON schema. User request: "${prompt}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: workoutPlanSchema,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Received an empty response from the API.");
    }
    
    // Clean potential markdown code fences
    const cleanJsonString = text.replace(/^```json\s*|```\s*$/g, '');
    const parsedPlan: Omit<WorkoutPlan, 'id'> = JSON.parse(cleanJsonString);
    
    // Basic validation
    if (!parsedPlan.planName || !Array.isArray(parsedPlan.workouts)) {
      throw new Error("Invalid workout plan structure received from API.");
    }
    
    return parsedPlan;

  } catch (error) {
    console.error("Error generating workout plan:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate workout plan: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the Gemini API.");
  }
};