import { GoogleGenerativeAI } from "@google/generative-ai";
import { SCHOOL_MANUAL } from "@/lib/knowledge";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: `Ets un assistent logístic. Usa aquest manual resumit: ${SCHOOL_MANUAL}`,
    generationConfig: {
        maxOutputTokens: 1000,
        temperature: 0.8,
    },
});

