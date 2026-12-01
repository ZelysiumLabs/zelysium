# Elysium client

A dependency-free ES module for read-only Elysium JSON-RPC and exact amount conversion. Node.js 24 supplies the default `fetch`; callers can inject a compatible implementation. No keys or signer are accepted.

```js
import { ElysiumClient, networks, parseUnits, formatUnits, toNoteUnits } from "./src/index.mjs";

const client = new ElysiumClient({ network: networks.testnet });
const observation = await client.status();
console.log(observation.chainId, observation.blockNumber.toString());

const baseUnits = parseUnits("1.25", 18);
console.log(formatUnits(baseUnits, 18)); // '1.25'
const notes = toNoteUnits(baseUnits, 10n ** 12n); // Explicit illustrative scale
```

The import path above is relative to this directory. Run `node scripts/check-network.mjs testnet` from the repository root for a complete executable observation.

| API                            | Behavior                                                                            |
| ------------------------------ | ----------------------------------------------------------------------------------- |
| `parseUnits(text, decimals)`   | Exact nonnegative decimal string to uint256 bigint; rejects rounding and overflow   |
| `formatUnits(value, decimals)` | uint256 bigint to a canonical decimal string                                        |
| `toNoteUnits(value, scale)`    | Exact division into signed-64-bit note range; rejects invalid uint256 inputs        |
| `quantity(hex)`                | Parse a canonical JSON-RPC quantity to bigint                                       |
| `assertChain()`                | Compare RPC identity with the configured chain                                      |
| `status()`                     | Check identity, then read latest block hash, number and timestamp                   |
| `receipt(hash)`                | Check hash syntax and chain, then return the endpoint's receipt or null             |
| `rpc(method, params)`          | Low-level allowlisted read; callers must handle the returned method-specific result |

`rpc` allows only `eth_chainId`, `eth_blockNumber`, `eth_getBlockByNumber`, `eth_getTransactionReceipt` and `eth_getCode`. Response version/ID are checked, redirects are refused and requests have a configurable timeout. Configuration is copied and frozen to avoid caller-side mutation.

Network observations and receipts still trust the selected RPC endpoint. This is not a light client and does not verify consensus, receipt inclusion or settlement finality. Network IDs and endpoints are documented in [the integration specification](../../docs/ELYSIUM-INTEGRATION.md); no shielded contract address is assumed.
