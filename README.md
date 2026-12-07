# NovaPay

A decentralized group finance platform built on the Stellar/Soroban blockchain. NovaPay lets people form savings groups, pool funds transparently via smart contracts, and manage rotating payouts — with a full-stack web and mobile interface backed by a GraphQL/REST API.

---

## Features

- **Groups** — Create, browse, and join savings groups with configurable contribution cycles and payout schedules
- **Vaults** — Non-custodial vault management backed by Soroban smart contracts on Stellar
- **Goals** — Personal and group savings goals with contribution calendars and progress tracking
- **Sends** — On-chain fund transfers between members with full transaction history
- **Governance** — Group voting and proposal system for rule changes and payouts
- **Leaderboard & Reputation** — Member reputation scores and contribution rankings
- **Analytics** — Per-group and platform-wide analytics dashboards
- **Admin Dashboard** — Platform administration, feedback management, and anomaly monitoring
- **Notifications** — Real-time in-app and webhook notifications
- **Mobile App** — iOS and Android apps (Capacitor-based) alongside the web frontend
- **Hardware Vault Support** — Hardware wallet integration for signing transactions
- **Invite System** — Join groups via shareable invite links
- **ZK Proofs** — Zero-knowledge proof layer for privacy-preserving operations

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, TailwindCSS |
| Mobile | Capacitor (iOS + Android) |
| Backend | Node.js, NestJS, GraphQL, REST |
| Database | PostgreSQL (Prisma ORM) + Elasticsearch |
| Smart Contracts | Rust, Soroban SDK (Stellar) |
| Monorepo | Turborepo, pnpm workspaces |
| Auth | JWT (access + refresh tokens) |
| Observability | OpenTelemetry, Sentry |
| CI | GitHub Actions |
| Containerization | Docker Compose |

---

## Project Structure

```
novapay/
├── apps/           # App entry points
├── frontend/       # React web + Capacitor mobile app
├── backend/        # NestJS API server
│   └── src/modules/
│       ├── auth/
│       ├── groups/
│       ├── analytics/
│       ├── notifications/
│       ├── reputation/
│       ├── webhooks/
│       ├── backup/
│       └── indexer/
├── contracts/      # Soroban smart contracts (Rust)
│   ├── novapay/    # Core NovaPay contract
│   └── common/     # Shared contract utilities
├── client/         # Generated API client
├── packages/       # Shared internal packages
├── mobile/         # Mobile-specific configs
├── analytics/      # Analytics service
├── database/       # DB migrations and seeds
├── scripts/        # Dev and deployment scripts
├── workspace/      # Workspace tooling config
└── zk/             # Zero-knowledge proof modules
```

---

## Prerequisites

- **Node.js** v20+
- **pnpm** v9.0.0 — `npm install -g pnpm@9.0.0`
- **Rust** (stable) + `wasm32-unknown-unknown` target — for building contracts
- **Docker + Docker Compose** — for running PostgreSQL and Elasticsearch locally
- **Stellar CLI** — for deploying/interacting with Soroban contracts

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/Ifeloju/Save-stellar.git
cd Save-stellar
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment

```bash
cp .env.example .env
```

Open `.env` and fill in the required values:

| Variable | Description |
|---|---|
| `JWT_SECRET` | Min 32-char secret for signing JWTs |
| `ADMIN_SECRET` | Secret for admin API requests |
| `STELLAR_NETWORK` | `testnet` \| `mainnet` \| `futurenet` |
| `STELLAR_RPC_URL` | Soroban RPC endpoint |
| `VITE_NOVA_PAY_CONTRACT_ID` | Deployed contract ID (required for production) |
| `DATABASE_URL` | PostgreSQL connection string |
| `ELASTICSEARCH_NODE` | Elasticsearch endpoint |

### 4. Start local services

```bash
docker-compose up -d
```

This starts PostgreSQL and Elasticsearch.

### 5. Run database migrations

```bash
pnpm --filter backend prisma migrate dev
```

### 6. Start the development servers

```bash
pnpm dev
```

Turborepo runs the backend, frontend, and any other dev targets in parallel.

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3001`
- GraphQL playground: `http://localhost:3001/graphql`

---

## Building Smart Contracts

```bash
# Add the WASM target (first time only)
rustup target add wasm32-unknown-unknown

# Build all contracts
cargo build --release --target wasm32-unknown-unknown

# Run contract tests
cargo test
```

---

## Running Tests

```bash
# All tests (via Turborepo)
pnpm test

# Frontend only
pnpm --filter frontend test

# Backend only
pnpm --filter backend test

# E2E (Playwright)
pnpm --filter frontend test:e2e
```

---

## Environment Variables Reference

See `.env.example` for the full annotated list. Key sections:

- **Server** — `NODE_ENV`, `PORT`
- **Auth** — `JWT_SECRET`, `JWT_ACCESS_TOKEN_TTL`, `JWT_REFRESH_TOKEN_TTL_DAYS`
- **Stellar/Soroban** — `STELLAR_NETWORK`, `STELLAR_RPC_URL`, `STELLAR_NETWORK_PASSPHRASE`
- **Frontend (Vite)** — `VITE_STELLAR_NETWORK`, `VITE_NOVA_PAY_CONTRACT_ID`, `VITE_API_BASE_URL`
- **Backup** — `BACKUP_ENABLED`, `BACKUP_S3_BUCKET`, AWS credentials
- **Rate Limiting** — per-tier quotas for free, pro, and enterprise plans
- **Observability** — Sentry DSN, OpenTelemetry endpoints

---

## Contributing

1. Fork the repo and create a branch: `git checkout -b feat/your-feature`
2. Make your changes following the existing code style
3. Commit using [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `chore:`, etc.
4. Open a pull request

Linting and formatting run automatically on commit via Husky + lint-staged.

---

## License

MIT
