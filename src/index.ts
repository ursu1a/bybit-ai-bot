import { bot, setBotCommands } from "./bot.js";
import { handleTextMessage } from "./handlers/message.js";
import { handleBalanceCommand, handleForecastCommand, handleStartCommand } from "./handlers/commands.js";
import { collectorService } from "./services/collector.service.js";

/**
 * Main bootstrap function to initialize the bot, register handlers, and start polling for updates.
 */
async function bootstrap() {
    try {
        // Register command handlers
        bot.command("start", handleStartCommand);
        bot.command("balance", handleBalanceCommand);
        bot.command("forecast", handleForecastCommand);
        
        // Register message handler for text messages
        bot.on("message:text", handleTextMessage);

        // Start the data collector in the background with a 10-second interval
        collectorService.start(10000);

        // Start the bot with options to drop pending updates and log startup info
        await bot.start({
            drop_pending_updates: true,
            onStart: async (info) => {
                await setBotCommands();
                console.log(`✅ Bot @${info.username} is running!`);
            }
        });

    } catch (error) {
        console.error("🚀 Bootstrap Error:", error);
        process.exit(1);
    }
}

bootstrap();