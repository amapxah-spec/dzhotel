
import { GoogleGenAI } from "@google/genai";
import { ROOMS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getTravelAdvice(userMessage: string) {
  const roomContext = JSON.stringify(ROOMS.map(r => ({
    name: r.name,
    price: r.price,
    capacity: r.capacity,
    amenities: r.amenities.join(', ')
  })));

  const systemInstruction = `
    Та Nomad Luxury Resort-ийн туслах байна. Хэрэглэгчид өрөөний мэдээлэл, үнэ тариф, байршлын талаар зөвлөгөө өгнө.
    Өрөөний мэдээлэл: ${roomContext}
    Хариултыг Монгол хэлээр, маш найрсаг, мэргэжлийн түвшинд өгнө үү.
    Хэрэв хэрэглэгч үнэ асуувал Төгрөгөөр (₮) хариулна.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "Уучлаарай, одоогоор хариулах боломжгүй байна.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Сүлжээний алдаа гарлаа. Та дараа дахин оролдоно уу.";
  }
}
