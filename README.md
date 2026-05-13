# StellarPay Links

**Shareable payment request links for the Stellar network.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Network: Stellar](https://img.shields.io/badge/Stellar-Network-06b6d4)](https://stellar.org)
[![Drips Wave 5](https://img.shields.io/badge/Drips-Wave%205-orange)](https://drips.network)

---

## The Problem

Requesting a Stellar payment today requires the payer to know your address, manually enter the amount, select the right asset, and add the correct memo. Getting any of those wrong means the payment fails or gets lost.

Stripe solves this for card payments with shareable payment links. Nothing equivalent exists for Stellar.

---

## What StellarPay Links Does

Create a payment request URL in 30 seconds. Share it anywhere. The recipient clicks the link, sees a pre-filled payment card, connects their Freighter wallet, and sends in one click.

**Example link:**
```
https://stellarpay.klyvora.com/pay?to=GABCD...&amount=100&asset=USDC&memo=Invoice-42&network=testnet
```

No server. No custody. No accounts required. All payment parameters live in the URL. The payer's funds go directly on the Stellar network.

---

## Use Cases

- Freelancer sends an invoice link to a client
- DAO pays a contributor with a pre-filled link
- Merchant generates a checkout link for a specific order
- Anchor accepts deposits via shareable link with correct memo
- Developer tests Stellar payment flows without building a UI

---

## Features

- Connect Freighter to auto-fill your address as recipient
- Supports XLM, USDC, EURC, BTC, ETH, and any custom SEP-41 asset
- Optional memo (up to 28 characters)
- Optional link label for display
- QR code generated automatically for mobile payment
- Works on Testnet and Mainnet
- Payment confirmation with Stellar Expert transaction link

---

## Quick Start

```bash
git clone https://github.com/Klyvora/stellarpay-links.git
cd stellarpay-links
npm install
cp .env.example .env.local
npx next dev
```

Open `http://localhost:3000` to create payment links.
Open `http://localhost:3000/pay?to=G...&amount=10&asset=XLM&network=testnet` to test the pay page.

---

## How It Works

**Create page (`/`):**
Fill in recipient, amount, asset, memo. Click Generate. A URL is built from your parameters and displayed with a copy button and QR code.

**Pay page (`/pay?...`):**
URL parameters are decoded and validated. The payment card shows who is being paid, how much, and in what asset. The payer connects Freighter and clicks Send. The app builds the transaction, Freighter signs it, and the app submits it to Horizon.

No server is involved at any point. Everything runs in the browser.

---

## Repository

GitHub: [https://github.com/Klyvora/stellarpay-links](https://github.com/Klyvora/stellarpay-links)

Organization: [Klyvora](https://github.com/Klyvora) | Maintainer: [@mubking](https://github.com/mubking)

---

## License

MIT