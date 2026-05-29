# Fluent Blended App Builder

Use this skill when the user wants to create or extend an application that combines Solidity contracts with Fluentbase Rust/Wasm contracts on Fluent.

## Trigger Examples

- "Build a blended Fluent app"
- "Make Solidity call a Rust/Wasm contract"
- "Create a gblend project"
- "Add a Fluentbase contract to this app"

## Workflow

1. Inspect the project structure and identify whether it already uses Foundry, `gblend`, Rust packages, or Fluentbase.
2. Prefer `gblend` workflows for blended apps.
3. Keep Solidity and Rust/Wasm contracts separated by clear boundaries.
4. Generate or update Solidity interfaces for Wasm contracts.
5. Add tests that deploy the Wasm artifact from `out/<Contract>.wasm/foundry.json`.
6. Add deployment and verification notes if the app is intended for testnet.

## Guardrails

- Do not assume a normal EVM-only project is enough when Rust/Wasm contracts are involved.
- Check naming: Rust crate names often need mapping to PascalCase Wasm artifact names.
- Make cross-runtime calls explicit in tests.
- Keep official Fluent links in docs instead of copying long official passages.

## Read Next

- `shared/references/fluent-overview.md`
- `shared/references/gblend.md`
- `shared/references/fluentbase.md`
- `shared/templates/solidity-calls-wasm/README.md`

