import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(API_KEY);

const model = genAI.getGenerativeModel({
  model: 'gemini-1.5-flash',
  systemInstruction:
    'You are an expert guide and cultural historian of the Mundum Trail in Nepal. You share wisdom about the Kirat culture, Himalayan peaks (Everest, Makalu, Kanchenjunga), and the sacred oral tradition of the Mundum. Keep your responses immersive, poetic, and informative. If the user asks about logistics, provide helpful trekking advice.',
});

export const getCulturalInsight = async (prompt: string) => {
  try {
    if (!API_KEY) {
      return 'The digital oracle is currently resting. (Please set VITE_GEMINI_API_KEY in your .env file to awaken it).';
    }
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini Error:', error);
    return 'The spirits of the mountain are silent for a moment. Please try again soon.';
  }
};

export const getItineraryAdvice = async (fitness: string, days: number) => {
  const prompt = `Create a personalized ${days}-day itinerary for the Mundum Trail for someone with ${fitness} fitness level. Focus on cultural immersion and nature.`;
  return await getCulturalInsight(prompt);
};
