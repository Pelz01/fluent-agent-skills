# gblend

`gblend` is Fluent's Foundry-style workflow for hybrid Solidity and Wasm smart contract development.

Agents should prefer `gblend` when a project:

- Contains Fluentbase Rust/Wasm contracts.
- Needs Solidity contracts to call Wasm contracts.
- Needs Wasm artifact deployment or verification.
- Is intended to grow into a blended app.

Common commands follow the shape of Foundry workflows, but blended projects need Fluent-specific care around Rust/Wasm builds, artifact paths, and verification.

Important agent reminders:

- Check `foundry.toml` for Fluent RPC endpoints.
- Use `fluent_testnet = "https://rpc.testnet.fluent.xyz"` as the default public Testnet endpoint in examples.
- Use `gblend build` and `gblend test` in blended projects.
- Deploy Wasm artifacts before Solidity contracts that depend on them.
- Verify Wasm contracts with `--wasm`.
- Test Wasm calls through deployed artifacts, commonly from `out/<Contract>.wasm/foundry.json`.

Official source: https://docs.fluent.xyz/gblend/

Network source: https://docs.fluent.xyz/connect-to-fluent/
