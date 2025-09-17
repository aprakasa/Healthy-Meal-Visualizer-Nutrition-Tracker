
import { GoogleGenAI, Type } from "@google/genai";
import type { RecipeResult, DietaryGoal } from '../types';
import { DIETARY_GOALS } from '../constants';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    recipeName: { type: Type.STRING, description: "A creative and appealing name for the recipe." },
    ingredients: {
        type: Type.ARRAY,
        description: "A list of all ingredients required for the recipe, including their quantity and unit.",
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Name of the ingredient (e.g., 'Chicken Breast', 'Broccoli')." },
            quantity: { type: Type.STRING, description: "Amount of the ingredient (e.g., '150', '1/2', '2-3')." },
            unit: { type: Type.STRING, description: "Unit of measurement (e.g., 'g', 'ml', 'cup', 'cloves', or 'to taste')." }
          },
          required: ['name', 'quantity', 'unit']
        }
    },
    steps: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of simple, easy-to-follow steps for preparing the meal. Must be 5 steps or fewer."
    },
    nutrition: {
      type: Type.OBJECT,
      properties: {
        calories: { type: Type.NUMBER, description: "Estimated total calories for one serving." },
        protein: { type: Type.NUMBER, description: "Estimated grams of protein." },
        carbs: { type: Type.NUMBER, description: "Estimated grams of carbohydrates." },
        fats: { type: Type.NUMBER, description: "Estimated grams of fat." }
      },
      required: ['calories', 'protein', 'carbs', 'fats']
    },
    tip: { type: Type.STRING, description: "A short, actionable tip on how to modify the recipe to better suit the user's dietary goal." },
    imagePrompt: { type: Type.STRING, description: "A detailed, descriptive prompt for an image generation AI to create a vibrant, appetizing, and realistic photo of the final dish, styled in a bright and healthy way on a clean, light-colored background. Include details about plating and garnishes." }
  },
  required: ['recipeName', 'ingredients', 'steps', 'nutrition', 'tip', 'imagePrompt']
};


export const generateMealPlan = async (ingredients: string, goal: DietaryGoal): Promise<RecipeResult> => {
  const goalLabel = DIETARY_GOALS.find(g => g.value === goal)?.label || 'none';

  const prompt = `
You are a creative and health-conscious chef.
Based on the following ingredients and dietary goal, generate a simple, healthy, and delicious recipe.

Ingredients: ${ingredients}
Dietary Goal: ${goalLabel}

The recipe must take under 30 minutes to prepare and have 5 steps or fewer.
Your response MUST be a valid JSON object that follows the provided schema.
`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText) as RecipeResult;
    return result;

  } catch (error) {
    console.error("Error generating meal plan:", error);
    throw new Error("Failed to generate meal plan. The model might be unable to create a recipe from the provided ingredients.");
  }
};

export const generateFoodImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '1:1',
      },
    });
    
    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
      throw new Error("No image was generated.");
    }

  } catch (error) {
    console.error("Error generating image:", error);
    throw new Error("Failed to generate recipe image.");
  }
};