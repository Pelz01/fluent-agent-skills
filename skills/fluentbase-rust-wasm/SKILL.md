# Fluentbase Rust/Wasm

Use this skill when writing, reviewing, or debugging Rust contracts that use the Fluentbase SDK and compile to Wasm/rWasm.

## Workflow

1. Inspect `Cargo.toml`, crate type, SDK dependency, and source layout.
2. Confirm the Rust contract exposes the intended callable interface.
3. Keep ABI-compatible data types at the Solidity/Rust boundary.
4. Add tests that exercise calls from Solidity or direct Wasm deployment when relevant.
5. Flag unsafe assumptions about memory, panics, bounds, and host calls.

## Guardrails

- Fluentbase is evolving; verify SDK API details against official sources.
- Avoid inventing low-level runtime behavior unless backed by docs or source.
- Keep contracts small and test cross-runtime integration early.

## Read Next

- `shared/references/fluentbase.md`
- `shared/review-modules/rust-wasm-review.md`

