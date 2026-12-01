# Elysium integration specification

Status: implementation boundary, not a deployed pool.

## Network

Official docs list Elysium mainnet chain ID 99901, HTTP RPC `https://rpc.elysium.kinetiq.xyz`, native HYPE with 18 decimals and HyperEVM settlement. Testnet is 99801 at `https://testnet-rpc.elysium.kinetiq.xyz`. Recheck identity through `eth_chainId`; never infer it from a URL. Source: https://elysium.kinetiq.xyz/docs/connecting-to-elysium (checked 1 December 2026).

## Execution boundary

The included Orchard v2/Halo 2 verifier runs in Rust. EVM execution cannot call that library merely because an RPC relayer can. Stock EVM deployment therefore needs an EVM-verifiable proof construction or a reviewed aggregation/wrapping scheme with complete soundness binding. The included `proof-check` example creates and verifies real synthetic deposit and transfer proofs and checks note discovery. It does not submit a chain transaction.

An offchain verifier, signature service or allowlisted relayer is not a substitute for onchain proof enforcement.

Evaluate a concrete verifier route before writing an asset-custody contract. Benchmark verifier cost and calldata size on Elysium testnet. Bind all public effects into the verified statement. Do not claim an integration because a standalone proof test passes.

## Deployment and asset domains

A new domain must commit to protocol version, chain ID, pool contract address, asset address (or a distinct native-asset tag), note-unit scale and circuit/verifier identity. Domains are never reused across chains, pools or assets. Reject empty or unknown deployment domains.

## Amounts

EVM amounts are uint256 base units; this payment core bounds value balances to signed 64-bit integers. Define a fixed scale for each supported asset. Require exact divisibility on entry and exit, reject overflow before conversion and document any minimum representable unit. The client’s `toNoteUnits` refuses rounding and overflow. It does not choose a production scale or economic policy.

## Deposit

Authenticate the sender and exact received asset amount. Require matching verified value balance. Fee-on-transfer, rebasing and callback tokens need explicitly supported accounting or rejection. Update pool backing and commitments atomically with the asset movement. A proof cannot authorize minting unbacked funds.

## Private transfer

Check network and deployment domain, canonical encoding, expiry, accepted anchor, proof, binding signature and spend authorization. Reject all duplicate or spent nullifiers. Validate all checks before any state writes, then atomically insert nullifiers, update commitments and settle an explicitly bound fee. No private amount is inferred from a relayer request.

## Withdrawal

Bind recipient, asset, amount, deployment and any reimbursement into the proof’s authorization statement. Checks-effects-interactions and a reentrancy strategy are required. Validate exact outgoing accounting. A changed destination must invalidate authorization. A failed transfer must not consume spend markers irreversibly.

## History and recovery

Expose authenticated commitment and encrypted note history with a documented ordering and finality policy. The wallet must handle reorgs, retries, interrupted uploads, duplicate requests and indexer gaps without double-spending or silently losing notes. Unauthenticated RPC data must not become trusted wallet state.

## Release proof

Required before a public wallet: testnet deposit, private transfer, withdrawal, duplicate-spend rejection, wrong-domain rejection, fee tampering rejection, restored-wallet recovery, retained-history replay, RPC failure recovery and a real independently observed production payout. Retain contract source, exact compiler, bytecode, deployment addresses and test receipts.

No pool address, token issuance, fee split or launch timing is approved by this specification.
