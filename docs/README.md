# Engineering guide

Start with the architecture, then the package matching your work. These documents describe the code in this repository and distinguish it from planned integration.

| Guide                                             | Use it for                                                          |
| ------------------------------------------------- | ------------------------------------------------------------------- |
| [Architecture](ARCHITECTURE.md)                   | Module responsibilities and state ownership                         |
| [Privacy model](PRIVACY.md)                       | Protected data, public metadata and trust assumptions               |
| [Elysium integration](ELYSIUM-INTEGRATION.md)     | Verifier, asset domains, exact accounting and recovery requirements |
| [Payment package](../protocol/payments/README.md) | Validation order, framing and state invariants                      |
| [Seed package](../clients/wallet-seed/README.md)  | Authenticated seed storage and recovery                             |
| [Elysium client](../packages/elysium/README.md)   | Read-only RPC and integer conversion examples                       |
| [Testing](TESTING.md)                             | Local and CI checks, proof example and independent vectors          |
| [Pool property tests](protocol-fuzzing.md)        | Deterministic model-based transition testing                        |
| [Deployment](DEPLOYMENT.md)                       | Reproducible static website builds                                  |
| [Release](RELEASE.md)                             | Engineering release requirements and remaining milestones           |

## Development order

1. Select an EVM-enforced verifier route and measure it on Elysium testnet.
2. Implement authenticated asset domains and atomic deposit, spend and withdrawal accounting.
3. Integrate local proof construction, encrypted note history and restored-wallet recovery.
4. Exercise retries, reorgs, duplicate spends, unavailable RPCs and history gaps.
5. Complete independent review and retain exact production deployment and payout evidence before a wallet launch.

No contract address, token issuance or economic policy is established by this roadmap.
