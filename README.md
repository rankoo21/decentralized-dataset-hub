# 🌐 Shelby AI Dataset Hub

[![Aptos](https://img.shields.io/badge/Network-Aptos-black?style=for-the-badge&logo=aptos)](https://aptosfoundation.org/)
[![Shelby Protocol](https://img.shields.io/badge/Storage-Shelby_Protocol-blue?style=for-the-badge)](https://shelby.org/)
[![Next.js](https://img.shields.io/badge/Build-Next.js_15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)

A premium, decentralized platform for hosting, searching, and managing AI datasets. Built specifically for the **Shelby Protocol + Aptos Hackathon**, this platform demonstrates how decentralized object storage can revolutionize Machine Learning workflows by providing permanent, tamper-proof, and easily accessible data storage.

![AI Dataset Hub Interface Banner](https://via.placeholder.com/1200x600/050505/ffffff?text=Shelby+AI+Dataset+Hub+-+Decentralized+Data+for+Next-Gen+Intelligence)

## 🏆 Why This Project Stands Out

We didn't just build a UI wrapper; we built a seamless **Developer Experience (DX)** tailored for modern AI engineering:

- 💻 **Frictionless Developer Integration:** Instantly stream decentralized datasets directly into your `Pandas` DataFrames, `PyTorch` DataLoaders, or via `cURL` using our auto-generated connect snippets on every dataset page.
- 🔐 **Cryptographic Integrity Verification:** Trust is everything in AI. Our built-in validation proves that the dataset you download perfectly matches the cryptographic `Network Hash` originally anchored on the Aptos network.
- ⚡ **Seamless Web3 UX:** Experience a blazing-fast, premium "Dark Mode" aesthetic built with Framer Motion and TailwindCSS. Uploading to Shelby feels indistinguishable from Web2 cloud storage.
- 👤 **Personalized Dashboards:** Connect your Petra wallet to effortlessly track, manage, and verify the datasets *you* have anchored to the network.

## ✨ Core Features

1. **Decentralized Storage:** Datasets are chunked and uploaded seamlessly to the decentralized Shelby network using the `@shelby-protocol/sdk`.
2. **Wallet Auth & Provenance:** Uses Aptos accounts (like Petra) to interact with the platform. Every dataset is permanently tied to the creator's wallet address.
3. **Advanced Filtering & Search:** Quickly find the exact training corpus you need using real-time search and category filtering (NLP, Computer Vision, Finance, etc.).
4. **Network Activity Stats:** Live simulation of Shelby Network's immense scale and throughput.

## 🚀 Getting Started

### Prerequisites

You need `Node.js` v20+ and the following accounts configured:
1. An **Aptos Wallet / Private Key** loaded with funds (testnet/mainnet corresponding to Shelby API).
2. A **Shelby API Key** to interact with the platform.

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/decentralized-dataset-hub.git
cd decentralized-dataset-hub

# 2. Install Dependencies
npm install

# 3. Environment Variables
# Create a .env.local file in the root directory based on the env setup
APTOS_PRIVATE_KEY="0x..." # Your backend gas wallet
SHELBY_API_KEY="aptoslabs_..." # Your Shelby Protocol API Key

# 4. Start the Development Server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to explore the hub.

## 🛠 Tech Stack

- **Frontend:** Next.js (App Router), React 19, TypeScript
- **Styling:** TailwindCSS 4, Framer Motion, Lucide Icons
- **Web3 Storage:** Shelby Protocol Node SDK (`@shelby-protocol/sdk/node`)
- **Blockchain:** Aptos TS SDK (`@aptos-labs/ts-sdk`), Wallet Adapter (`@aptos-labs/wallet-adapter-react`)

## 💡 The Future

This proof-of-concept lays the foundation for a decentralized HuggingFace built entirely on the Aptos ecosystem. Future iterations will include decentralized dataset bounties (paid in APT), on-chain model evaluation history, and direct Model-to-Data training compute integrations.

---
*Built with ❤️ for the Shelby Protocol Ecosystem.*
