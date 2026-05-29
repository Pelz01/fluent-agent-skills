# Fluent RPC Indexer

Use this skill when building indexers, explorers, monitoring tools, RPC clients, or debugging account/code state on Fluent.

## Workflow

1. Determine whether the caller needs Ethereum-compatible RPC, Fluent raw RPC, or both.
2. If no network is specified, default examples to Fluent Testnet RPC `https://rpc.testnet.fluent.xyz` and chain ID `20994`.
3. Avoid mixing compatibility code views with raw code/state assumptions.
4. Add explicit tests or diagnostics for account code, code hash, and bytecode classification.
5. Document which RPC methods are used and why.

## Guardrails

- Compatibility RPC is for Ethereum-style tooling expectations.
- Raw RPC is for Fluent-native state inspection and low-level debugging.
- Do not infer consensus behavior from RPC presentation alone.
- For Mainnet, use the official RPC `https://rpc.fluent.xyz/` unless the user supplies a private provider endpoint, and verify `eth_chainId`.

## Read Next

- `shared/references/rpc-compatibility.md`
- `shared/references/networks.md`
- `shared/review-modules/rpc-indexer-review.md`
