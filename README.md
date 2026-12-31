# TradeRadar

AI-powered stock analysis dashboard for retail investors. Technical analysis, AI picks, smart money tracking, screener, and performance tracking — all in one place.

> **Disclaimer:** TradeRadar is a personal hobby project for learning and research.
> Nothing it shows — including BUY/SELL/HOLD signals and AI-generated analyses — is
> financial or investment advice. Data may be delayed, incomplete or wrong, and LLM
> output can be confidently incorrect. Do your own research; you are solely
> responsible for any trading decisions.

## Features

- **Action Board** — BUY/SELL/HOLD recommendations with entry, target, stop-loss, and risk/reward ratio
- **AI Analysis** — Claude-powered full analysis with SWOT, moat assessment, bull/bear thesis, scenario probabilities, and price timeline (1W/1M/3M)
- **Scanner** — 500+ tickers across priority tiers (T1/T2/T3/Crypto), composite score from -100 to +100
- **Smart Money** — Insider trades, congress trades, whale portfolios
- **Screener** — Filterable stock search by technical and fundamental criteria
- **Heatmap** — Market overview by sector
- **Performance** — Historical AI pick accuracy (win rate, avg gain/loss)
- **Portfolio** — Track your own positions with live P&L
- **Valuation Models** — DCF, Graham Number, Lynch Fair Value
- **Market Regime** — Automatic Bull/Bear/Sideways/Volatile detection

## Tech Stack

- Next.js 16 + TypeScript + Tailwind CSS
- Yahoo Finance, Alpha Vantage, Massive.com for market data
- LiteLLM / OpenAI-compatible API for AI analysis
- `technicalindicators` for RSI, MACD, Bollinger Bands, ADX, ATR, and more

## Getting Started

```bash
git clone https://github.com/niklasmarderx/TradeRadar.git
cd TradeRadar
npm install
```

Create `.env.local`:

```env
# AI Analysis (OpenAI-compatible API — e.g. LiteLLM, OpenAI, Anthropic proxy)
LITELLM_BASE_URL=https://api.openai.com/v1
LITELLM_API_KEY=sk-...
LITELLM_MODEL=gpt-4o

# Alpha Vantage (free key at alphavantage.co)
ALPHA_VANTAGE_API_KEY=...

# Massive.com (optional — extended market data)
MASSIVE_API_KEY=...
```

```bash
npm run dev
# http://localhost:3000
```

Without API keys the scanner runs on Yahoo Finance data. AI analysis and extended data sources are disabled until keys are configured.

## Automated Refresh (optional)

```bash
# Refresh scanner 4x daily (Mon–Fri, market hours)
# Add to crontab -e:
0 9,12,15,18 * * 1-5 /path/to/TradeRadar/scripts/refresh-picks.sh
```

## License

MIT — see [LICENSE](LICENSE). Provided "as is", without warranty of any kind.
