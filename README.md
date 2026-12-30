# Boostora

Modern SMM panel for Telegram Mini App and web. Grow Telegram, Instagram,
YouTube, TikTok, X, Facebook, WhatsApp and Spotify from one panel.

Node.js, Vite and React 19, lucide-react icons. UI only for now: the mock
service layer in `src/api` mirrors the future real API, and all catalogue
data lives in `src/data`. No real orders or payments yet.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to `dist/`. Render static site: build command
`npm install && npm run build`, publish path `./dist`.

## Structure

- `src/components` navigation, top bar, sheet, service card, icons
- `src/pages` Home, Services, NewOrder, Orders, Wallet, Account, Support
- `src/data` platforms, services catalogue, mock user/orders/tickets
- `src/api` UI-only mock service layer, ready for real API
- `src/utils` Telegram bridge, formatting
- `src/hooks` keyboard handling
- `src/styles` tokens, components, pages, navigation, polish
- `src/assets` logo

## Screens

Home with balance, platforms, live ticker and popular services. Services
catalogue with search and filters, including detailed Telegram services.
New Order with live price, drip-feed and refill. Orders with progress.
Wallet with UPI, card, USDT, TON and Telegram Stars. Account with referral
and settings. Support with tickets and FAQ.
