# React Dashboard - Rota-v1

## Setup

```bash
cd frontend
npm install
npm run dev
```

Opens at: http://localhost:3000

## Features

- 🇹🇷 Turkish Dividend Stocks Watchlist
- 📊 Real-time API Statistics
- 🌙 Dark/Light Mode Toggle
- 📈 Price Charts (Recharts)
- ⚡ Rate Limiter Integration

## Tech Stack

- React 18 + TypeScript
- Vite (build)
- Tailwind CSS
- Recharts
- React Query
- Zustand

## Backend Integration

Proxies `/api` calls to `http://localhost:8000` (FastAPI backend)

## Key Files

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/         # Button, Card, MetricCard
│   │   ├── dashboard/  # StockCard
│   │   └── charts/     # PriceChart, ApiStatsChart
│   ├── pages/
│   │   └── Dashboard.tsx
│   ├── services/
│   │   ├── api.ts      # API calls
│   │   └── mockData.ts # Mock data
│   ├── types/
│   │   └── financial.types.ts
│   └── utils/
│       └── formatters.ts
├── package.json
├── tailwind.config.js
└── vite.config.ts
```
