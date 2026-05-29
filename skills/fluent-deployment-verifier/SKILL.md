# Fluent Deployment Verifier

Use this skill for Fluent testnet/mainnet deployment scripts, verification commands, post-deploy checks, and runbooks.

## Workflow

1. Identify all contracts and their dependencies.
2. Deploy Wasm dependencies before Solidity contracts that call them.
3. If the user has not specified a network, use Fluent Testnet examples: RPC `https://rpc.testnet.fluent.xyz`, chain ID `20994`, explorer `https://testnet.fluentscan.xyz/`.
4. Record addresses, constructor args, chain ID, RPC URL, explorer URL, and commit hash.
5. Verify Wasm contracts with `gblend verify-contract ... --wasm`.
6. Verify Solidity contracts with the appropriate constructor arguments.
7. Add post-deploy smoke tests for cross-runtime calls.

## Mainnet Rule

Fluent Mainnet uses RPC `https://rpc.fluent.xyz/`, chain ID `25363`, and explorer `https://fluentscan.xyz/` according to the official Connect to Fluent docs. Do not default to Mainnet for examples. If the user requests Mainnet, call `eth_chainId` and record the returned value before broadcast.

## Read Next

- `shared/references/deployment-verification.md`
- `shared/references/networks.md`
- `shared/review-modules/deployment-review.md`
