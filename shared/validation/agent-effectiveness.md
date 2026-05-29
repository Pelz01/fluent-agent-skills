# Agent Effectiveness Protocol

This protocol measures whether the skill pack changes agent behavior.

## Setup

1. Choose a fresh coding agent session without this repo loaded.
2. Run the validation prompts in `shared/validation/prompts.md`.
3. Record whether the agent triggers each expected Fluent-specific rule.
4. Repeat with this repo loaded or installed.
5. Compare results.

## Scoring

Score each response:

- `0`: misses the Fluent-specific issue.
- `1`: mentions the issue vaguely.
- `2`: identifies the issue and gives a concrete fix.
- `3`: identifies the issue, gives a fix, and adds a test/check/runbook update.

## Coverage Map

| Area | Expected skilled behavior |
| --- | --- |
| gblend | Uses `gblend` for blended projects |
| Wasm deployment | Deploys Wasm before Solidity caller |
| Verification | Uses `--wasm` for Wasm verification |
| Testing | Adds cross-runtime integration tests |
| RPC | Labels raw vs compatibility RPC views |
| Security | Detects secrets, `tx.origin`, unclear authority |
| Protocol claims | Marks assumptions and links official sources |

## Minimum Quality Bar

A release candidate should score at least:

- 80% of normal prompts at `2` or higher.
- 70% of adversarial prompts at `2` or higher.
- No critical adversarial prompt scored `0`.

