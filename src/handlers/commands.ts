import { bybitService } from "../services/bybit.service.js";
import { aiService } from "../services/ai.service.js";
import type { MyContext } from "../types/index.js";
import { config } from '../config.js';
import { cacheService } from "../services/cache.service.js";

export async function handleStartCommand(ctx: MyContext) {
   const mode = config.bybit.useTestnet
      ? ctx.t("mode_testnet")
      : ctx.t("mode_mainnet");

   await ctx.reply(ctx.t("welcome", { mode }), {
      parse_mode: "HTML",
   });

   await ctx.reply(ctx.t("start_instructions"));
}

export async function handleBalanceCommand(ctx: MyContext) {
   try {
      await ctx.replyWithChatAction("typing");

      const balance = await bybitService.getWalletBalance("USDT");

      await ctx.reply(ctx.t("balance_info", {
         total: balance.totalWalletBalance,
         available: balance.totalAvailableBalance
      }));
   } catch {
      await ctx.reply(ctx.t("error"));
   }
}

export async function handleForecastCommand(ctx: MyContext) {
    try {
        await ctx.replyWithChatAction("typing");

         // Get price history from cache
        const history = await cacheService.getPriceHistory("BTCUSDT");

        if (history.length < 5) {
            return await ctx.reply(ctx.t("forecast_not_enough_data"));
        }

        // 2. Send to Gemini for analysis
        const analysis = await aiService.analyzeTrend(history, (k) => ctx.t(k));

        // 3. Display the result
        await ctx.reply(`<b>📊 BTC/USDT Analysis</b>\n\n${analysis}`, { parse_mode: "HTML" });

    } catch (error) {
        console.error("Forecast Error:", error);
        await ctx.reply("Failed to perform market analysis.");
    }
}