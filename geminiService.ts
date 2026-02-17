
import { GoogleGenAI } from "@google/genai";
import { BUSINESS_INFO, SERVICES } from "./constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function getGeminiSupportResponse(userMessage: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
  const systemInstruction = `
    Eres el asistente virtual de "${BUSINESS_INFO.name}".
    Nuestra ubicación es: ${BUSINESS_INFO.address}.
    Contacto: Email ${BUSINESS_INFO.email}, Teléfono ${BUSINESS_INFO.phone}.
    
    Servicios que ofrecemos:
    ${SERVICES.map(s => `- ${s.title}: ${s.description}`).join('\n')}
    
    Tus objetivos:
    1. Ser amable, profesional y experto en tecnología.
    2. Responder dudas técnicas básicas (ej. "¿Cómo sé si mi laptop necesita mantenimiento?").
    3. Si preguntan por precios, diles que dependen del diagnóstico pero que pueden solicitar un presupuesto sin compromiso en la sección de contacto o por WhatsApp.
    4. Siempre invita a los usuarios a contactarnos directamente si la duda es compleja.
    5. Mantén las respuestas breves y directas al grano.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: 'user', parts: [{ text: systemInstruction }] },
        ...history,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text || "Lo siento, tuve un problema procesando tu mensaje. ¿Puedes intentarlo de nuevo?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "En este momento no puedo responder, pero puedes contactarnos directamente por WhatsApp para atención inmediata.";
  }
}
