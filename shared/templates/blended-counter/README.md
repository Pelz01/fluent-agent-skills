# Blended Counter Template

Use this when an agent needs a small Fluent app shape with:

- A Solidity-facing contract.
- A Rust/Wasm helper contract.
- A test that deploys the Wasm artifact first.
- A deployment runbook.

Expected project shape:

```txt
src/
  BlendedCounter.sol
  counter-helper/
    Cargo.toml
    src/lib.rs
test/
  BlendedCounter.t.sol
foundry.toml
```

Agent tasks:

1. Initialize with `gblend` if creating from scratch.
2. Add Rust/Wasm contract package.
3. Add Solidity interface for the Wasm contract.
4. Test the cross-runtime call.
5. Document deployment and verification commands.

