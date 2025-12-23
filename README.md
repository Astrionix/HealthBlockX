# MedChainAI - Decentralized Medical Record Management

## Overview
MedChainAI is a decentralized application (dApp) that allows patients to securely own their medical records using IPFS and Blockchain technology. It integrates Gemini Vision Pro and Groq LLM models to provide AI-powered insights, summaries, and chat assistance for medical documents.

## Tech Stack
- **Frontend**: React.js, Tailwind CSS, Vite
- **Backend**: Node.js (Express), Supabase Auth/DB, IPFS, Gemini API, Groq API
- **Blockchain**: Solidity, Ethereum (Hardhat/Foundry), Web3.js/Ethers.js
- **Storage**: IPFS (Encrypted)

## Project Structure
- `/client`: React Frontend
- `/server`: Node.js Backend API
- `/blockchain`: Smart Contracts

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MetaMask Wallet
- Supabase Account
- Gemini & Groq API Keys

### 1. Backend Setup
```bash
cd server
npm install
cp .env.example .env
# Configure .env with your keys
npm run dev
```

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev
```

### 3. Blockchain
The smart contracts are located in `blockchain/contracts`.
Compile and deploy using Remix or Hardhat (setup required).

## Features
- **Patient Control**: Upload and encrypt medical records. Share access with doctors via Blockchain.
- **AI Insights**: Automatically analyze X-rays and reports using Gemini Vision.
- **Chat Assistant**: Ask questions about health records using Llama-3 (Groq).
- **Audit Logging**: All access events are recorded on-chain.

## License
MIT

# HealthBlockX
