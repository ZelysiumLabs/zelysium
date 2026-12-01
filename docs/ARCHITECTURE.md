# Architecture

The public site introduces the product and links documentation. Interactive diagrams use local UI state; they never ask for a wallet or pretend to execute a payment.

The Rust workspace contains two packages: `zelysium-payments` and `zelysium-wallet-seed`. The first validates in-process payment proofs and contains bounded payment framing, staging, commitment-tree and anchor-history state. The second encrypts seed material using authenticated encryption, a bounded password-derived key and a network-bound envelope.

`packages/elysium` is a read-only client. It validates chain IDs, RPC response IDs and integer encodings. It includes exact amount helpers for an eventual adapter, with no transaction signer or custody code.

The EVM verifier and settlement adapter are deliberately absent until their proof-enforcement route is implemented. Public marketing describes the intended product; status and architecture pages identify that boundary.

Key invariants: no unsigned asset movement; no reused nullifier; no cross-domain replay; no unbacked note creation; no rounded conversion; no unchecked history accepted as canonical; no implicit private-to-public disclosure.
