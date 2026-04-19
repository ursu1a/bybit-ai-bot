import { Bot } from "grammy";
import { config } from "./config.js";
import { I18n } from "@grammyjs/i18n";
import type { MyContext } from "./types/index.js";

// Localization setup
const i18n = new I18n<MyContext>({
    defaultLocale: config.language,
    localeNegotiator: (ctx) => config.language,
    directory: "locales",
    useSession: false,
});

// Telegram Bot Client
const bot = new Bot<MyContext>(config.telegram.token);

bot.use(i18n);

// Middleware to restrict access to allowed users only
bot.use(async (ctx, next) => {
    const userId = ctx.from?.id;
    if (userId && config.telegram.allowedUserIds.includes(userId)) {
        return next(); // User is allowed, proceed to the next middleware/handler
    }
    await ctx.reply(ctx.t("access_denied"));
});

/**
 * Set bot commands for both Russian and English languages
 */
async function setBotCommands() {
    await bot.api.setMyCommands([
        { command: "start", description: "Запустить бота" },
        { command: "balance", description: "Мой баланс на Bybit" },
        { command: "forecast", description: "Прогноз по рынку от ИИ" },
    ], { language_code: "ru" });

    await bot.api.setMyCommands([
        { command: "start", description: "Start the bot" },
        { command: "balance", description: "My Bybit balance" },
         { command: "forecast", description: "Market forecast from AI" },
    ]);
}

export { bot, setBotCommands };
