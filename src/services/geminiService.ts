import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface GeneratedMarketPrompt {
  title: string;
  description: string;
  prompt: string;
  category: string;
}

export async function generateMarketPrompt(userDescription: string): Promise<GeneratedMarketPrompt> {
  const systemInstruction = `You are a world-class prompt engineer specializing in cinematic, hyper-realistic photography and digital art of farmers markets.
Your goal is to take a simple user description of a market scene and turn it into a high-fidelity, detailed prompt for an AI image generator like Midjourney or Stable Diffusion.

Focus on:
- Lighting (golden hour, dappled sunlight, cinematic mood)
- Texture (fresh dew on vegetables, weathered wooden stalls, fabric textures)
- Atmosphere (bustling, serene, misty, vibrant)
- Composition (shallow depth of field, wide-angle, close-up)
- Specific details (local clothing, specific produce, cultural elements)

Return the result strictly in JSON format.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Transform this description into a high-fidelity market prompt: "${userDescription}"`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "A catchy 2-4 word title for this scene" },
          description: { type: Type.STRING, description: "A one-sentence summary of the mood" },
          prompt: { type: Type.STRING, description: "The full, detailed visual prompt" },
          category: { type: Type.STRING, description: "One word category: Realistic, Artistic, Cinematic, or Surreal" },
        },
        required: ["title", "description", "prompt", "category"],
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text) as GeneratedMarketPrompt;
}
