# Fluent gblend Workflow

Use this skill when the task is about `gblend` commands, configuration, build/test/deploy flows, or verification.

## Workflow

1. Check whether `gblend` is installed or documented in the project.
2. Inspect `foundry.toml` for source, output, libs, optimizer, and Fluent RPC endpoints.
3. If no network is specified, default examples to Fluent Testnet: `https://rpc.testnet.fluent.xyz`, chain ID `20994`.
4. Use `gblend build` and `gblend test` semantics for blended projects.
5. For Wasm verification, include the Wasm contract artifact and the `--wasm` flag.
6. For Solidity verification, use the normal Blockscout verification shape with constructor args when required.

## Common Mistakes

- Running only `forge` in a project with Rust/Wasm contracts.
- Forgetting `--wasm` during Wasm verification.
- Deploying Solidity while never deploying the Wasm dependency.
- Assuming artifact names match Rust crate names exactly.

## Read Next

- `shared/references/gblend.md`
- `shared/references/networks.md`
- `shared/references/deployment-verification.md`
