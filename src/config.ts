export const config = {
    nodeEnv: process.env.NODE_ENV || 'development',
    isDevelopment: process.env.NODE_ENV !== 'production',
    language: process.env.APP_LANGUAGE || 'en',

    telegram: {
        token: getEnv('TELEGRAM_BOT_TOKEN'),
        allowedUserIds: process.env.TELEGRAM_ALLOWED_USER_IDS
            ? process.env.TELEGRAM_ALLOWED_USER_IDS.split(',').map(id => parseInt(id.trim(), 10))
            : [],
    },

    bybit: {
        apiKey: getEnv('BYBIT_API_KEY'),
        apiSecret: getEnv('BYBIT_API_SECRET'),
        useTestnet: process.env.BYBIT_USE_LIVENET !== 'true',
    },

    ai: {
        geminiApiKey: getEnv('GEMINI_API_KEY'),
        model: process.env.AI_MODEL || 'gemini-1.5-flash',
    },
};

/**
 * Helper function to get environment variables with error handling
 */
function getEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`❌ Configuration Error: Environment variable ${name} is not set!`);
    }
    return value;
}