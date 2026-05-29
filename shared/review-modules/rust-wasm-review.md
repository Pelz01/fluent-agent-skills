# Rust/Wasm Review

Check:

- `Cargo.toml` crate type supports Wasm contract output.
- Fluentbase SDK dependency version/source is intentional.
- Rust callable surface is small and ABI-compatible.
- Error handling avoids avoidable panics at app boundaries.
- Tests cover boundary values and encoding assumptions.
- Generated artifact name is documented.

