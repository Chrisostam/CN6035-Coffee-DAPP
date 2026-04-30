# Premium "Buy Me A Coffee" DApp ☕️

A full-stack decentralized application (DApp) that allows supporters to send coffee donations (crypto) with tiered messages and a real-time leaderboard. This project was developed as part of a Final Year Computer Science assessment, extending an open-source baseline with professional-grade security, testing, and UX features.

## 🚀 Key Enhancements (Coursework Extensions)

Unlike the original baseline, this version includes:
- **3-Tiered Donation System**: Supporters can choose between Small, Medium, and Large coffees, each with corresponding on-chain badges.
- **Security Hardening**: Implemented `onlyOwner` access control and updated to the secure `.call{value: ...}("")` transfer pattern for withdrawals.
- **Automated Unit Testing**: 100% test coverage using Hardhat, Mocha, and Chai to ensure contract reliability.
- **Owner Dashboard**: Conditional rendering that reveals "Admin Mode" and withdrawal tools only to the contract deployer.
- **Premium UI/UX**: Overhauled with Chakra UI, featuring Glassmorphism receipt cards and sequential "Mining" feedback notifications.
- **Supporter Analytics**: On-chain tracking of total contributions per user for the Top Supporters leaderboard.

## 🛠 Tech Stack
- **Smart Contract**: Solidity (Hardhat)
- **Frontend**: Next.js, Chakra UI, Framer Motion
- **Blockchain Interaction**: WAGMI, Ethers.js v5
- **Wallet Connection**: RainbowKit

## 📦 Installation & Setup

### 1. Smart Contract (Hardhat)
```bash
cd packages/hardhat
npm install
npm run node  # Start local blockchain
npm run deploy-local # Deploy contract
```

### 2. Frontend (Next.js)
```bash
cd packages/next-app
npm install
npm run dev  # Launch at http://localhost:3000
```

## 🧪 Testing
Run the automated test suite to verify security and logic:
```bash
cd packages/hardhat
npx hardhat test
```

## 📜 Credits & Provenance
This project originated as a fork of the `dayana0425/BuyMeACoffee` repository (Road to Web3). It has been significantly refactored and extended with the advanced features listed above to meet the requirements of a Final Year technical project.

---
*Developed for CN6035 Coursework Submission*
