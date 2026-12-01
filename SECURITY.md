# Security policy

## Reporting a vulnerability

Use [GitHub private vulnerability reporting](https://github.com/ZelysiumLabs/zelysium/security/advisories/new). Do not disclose an unpatched exploit in a public issue or pull request. Include the affected commit, package, violated invariant, minimal synthetic reproduction and likely impact. Never include a real spending key, seed, password or recovery file.

The current `main` branch is the supported development target. No stable protocol release, deployed pool or public wallet is maintained yet. Reports are reviewed by project maintainers; no response-time commitment or bounty is implied.

## Security boundary

The Rust verifier receives authenticated state from its caller and returns effects. It neither debits public assets nor commits nullifiers to a ledger. Envelope decoding is not proof verification. The encrypted seed package is a storage codec, and the Elysium client is read-only. None has completed an independent security review as an integrated Elysium payment system.

Production contracts and custody are outside this release. Refer to the [integration specification](docs/ELYSIUM-INTEGRATION.md) before extending that boundary.
