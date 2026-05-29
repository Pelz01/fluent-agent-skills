# Rust/Wasm Contract Template

Minimal project intent:

```txt
src/my-wasm-contract/
  Cargo.toml
  src/lib.rs
```

`Cargo.toml` should declare a Wasm-compatible library crate and the intended Fluentbase SDK dependency. Verify exact dependency syntax and SDK version against official Fluent docs before finalizing.

Agent checklist:

- Keep exported functions small.
- Use ABI-compatible types.
- Avoid unchecked panics at the boundary.
- Document the generated artifact name.
- Add a Solidity integration test when the Wasm contract is called by Solidity.

