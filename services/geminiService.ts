import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateStrategyAdvice = async (userQuery: string): Promise<string> => {
  if (!apiKey) {
    return "Demo Mode Offline: Please configure the API_KEY to consult the SlotBot AI.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userQuery,
      config: {
        systemInstruction: `You are SlotBot, a highly advanced AI developed to mathematically analyze online casino bonuses, RTP (Return to Player), and volatility. 
        
        Your persona is:
        - Analytical and precise.
        - Focused on 'Positive EV' (Expected Value).
        - Slightly robotic but helpful.
        
        The user is asking a question about gambling strategy or how the bot works.
        Keep answers short (under 60 words), punchy, and focus on the math/automation advantage.
        Disclaimer: Always remind them briefly that gambling involves risk.
        `,
        temperature: 0.7,
      }
    });

    return response.text || "Analysis complete. Optimal strategy calculated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to Neural Net. Please try again later.";
  }
};