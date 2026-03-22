
## Project Overview

No Risk Pot is a revolutionary DeFi lottery platform where users can participate in lottery draws without risking their principal investment. Here's how it works:

1. Users purchase lottery tickets using COIN (a BEP-20 token on Binance Smart Chain).
2. The platform admin collects all ticket purchases and invests the pooled funds in liquidity pools or yield farming strategies to generate interest.
3. When a lottery draw occurs, winners are selected and prizes are distributed from the interest earned, not from the principal amount.
4. **Key differentiator:** All users receive their initial investment back, regardless of whether they win or lose the lottery.

### Prize Distribution

- 1st Prize: 50% of the total interest earned
- 2nd Prize: 30% of the total interest earned
- Platform Fee: 20% of the total interest earned goes to the platform owner

This creates a no-loss lottery system where participants can enjoy the excitement of potentially winning while preserving their capital.

## 🪙 Token Information

### COIN Token (BEP-20)

- **Token Standard**: BEP-20 (Binance Smart Chain)
- **Network**: BNB Smart Chain Testnet (Chain ID: 97)
- **Decimals**: 18
- **Total Supply**: 10,000 COIN (initially minted to deployer)
- **Faucet**: Built-in faucet provides 100 free COIN to new users (zero balance only)

### Key Features

- **Zero-loss mechanism**: Users can always claim their initial investment back
- **Interest-based prizes**: Winners receive prizes from generated interest, not principal
- **Built-in faucet**: Easy access to test tokens for new users
- **BEP-20 compatibility**: Standard token interface on Binance Smart Chain

## 🖼️ Project Screenshots

### 🏠 Home Page

**Home Page - View 1**  
![Home Page - View 1](./frontend/public/home1.png)

**Home Page - View 2**  
![Home Page - View 2](./frontend/public/home2.png)

**Home Page - View 3**  
![Home Page - View 3](./frontend/public/home3.png)

### 🎟️ Buy Ticket Page

**Buy Ticket using COIN**  
![Buy Ticket - Step 1](./frontend/public/buy_tkt.png)

### 🛠️ Admin Dashboard

**Admin Page - view-1**  
![Admin Page - Lottery Overview](./frontend/public/adminpage1.png)

**Admin Page - view-2**  
![Admin Page - Manage Tickets](./frontend/public/adminpage2.png)

**Admin Page - view-3**  
![Admin Page - Winners List](./frontend/public/adminpage3.png)

### 💰 Claim Fund Page

**Claim Fund Page**  
![Claim Fund Page](./frontend/public/claim_fund_page.png)

## Project Structure

```
frontend/
├── public/
│   ├── index.html
│   └── *.png (screenshots)
├── src/
│   ├── App.js
│   ├── index.js
│   ├── components/
│   │   └── NetworkError.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── BuyTickets.js
│   │   ├── AdminPanel.js
│   │   └── ClaimFunds.js
│   ├── styles/
│   │   ├── Home.css
│   │   ├── BuyTickets.css
│   │   ├── AdminPanel.css
│   │   ├── Navbar.css
│   │   └── NetworkError.css
│   └── artifacts/
│       └── addresses.json
├── package.json
├── pnpm-lock.yaml
└── README.md
```

## 🚀 How to Run

### Frontend

**Prerequisites:** Node.js 18 LTS, npm/pnpm, MetaMask (or compatible EVM wallet)

1. Navigate to frontend and install dependencies:

   ```bash
   cd frontend && npm install
   ```

2. Start the development server:

   ```bash
   npm start
   ```

3. Open http://localhost:3000 in your browser.

### Backend (Deploy Contracts)

1. Create `.env` in backend with your `PRIVATE_KEY`
2. Deploy to BNB Smart Chain Testnet:

   ```bash
   cd backend && npm run deploy:bnb-testnet
   ```

3. Alternative networks available:
   ```bash
   npm run deploy:arbitrum-sepolia  # Arbitrum Sepolia Testnet
   npm run deploy:sepolia          # Ethereum Sepolia Testnet
   npm run deploy:fuji             # Avalanche Fuji Testnet
   ```

### Network

- The dApp targets the **BNB Smart Chain Testnet** (chainId: 97). If you are on another network, the app will prompt you to switch or add the network automatically.
- The COIN token is a **BEP-20 token** on Binance Smart Chain.
- Use the built-in faucet to get 100 free test COIN tokens for testing.
- You may need some test BNB for gas fees on BNB Smart Chain Testnet.

## 📜 Deployed Contracts (BNB Smart Chain Testnet)

Contracts are already deployed. You can verify them on [BNB Testnet Explorer](https://testnet.bscscan.com):

- **Coin (BEP-20)**: `0xd4DA259c0d1aae023B5F19254697f7C307af5aE5`
- **ZeroLossLottery**: `0xD07E0C3658F4517876EEb19e21E77051f1D3f9aD`

> Note: The frontend reads addresses from `frontend/src/artifacts/addresses.json`.

### Previous Deployments

**Arbitrum Sepolia Testnet** (legacy):

- Coin: `0xD07E0C3658F4517876EEb19e21E77051f1D3f9aD`
- ZeroLossLottery: `0x358Dc0acD69CD4CC89cddeD2D1cc9430d13aDc96`

## Security Considerations

- Always ensure your `.env` files are included in `.gitignore`
- Never commit sensitive keys or secrets to version control
- Use a dedicated development wallet with limited funds for testing
- Consider using a hardware wallet for production deployments
