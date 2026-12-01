# Payment primitives

`zelysium-payments` verifies Orchard v2 bundles and models payment state. It uses the existing Orchard circuit without defining a new one. It has no network transport, custody or ledger-write authority.

| Module         | Responsibility                                                     |
| -------------- | ------------------------------------------------------------------ |
| `verification` | Authorization digest, proof/signature checks and validated effects |
| `wire`         | Canonical bounded payment serialization                            |
| `envelope`     | One-frame payload format and digest; returns an unverified payment |
| `staging`      | Bounded chunk assembly and sealing                                 |
| `state`        | Pool backing, commitments and atomic in-memory transitions         |
| `anchors`      | Bounded root history and slot rules                                |

## Validation boundary

`PaymentVerifier::verify` takes a bundle, authorization context and `ValidationView`. The caller supplies authenticated current height, accepted anchors, spent nullifiers and an independently authorized public value balance. Checks cover bundle version/shape, expiry, value balance, anchor eligibility, duplicate/spent nullifiers, authorization signatures, binding signature and proof.

The result contains nullifiers, commitments and public value balance. The eventual adapter must recheck durable spend state and commit asset movement plus all effects atomically. An offchain result must never become minting authority by itself. Slots in this package are abstract monotonically ordered execution heights; an Elysium adapter must define their mapping and finality policy.

Wire framing, envelope and anchor domains are distinct from the authorization digest. Existing authorization versions cover ordinary payments, recipient-bound withdrawals and shielded fees. The `genesis` argument is a nonzero 32-byte domain supplied by the caller. It does not derive an EVM deployment domain. The adapter must bind chain, pool, asset, scale and verifier identity as specified in [the integration guide](../../docs/ELYSIUM-INTEGRATION.md).

## Exercise the implementation

```bash
cargo test --locked -p zelysium-payments
cargo run --locked -p zelysium-payments --example proof-check
```

The example builds synthetic deposit and transfer proofs, verifies them and recovers recipient/change notes. Tests also compare pool transitions against a reference model, check malformed encodings, bounded allocation, anchor expiry, backing conservation and byte-preserving failure behavior. See [testing](../../docs/TESTING.md).
