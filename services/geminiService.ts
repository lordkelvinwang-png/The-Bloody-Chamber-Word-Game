import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const generateNarrative = async (
  context: string,
  baseText: string,
  stats: { obedience: number; knowledge: number }
): Promise<string> => {
  if (!API_KEY) {
    return baseText;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    
    const prompt = `
      Rewrite the following story segment into a grounded, realistic Gothic narrative paragraph.
      Style: Direct, gritty, sensory. Avoid flowery adjectives, purple prose, or overly poetic metaphors.
      Focus on: Weight, texture, cold stone, the metallic smell of blood, and the oppressive silence of the castle.
      
      Scene Context: ${context}
      Action: ${baseText}
      
      Player Stats (influence the tone):
      - Obedience: ${stats.obedience}
      - Knowledge: ${stats.knowledge}

      Requirement:
      - Use second person ("You").
      - Max 60 words.
      - No questions or choices.
      - Make it feel like a "preset" description from a historical text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.4,
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    const result = response.text?.trim();
    return result && result.length > 10 ? result : baseText;
  } catch (error) {
    console.warn("Gemini generation failed, using preset text:", error);
    return baseText;
  }
};
