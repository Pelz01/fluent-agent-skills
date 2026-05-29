# Fluent Agent Debugger

Use this skill when a Fluent project fails to build, test, deploy, or verify.

## Triage Order

1. Read the exact failing command and error.
2. Check whether the project should use `gblend` instead of plain `forge`.
3. Check `foundry.toml`, `Cargo.toml`, Rust crate names, and artifact paths.
4. Check Wasm artifact generation and deployment paths.
5. Check RPC URLs, chain IDs, explorer URLs, and verification flags.
6. Reduce to the smallest failing command before changing code.

## Common Fixes

- Add missing Fluent RPC endpoint.
- Use `gblend build` for blended contracts.
- Fix `out/<Contract>.wasm/foundry.json` path in tests.
- Add `--wasm` to Wasm verification commands.
- Align Rust crate names with generated Wasm artifact names.

## Read Next

- `shared/references/gblend.md`
- `shared/scripts/README.md`

