# Bybit AI Bot

A Telegram bot that connects to the **Bybit** exchange and uses **Google Gemini** AI to answer questions, check balances, and perform technical analysis on live BTC/USDT price data cached in Redis.

## Features

- 💬 AI-powered chat assistant (Gemini)
- 📊 Technical analysis of BTC/USDT price history (`/forecast`)
- 💰 Bybit wallet balance lookup (`/balance`)
- 🌍 Multilingual support (English & Russian via Fluent)
- 🔒 User allowlist — only permitted Telegram user IDs can interact
- 🐳 Fully Dockerized with Docker Compose

## Requirements

- Docker & Docker Compose
- Telegram Bot Token ([@BotFather](https://t.me/BotFather))
- Bybit API key & secret
- Google Gemini API key

## Getting Started

### 1. Clone the repository

```bash
git clone <repo-url>
cd bybit-ai-bot
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and fill in the required values:

```env
# Telegram
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_ALLOWED_USER_IDS=123456789,987654321

# Bybit
BYBIT_API_KEY=your_api_key
BYBIT_API_SECRET=your_api_secret
BYBIT_USE_LIVENET=false       # set to true for real trading

# Google Gemini
GEMINI_API_KEY=your_gemini_key
AI_MODEL=gemini-1.5-flash

# App
NODE_ENV=production
APP_LANGUAGE=en               # en | ru
```

### 3. Run with Docker Compose

```bash
docker-compose up -d
```

The bot and Redis will start automatically. View logs with:

```bash
docker-compose logs -f
```

## Development

Run locally with hot-reload (requires Node.js 20+):

```bash
npm install
npx tsx watch src/index.ts
```

Build for production:

```bash
npm run build
```

## Bot Commands

| Command | Description |
|---|---|
| `/start` | Welcome message with current mode |
| `/balance` | Show Bybit USDT wallet balance |
| `/forecast` | AI technical analysis of recent BTC/USDT prices |

## Project Structure

```
src/
├── index.ts              # Entry point / bootstrap
├── bot.ts                # Bot instance, i18n, access middleware
├── config.ts             # Environment config
├── handlers/
│   ├── commands.ts       # /start, /balance, /forecast
│   ├── message.ts        # Free-text AI chat
│   └── callback.ts       # Inline button callbacks
├── services/
│   ├── ai.service.ts     # Gemini AI integration
│   ├── bybit.service.ts  # Bybit API integration
│   └── cache.service.ts  # Redis price cache
└── types/
    └── index.ts          # Shared types

locales/
├── en.ftl                # English translations (Fluent)
└── ru.ftl                # Russian translations (Fluent)
```

## License

ISC
