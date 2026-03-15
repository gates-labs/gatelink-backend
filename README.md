# GateLink Protocol: Backend API & Indexer ⚙️🔍

The off-chain engine powering the **GateLink ticketing ecosystem**. This repository contains the backend infrastructure required to bridge the consumer frontend with the Stellar network.

---

# 🎯 Repository Focus

While Soroban handles the settlement and token logic, this **TypeScript / Node.js backend** is responsible for:

- **Event Metadata:** Storing off-chain data like event descriptions, images, and organizer profiles.
- **Indexing:** Listening to the Stellar ledger for relevant contract events (e.g., ticket purchases).
- **API Gateway:** Serving fast, cached data to the mobile and web client applications.
- **QR Validation:** Managing the off-chain cryptographic verification for fast gate access.

---

# 🛠 Prerequisites

This backend leverages the **TypeScript ecosystem**. Ensure your Ubuntu development environment is set up.

## Install Node.js (LTS) and npm

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

## Verify installation

```bash
node -v
npm -v
```

---

# 🚀 Quickstart

## Clone the repository

```bash
git clone https://github.com/gates-labs/gatelink-backend.git
cd gatelink-backend
```

## Install dependencies

```bash
npm install
```

## Environment Setup

Copy `.env.example` to `.env` and configure your **database** and **Stellar RPC URLs**.

## Run the development server

```bash
npm run start:dev
```

---

# 🤝 Contributing

Contributions are welcome!

Please check the **open issues** or open a new one to discuss proposed changes before submitting a pull request.

Ensure that:

- Your code passes all existing tests
- New features include corresponding tests