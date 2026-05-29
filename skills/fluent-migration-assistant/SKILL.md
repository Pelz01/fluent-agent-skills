# Fluent Migration Assistant

Use this skill when moving a Solidity, Foundry, or EVM project toward Fluent.

## Workflow

1. Inspect current Foundry/Hardhat config.
2. Identify whether the project is EVM-only or likely to call Wasm contracts later.
3. Add Fluent RPC and verification settings.
4. Recommend `gblend` when blended execution or future Wasm interop is likely.
5. Add migration notes that distinguish EVM-compatible behavior from Fluent-specific behavior.
6. Add tests for any new cross-runtime assumption.

## Guardrails

- Do not rewrite the architecture unless Fluent-specific requirements demand it.
- Preserve existing Solidity tests and deployment scripts where possible.
- Call out assumptions that need official docs verification.

## Read Next

- `shared/references/gblend.md`
- `shared/references/rpc-compatibility.md`

