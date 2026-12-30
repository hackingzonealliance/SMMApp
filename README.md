# Boostora

Modern SMM panel UI for Telegram Mini App and web. Grow Telegram,
Instagram, YouTube, TikTok, X, Facebook, WhatsApp and Spotify from one panel.

UI only for now. All data lives in `data.js` as structured mock data, ready
to swap with API responses. No real orders or payments yet.

## Run locally

```bash
python3 -m http.server 8000
```

Open http://localhost:8000

## Structure

- `index.html` shell, Telegram WebApp script, navigation and sheet containers
- `styles.css` design system, deep navy, pill actions, floating glass nav
- `data.js` platforms, services, orders, transactions, tickets, FAQs
- `app.js` rendering and interactions for every screen

## Screens

Home, Services catalogue with search and filters, New Order with live price,
Orders with progress and detail sheet, Wallet with payment methods and
transactions, Account with referral and settings, Support with tickets and FAQ.
