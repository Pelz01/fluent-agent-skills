# Fluent Audit Reviewer

Use this skill for code review, security review, or audit-style analysis of Fluent projects.

## Review Order

1. Project shape: Foundry-only, `gblend`, mixed Solidity/Rust, infra, or protocol-adjacent.
2. Build and test path: can a fresh agent reproduce the workflow?
3. Cross-runtime calls: are Wasm deployments, interfaces, and atomic calls tested?
4. Deployment: are addresses, constructor args, and verification steps explicit?
5. Fluent-specific assumptions: raw vs compatibility RPC, runtime routing, account/code semantics, and static-call behavior.
6. General smart contract risks after Fluent-specific issues are covered.

## Output Style

Lead with findings, severity, file/line references, and concrete fixes. Keep summaries short.

## Read Next

- `shared/review-modules/blended-app-review.md`
- `shared/review-modules/deployment-review.md`
- `shared/references/security-invariants.md`

