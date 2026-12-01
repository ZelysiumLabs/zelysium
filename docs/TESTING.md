# Testing

## Website and Elysium client

`npm ci` installs the locked dependency graph. `npm run verify` checks formatting, repository links and hygiene, TypeScript, Node tests, and the Next.js production export. `npm run preview` serves `out/` on loopback so desktop and mobile states can be inspected.

Node tests cover exact decimal conversion beyond the JavaScript safe-integer range, uint256 and note-unit limits, canonical RPC quantities, wrong-chain rejection, response identity, read-only method limits, configuration mutation and malformed responses. They use mocked transport and do not depend on RPC availability.

## Rust

```bash
cargo fmt --all --check
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo test --workspace --locked
cargo run --locked -p zelysium-payments --example proof-check
```

Tests cover framing lengths and domains, truncated payloads, authorization boundaries, bounded staging, pool backing and capacity, commitment roots, anchor retention, failure atomicity, seed-envelope authentication, and password/network mismatch. Pool properties compare transitions with a separate reference model over deterministic generated sequences.

The proof example constructs real synthetic deposit and transfer proofs, verifies them, and checks recipient note and change recovery. It is included in CI as a distinct step so a successful framing test is never mistaken for proof verification. The example is not an onchain integration test.

## Independent seed fixture

The optional Python helper reproduces the public synthetic encryption vector with Python/OpenSSL rather than the Rust implementation. Install the locked helper dependency in an isolated environment:

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r clients/wallet-seed/tests/requirements.txt
.venv/bin/python clients/wallet-seed/tests/fixture_reference.py
```

Expected final line: `Public synthetic seed codec reference vector passed; no user wallet input.` Never substitute a real wallet backup, password or seed into a test fixture.

## What these checks do not establish

They do not test an EVM verifier, contract custody, settlement finality, live withdrawals, browser wallet recovery or production anonymity. Those components require integration tests and independent review after implementation. CI uses public synthetic inputs and needs no repository secrets.
