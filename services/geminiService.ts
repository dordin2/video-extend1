import { GoogleGenAI, Modality, Type } from "@google/genai";
import { ImageResolution } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a meditation script based on topic and mood.
 */
export const generateMeditationScript = async (topic: string, mood: string, duration: string): Promise<string> => {
  const ai = getAI();
  const prompt = `Write a soothing, guided meditation script about "${topic}". 
  The mood should be ${mood}. The duration should be approximately ${duration}.
  Structure it with pauses indicated by [PAUSE]. Keep the language simple, calming, and evocative.
  Do not include any intro text like "Here is your script", just the raw script content.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
  });

  return response.text || "Breathe in... Breathe out... (Script generation failed, please try again)";
};

/**
 * Generates a visualization image for the meditation.
 */
export const generateMeditationImage = async (topic: string, mood: string, resolution: ImageResolution): Promise<string | undefined> => {
  const ai = getAI();
  const prompt = `A surreal, calming, high-quality artistic visualization for a meditation on "${topic}". 
  Mood: ${mood}. Soft lighting, ethereal atmosphere, nature elements, abstract serenity. 
  Minimalist, dreamlike, 8k resolution style.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          imageSize: resolution,
          aspectRatio: "16:9",
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Image generation failed:", error);
    // Return a fallback placeholder if generation fails
    return `https://picsum.photos/1920/1080?blur=5`; 
  }
  return undefined;
};

/**
 * Generates speech audio from text using TTS.
 */
export const generateMeditationAudio = async (text: string): Promise<string | undefined> => {
  const ai = getAI();
  
  // Clean text for TTS (remove brackets like [PAUSE])
  const spokenText = text.replace(/\[.*?\]/g, ' ... '); 

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: spokenText }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Fenrir' }, // Fenrir is deep/calming
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      // Convert base64 to Blob URL
      const binaryString = atob(base64Audio);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: 'audio/mp3' }); // Gemini TTS output is often raw, but wrapping in blob works for src
      return URL.createObjectURL(blob);
    }
  } catch (error) {
    console.error("Audio generation failed:", error);
  }
  return undefined;
};

/**
 * Chatbot functionality
 */
export const createChatSession = () => {
  const ai = getAI();
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: "You are a helpful, empathetic wellness assistant. Answer questions about meditation, stress relief, and mindfulness gently.",
    }
  });
};
