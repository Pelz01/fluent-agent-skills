# Fluentbase

Fluentbase is the Rust/Wasm contract framework used in Fluent blended applications.

Agent responsibilities:

- Inspect `Cargo.toml` for crate type and Fluentbase SDK dependency.
- Keep the Rust contract interface simple and ABI-compatible with the Solidity caller.
- Treat SDK names and APIs as version-sensitive.
- Add integration tests from Solidity or deployment scripts when Rust/Wasm is used by EVM contracts.

Risk areas:

- Incorrect artifact names.
- Missing generated Solidity interface.
- Panics or unchecked memory assumptions.
- Data encoding mismatches at the Solidity/Rust boundary.
- Tests that compile Rust but never exercise Wasm integration.

Official source: https://docs.fluent.xyz/fluentbase-sdk/build-w-fluentbase-sdk

