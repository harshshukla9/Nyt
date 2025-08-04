# Not Your Type

**Not Your Type** is a web application for prediction markets and social polling, where users are rewarded for thinking differently. Built with Next.js, TypeScript, and thirdweb, it lets you participate in or create polls, vote, and earn rewards for picking the least popular option.

<img width="1470" height="841" alt="Screenshot 2025-08-04 at 3 42 15 PM" src="https://github.com/user-attachments/assets/8e516608-d18d-4281-85b5-b0e51d56ea9c" />

<img width="1470" height="841" alt="Screenshot 2025-08-04 at 3 42 28 PM" src="https://github.com/user-attachments/assets/90e95eac-51f9-497f-a994-150b529d6cd3" />
<img width="1470" height="841" alt="Screenshot 2025-08-04 at 3 42 38 PM" src="https://github.com/user-attachments/assets/042f1f08-3e69-4e9e-ae43-c1d68bb3a8e4" />
<img width="1470" height="841" alt="Screenshot 2025-08-04 at 3 42 53 PM" src="https://github.com/user-attachments/assets/f2b1b908-5e8e-419d-9905-0c65cf2dce02" />
<img width="1470" height="841" alt="Screenshot 2025-08-04 at 3 42 58 PM" src="https://github.com/user-attachments/assets/12a824e6-834f-49c6-b2a7-206eb1f3ecc0" />

<img width="1470" height="841" alt="Screenshot 2025-08-04 at 3 43 07 PM" src="https://github.com/user-attachments/assets/48cb9721-f15b-4710-ab09-f200433f2de4" />

## Features

- **Live Prediction Markets:** Browse and join active polls.
- **Real-Time Voting:** See live stats and trends as users vote.
- **Reward System:** Earn rewards for voting against the crowd.
- **Create Custom Polls:** Launch your own polls with custom options and rewards.
- **Wallet Integration:** Connect with MetaMask, Coinbase, and more via thirdweb.
- **Responsive UI:** Built with Tailwind CSS and Radix UI for a modern, accessible experience.

## 🔗 Contract Info

| Contract Name         | Address                                      | Purpose                         |
|----------------------|----------------------------------------------|---------------------------------|
| `NotYourType`        | `0xad550e091e8eBa780a4D9e7ca93637685eb62938` | Main game market logic          |
| `EtherlinkBettingToken`   | `0xd95c8A535De7b002B5F06a1729F7Ea70FF289D01` | ERC20 token used for buying option shares    |

> Chain ID: `128123` (Etherlink)

## Getting Started

1. **Install dependencies:**
   ```sh
   npm install
   ```
2. **Set up environment variables:**

- Copy .env.example to .env and fill in your NEXT_PUBLIC_THIRDWEB_CLIENT_ID and any other required values.

3. Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Project Structure

```
src/
  app/            # Next.js app directory (pages, layout, styles)
  components/     # UI and feature components (Appbar, MarketCard, etc.)
  lib/            # Utility functions (e.g., className helpers)
  utils/          # Blockchain and API utilities (thirdweb client, dbConnect)
public/           # Static assets
```

- Key Components:
  - **PredictionMarketDashboard**: Main dashboard for browsing and filtering markets.
  - **MarketCard**: Displays individual market details and voting interface.
  - **MarketBuyInterface**: Handles voting and approval transactions.
  - **Appbar**: Navigation and wallet connection.

## Technologies Used

- Next.js
- TypeScript
- thirdweb (Web3 wallet and contract integration)
- Tailwind CSS
- Radix UI
- Lucide Icons
