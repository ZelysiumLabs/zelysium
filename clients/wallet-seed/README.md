# Encrypted seed storage

`zelysium-wallet-seed` implements an authenticated, network-bound seed envelope using password-derived keys and XChaCha20-Poly1305. It is a codec for a future wallet, not a wallet application or remote recovery service.

The format authenticates its version, network domain, EVM chain identity, genesis fingerprint, KDF parameters, salt and nonce. Decoding rejects unsupported parameters, unknown fields, wrong networks, wrong passwords, noncanonical metadata and modified ciphertext. Input sizes are bounded before expensive cryptographic work. Production encryption obtains fresh randomness; tests use public synthetic values.

```bash
cargo test --locked -p zelysium-wallet-seed
```

`tests/fixture_reference.py` independently reproduces the public vector with Python/OpenSSL. Setup is described in [testing](../../docs/TESTING.md). Never use fixtures for real wallet material.

A backup alone does not restore authenticated note history. A full wallet still needs history discovery, reorg handling, recovery verification and a clear password-loss policy. No recovery server, account reset or promise of password recovery is implemented.
