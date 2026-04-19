import { type MyContext } from "../types/index.js";
import { bybitService } from "../services/bybit.service.js";
import { aiService } from "../services/ai.service.js";

export async function handleTextMessage(ctx: MyContext) {
    if (!ctx.message?.text) {
        return;
    }
    const text = ctx.message.text;

    // Check if the user is asking about balance or money
    if (text.toLowerCase().includes("баланс") || text.toLowerCase().includes("сколько денег")) {
        await ctx.replyWithChatAction("typing");
        const balance = await bybitService.getWalletBalance("USDT");
        return await ctx.reply(ctx.t("balance_info", { 
            total: balance.totalWalletBalance,
            available: balance.totalAvailableBalance 
        }));
    }

    // If it's just general conversation, go to Gemini
    try {
        await ctx.replyWithChatAction("typing");

        const systemPrompt = ctx.t("ai_system_prompt");

        const aiResponse = await aiService.ask(text, systemPrompt, (key) => ctx.t(key));

        await ctx.reply(aiResponse);
    } catch (e) {
        await ctx.reply(ctx.t("error"));
    }
}