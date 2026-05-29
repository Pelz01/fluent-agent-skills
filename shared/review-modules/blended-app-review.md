# Blended App Review

Review questions:

- Does the project clearly identify Solidity contracts and Rust/Wasm contracts?
- Are Wasm dependencies deployed before contracts that call them?
- Are generated or hand-written Solidity interfaces checked against the Rust contract?
- Do tests deploy `out/<Contract>.wasm/foundry.json` or the correct current artifact?
- Is the cross-runtime call path tested, not just compiled?
- Are deployment addresses passed explicitly rather than hidden in scripts?

High-signal finding pattern:

```txt
[P1] Wasm dependency is never deployed in tests
The Solidity contract calls <interface>, but the test only deploys the Solidity contract. Add Wasm artifact deployment and pass the resulting address into the caller.
```

