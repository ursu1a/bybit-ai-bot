import { GoogleGenerativeAI } from "@google/generative-ai";
import { config } from "../config.js";

const genAI = new GoogleGenerativeAI(config.ai.geminiApiKey);

export const aiService = {
   async ask(userPrompt: string, systemPrompt: string, t: (key: string) => string) {
      try {
         const model = genAI.getGenerativeModel({
            model: "gemini-3-flash-preview",
            systemInstruction: systemPrompt,
         });

         const result = await model.generateContent(userPrompt);
         const response = await result.response;
         return response.text();

      } catch (error) {
         console.error("Gemini Error:", error);
         return t("ai_error");
      }
   },

   async analyzeTrend(history: { p: number, t: number }[], t: (key: string) => string) {
        try {
            const model = genAI.getGenerativeModel({ 
                model: "gemini-3-flash-preview",
                systemInstruction: t("ai_analyst_system_prompt") 
            });

            // Format the price history into a readable format for the AI
            const dataSnapshot = history.map(item => {
                const time = new Date(item.t).toLocaleTimeString('ru-RU');
                return `${time}: ${item.p} USDT`;
            }).join("\n");

            const prompt = `
                Проанализируй следующие данные по BTC/USDT за последний период:
                
                ${dataSnapshot}
                
                На основе этих цен:
                1. Определи текущий локальный тренд (рост, падение или боковик).
                2. Оцени волатильность.
                3. Дай краткий совет: стоит ли сейчас открывать позицию или лучше подождать?
            `;

            const result = await model.generateContent(prompt);
            return result.response.text();
        } catch (error) {
            console.error("AI Analysis Error:", error);
            return t("error_ai_analysis");
        }
    }
};