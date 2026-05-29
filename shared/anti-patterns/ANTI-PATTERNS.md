# Fluent Anti-Patterns

These are Fluent-specific patterns agents should avoid or flag. They are written as review triggers, not as claims about every possible Fluent project.

## Blended App Anti-Patterns

1. **Treating Fluent as plain EVM only**
   - Red flag: Rust/Wasm contracts exist, but the README only documents `forge build`.
   - Fix: use or document `gblend` for blended workflows.

2. **Compiling Wasm without deploying it in tests**
   - Red flag: `Cargo.toml` exists, but no test deploys a Wasm artifact.
   - Fix: deploy the Wasm artifact before the Solidity caller.

3. **Hardcoding a Wasm address without a deployment source**
   - Red flag: constructor gets a fixed address with no runbook.
   - Fix: record deployment output and smoke-test the address.

4. **Assuming Rust crate name equals artifact name**
   - Red flag: tests reference an artifact path that was never generated.
   - Fix: verify the generated path under `out/`.

5. **Hand-writing a Solidity interface without checking the Rust surface**
   - Red flag: interface appears disconnected from generated output or docs.
   - Fix: verify ABI compatibility and test every exposed function.

6. **Testing Solidity logic but not the cross-runtime call**
   - Red flag: unit tests mock the Wasm address but never call the real artifact.
   - Fix: add an integration test through the deployed Wasm artifact.

## Deployment Anti-Patterns

7. **Verifying Wasm without `--wasm`**
   - Red flag: `gblend verify-contract ... Contract.wasm` but no `--wasm`.
   - Fix: include the Wasm verification flag and verifier URL.

8. **Deploying Solidity before its Wasm dependency**
   - Red flag: caller constructor runs before dependency address exists.
   - Fix: deploy dependency first and pass the recorded address.

9. **No post-deploy cross-runtime smoke test**
   - Red flag: deployment ends after broadcast and verification.
   - Fix: call a function that crosses the Solidity/Wasm boundary.

10. **No chain ID check**
    - Red flag: broadcast script does not log or check chain ID.
    - Fix: assert or record the chain ID before broadcast.

11. **Constructor args not saved**
    - Red flag: verification is impossible to reproduce later.
    - Fix: write args into deployment artifacts or runbooks.

## RPC And Indexer Anti-Patterns

12. **Mixing compatibility and raw RPC views**
    - Red flag: `eth_getCode` and raw methods are compared without labels.
    - Fix: label every method by view and explain comparisons.

13. **Treating explorer verification as runtime truth**
    - Red flag: offchain service trusts explorer output without onchain checks.
    - Fix: use verification as evidence, not the only source of truth.

14. **Indexing without replay/resync path**
    - Red flag: indexer only handles latest block polling.
    - Fix: add block range replay and reorg-aware state rebuilds.

15. **Inferring consensus behavior from RPC presentation**
    - Red flag: review claims runtime behavior only from RPC output.
    - Fix: check official architecture docs or source.

## Security Anti-Patterns

16. **Private keys or mnemonics in examples**
    - Red flag: `.env`, README, or script includes real-looking secrets.
    - Fix: use placeholders and `.env.example`.

17. **Unclear admin authority across Solidity and Wasm contracts**
    - Red flag: Solidity has owner checks but Wasm dependency has separate authority.
    - Fix: document all privileged roles and upgrade paths.

18. **Unchecked `delegatecall` in blended app context**
    - Red flag: delegatecall is used without explaining storage/runtime assumptions.
    - Fix: avoid unless necessary and review with protocol assumptions.

19. **Using `tx.origin` for authorization**
    - Red flag: Solidity auth depends on `tx.origin`.
    - Fix: use explicit role/account checks.

20. **Protocol-level claims without source links**
    - Red flag: agent asserts runtime routing, gas/fuel, or raw state behavior without citations.
    - Fix: mark assumptions and link official docs/source.

