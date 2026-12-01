# Third-party notices

The payment and encrypted seed packages retain the MIT notice for Native Payments Contributors in [LICENSE](LICENSE). Website and Elysium client code are part of the Zelysium project. No validator runtime source is included.

Cryptography uses Orchard 0.16.0, Halo 2, RustCrypto and their transitive dependencies. Their licenses and authorship remain theirs. Their inclusion does not imply endorsement or an audit of this integration. `Cargo.lock` records the exact dependency graph.

DM Sans uses the SIL Open Font License included in `public/fonts/DM-Sans-LICENSE.txt`. Next.js, React, Prettier and the JavaScript toolchain retain their package licenses. `package-lock.json` records those dependencies.

Project-specific changes include independent envelope, anchor and seed domains, EVM network-bound seed metadata, and separation of payment primitives from runtime-specific accounts. The public synthetic seed fixture was regenerated for the authenticated format domain. The name and visual assets are covered by [BRAND-LICENSE.md](BRAND-LICENSE.md).
