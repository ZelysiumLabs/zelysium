# Release requirements

## Source and website release

1. Use Node.js 24 and the Rust toolchain pinned in this repository.
2. Run `npm ci`, `npm run verify`, Rust formatting, Clippy, workspace tests and the real synthetic proof example.
3. Check the independent seed fixture when changing seed serialization or cryptography.
4. Review dependency, license, asset and commit metadata. Never include credentials, recovery material or operator state.
5. Verify official links and inspect the rendered public site on desktop and mobile.
6. Publish the reviewed commit and confirm all CI jobs pass for that commit.

The public source repository is `ZelysiumLabs/zelysium`. The website is `https://zelysium.xyz/` and the official social account is `https://x.com/ZelysiumLabs`.

## Protocol release remains separate

An EVM-enforced verifier, asset settlement, wallet integration and recovery, authenticated history, independent review and production payout evidence are still required. See [ELYSIUM-INTEGRATION.md](ELYSIUM-INTEGRATION.md) for the concrete release scenarios. A source publication or passing test does not complete those milestones.
