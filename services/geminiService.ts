
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const modelName = "gemini-2.5-flash";

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    analysis: {
      type: Type.OBJECT,
      properties: {
        intent: { type: Type.STRING },
        complexity: { type: Type.STRING, enum: ["Simple", "Complex", "Sensitive"] },
        sentiment: { type: Type.STRING, enum: ["Positive", "Neutral", "Negative", "Frustrated"] },
        requiresEscalation: { type: Type.BOOLEAN },
        reasoning: { type: Type.STRING }
      },
      required: ["intent", "complexity", "sentiment", "requiresEscalation", "reasoning"],
    },
    responseText: { type: Type.STRING }
  },
  required: ["analysis", "responseText"],
};

export interface GeminiResponse {
  analysis: AnalysisData;
  responseText: string;
}

export const sendMessageToGemini = async (
  userMessage: string,
  history: string[],
  specificContext?: string,
  audioBase64?: string
): Promise<GeminiResponse> => {
  try {
    const systemInstruction = `
      Eres 'OmniBot', el agente de IA de NeoNexus S.A.C. 

      FLUJO DE RECLAMOS:
      - Si el usuario escribe '2', 'Reclamo' o similares, el frontend activará el modo ticket.
      - Tu respuesta debe ser empática y guiar al usuario a explicar su problema.
      
      ALCANCE:
      1. Solo productos NeoNexus: Laptop NeoBlade X1, Auriculares Sonic Pro, SmartWatch Nexus V3, Teclado RGB.
      2. No respondas temas ajenos a la tecnología NeoNexus.
      
      TONO: Corporativo y servicial.
    `;

    const parts: any[] = [{ text: `Historial: ${history.join("\n")}\nEntrada: ${userMessage}` }];
    
    if (audioBase64) {
      parts.push({
        inlineData: { mimeType: "audio/webm", data: audioBase64 }
      });
    }

    const response = await ai.models.generateContent({
      model: modelName,
      contents: { parts },
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema,
        temperature: 0.1,
      },
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    return {
      analysis: { intent: "Error", complexity: "Simple", sentiment: "Neutral", requiresEscalation: false, reasoning: "Error" },
      responseText: "Disculpa, tengo problemas técnicos."
    };
  }
};
