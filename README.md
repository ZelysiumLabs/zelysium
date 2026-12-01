# Zelysium

[![Checks](https://github.com/ZelysiumLabs/zelysium/actions/workflows/checks.yml/badge.svg)](https://github.com/ZelysiumLabs/zelysium/actions/workflows/checks.yml)
[![License: MIT](https://img.shields.io/badge/code-MIT-93d9ee)](LICENSE)

**Privacy for Elysium.** Payment validation, encrypted seed storage, a read-only Elysium client, and the source for [zelysium.xyz](https://zelysium.xyz/).

[Website](https://zelysium.xyz/) · [Documentation](https://zelysium.xyz/docs/) · [Engineering guide](docs/README.md) · [X](https://x.com/ZelysiumLabs)

## Project status

The website and development libraries are available. The payment core verifies real Orchard v2 proofs in process; the encrypted seed library and network client have independent tests. **Elysium settlement, the public wallet and independent security review remain unfinished.** No pool contract is deployed by this repository.

| Component      | Implemented                                                                      | Boundary                                                     |
| -------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Payment core   | Proof and authorization checks, wire framing, pool state, bounded anchor history | Caller must authenticate state and commit effects atomically |
| Seed storage   | XChaCha20-Poly1305 envelopes, bounded password derivation, network binding       | A storage codec, not a complete wallet                       |
| Elysium client | Chain identity checks, read-only JSON-RPC, exact integer amounts                 | No signer or transaction submission                          |
| Website        | Responsive Next.js static export, documentation, privacy explanation             | No wallet connection, custody or analytics                   |

The [integration specification](docs/ELYSIUM-INTEGRATION.md) describes the verifier, settlement and recovery work required for an Elysium deployment. A standalone proof is not evidence of settlement.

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
| `content/campaign/article.json`                         | Published article consumed by the website                                  |
| [`docs/`](docs/README.md)                               | Architecture, privacy, integration, testing and deployment                 |
| `scripts/`, `.github/`                                  | Network observation, repository checks and CI                              |

Unpublished social drafts, campaign films, operator state, credentials, build caches and generated site output are excluded.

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
