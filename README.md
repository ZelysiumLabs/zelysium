# Zelysium

[![Checks](https://github.com/ZelysiumLabs/zelysium/actions/workflows/checks.yml/badge.svg)](https://github.com/ZelysiumLabs/zelysium/actions/workflows/checks.yml)
[![License: MIT](https://img.shields.io/badge/code-MIT-93d9ee)](LICENSE)

**The privacy protocol on Elysium.** Zelysium is being built for shielded balances, private transfers and selective sharing across wallets and applications. This repository contains the payment core, supporting libraries and the source for [zelysium.xyz](https://zelysium.xyz/).

[Website](https://zelysium.xyz/) · [Documentation](https://zelysium.xyz/docs/) · [Engineering guide](docs/README.md) · [X](https://x.com/ZelysiumLabs)

The repository includes Orchard v2 payment validation, encrypted seed storage, checked Elysium RPC reads and the responsive Next.js website. See the [engineering guide](docs/README.md) for package details and the [integration specification](docs/ELYSIUM-INTEGRATION.md) for the Elysium settlement design.

## Quick start

Use Node.js 24, npm and Python 3. Rust commands use the version pinned in `rust-toolchain.toml` and require a C/C++ toolchain.

```bash
git clone https://github.com/ZelysiumLabs/zelysium.git
cd zelysium
npm ci
npm run dev
```

Open `http://127.0.0.1:3194`. No account, wallet or environment file is required. Official URLs are the defaults; `.env.example` documents optional overrides.

```bash
# Check and build the website and client
npm run verify

# Inspect the static export
npm run preview

# Check the payment and seed libraries
cargo fmt --all --check
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo test --workspace --locked

# Construct and verify synthetic deposit and transfer proofs
cargo run --locked -p zelysium-payments --example proof-check
```

The proof example uses public synthetic inputs and does not contact a network or move assets. It takes longer than the unit tests. See [testing](docs/TESTING.md) for coverage, the independent seed vector and expected behavior.

## Repository map

| Path                                                    | Purpose                                                                    |
| ------------------------------------------------------- | -------------------------------------------------------------------------- |
| [`protocol/payments/`](protocol/payments/README.md)     | Rust payment verification, encoding, staging, commitments and anchor state |
| [`clients/wallet-seed/`](clients/wallet-seed/README.md) | Authenticated encrypted seed codec and recovery boundaries                 |
| [`packages/elysium/`](packages/elysium/README.md)       | Read-only EVM RPC client and exact amount conversions                      |
| `app/`, `components/`, `lib/`                           | Next.js pages, shared UI and site configuration                            |
| `public/brand/`, `public/fonts/`                        | Website identity and self-hosted typography                                |
| [`docs/`](docs/README.md)                               | Architecture, privacy, integration, testing and deployment                 |
| `scripts/`, `.github/`                                  | Network observation, repository checks and CI                              |

Campaign drafts, films, operator state, credentials, build caches and generated site output are excluded.

## Read-only network checks

```bash
node scripts/check-network.mjs mainnet
node scripts/check-network.mjs testnet
```

These commands check `eth_chainId` before returning a block observation. They need network access but no keys. A reachable RPC does not mean a Zelysium pool is deployed.

## Contributing and security

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Changes should explain the behavior, protect the relevant invariant and include a reproducible check. Report vulnerabilities using [private security reporting](https://github.com/ZelysiumLabs/zelysium/security/advisories/new), following [SECURITY.md](SECURITY.md).

## License

Code is [MIT licensed](LICENSE). Existing copyright notices are retained. The name and visual assets use the separate [brand license](BRAND-LICENSE.md). Font and dependency notices are documented in [THIRD_PARTY.md](THIRD_PARTY.md).
