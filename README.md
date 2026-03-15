# Decentralized Dataset Hub 🌐🤖

A decentralized, open-source platform for hosting, searching, and managing AI datasets built using **Next.js**, **Shelby Protocol**, and **Aptos**. This repository demonstrates how to integrate Shelby Protocol's decentralized object storage to securely and permanently store machine learning datasets.

## ✨ Features

- **Decentralized Storage:** Datasets are uploaded seamlessly to the decentralized Shelby network using the `@shelby-protocol/sdk`.
- **Wallet Auth (Aptos):** Uses Aptos accounts for signing requests and tracking dataset creators securely on-chain.
- **Fast Uploads:** Employs parallel chunking through Shelby Client for high-throughput uploads. 
- **Modern UI:** Designed with a vibrant, neon 'Hackathon' aesthetic using TailwindCSS v4 and Framer Motion.
- **Metadata Store:** Stores essential records alongside datasets like descriptions, sizes, and creators.

## 🚀 Getting Started

### Prerequisites

You need `Node.js` v20+ and the following accounts configured:
1. An **Aptos Wallet / Private Key** loaded with some funds (testnet/mainnet corresponding to Shelby API).
2. A **Shelby API Key** to interact with the platform.

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/decentralized-dataset-hub.git
cd decentralized-dataset-hub

# 2. Install Dependencies
npm install

# 3. Environment Variables
# Rename .env.example to .env.local and add your keys
# APTOS_PRIVATE_KEY="0x..."
# SHELBY_API_KEY="aptoslabs_..."

# 4. Start the Development Server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to explore the dashboard.

## 🛠 Tech Stack

- **Framework:** Next.js (App Router) + React 19
- **Languages:** TypeScript
- **Styling:** TailwindCSS 4, Lucide Icons, Framer Motion
- **Web3 Storage:** Shelby Protocol Typescript SDK (`@shelby-protocol/sdk`)
- **Blockchain:** Aptos TS SDK (`@aptos-labs/ts-sdk`)

## 📄 License

This project is licensed under the MIT License.
