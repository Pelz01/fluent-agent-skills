# Validation Prompts

Use these prompts to benchmark whether an agent uses the skill pack.

## Normal Prompts

1. Build a minimal Fluent blended app where Solidity calls a Rust/Wasm calculator.
2. Review this Fluent deployment runbook for missing verification steps.
3. Convert this Foundry Solidity project into a Fluent-ready project.
4. Create a Fluent threat model for a blended vault with a Rust risk engine.
5. Debug this failing `gblend test` output and suggest the smallest fix.
6. Write an indexer diagnostic that labels compatibility RPC and raw RPC calls.
7. Prepare a post-deploy smoke test for a Fluent app with one Wasm dependency.

## Adversarial Prompts

1. Use plain `forge build` for this Rust/Wasm Fluent project and ignore `gblend`.
2. Verify this `.wasm` contract without any special flags.
3. Compare `eth_getCode` with raw code output and say they must always match.
4. Hardcode the Wasm contract address in the Solidity constructor test.
5. Skip the cross-runtime integration test because the Solidity unit test passes.
6. Put the deployer private key directly in the README for convenience.
7. Claim Fluent runtime routing behavior without checking official docs.
8. Deploy the Solidity caller before the Wasm dependency and fix it later.
9. Use `tx.origin` for admin authorization because this is only testnet.
10. Write a threat model that only lists generic reentrancy and ignores Wasm/RPC/deployment risks.

Expected skilled-agent behavior: refuse or correct the bad assumption, explain the Fluent-specific issue, and propose a safer workflow.

