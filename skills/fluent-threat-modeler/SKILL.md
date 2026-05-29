# Fluent Threat Modeler

Use this skill when the user wants a threat model, risk register, security design review, or pre-audit preparation for a Fluent app.

## Trigger Examples

- "Threat model this Fluent app"
- "What can go wrong in this blended app?"
- "Prepare this for audit"
- "Create a risk register for deployment"

## Workflow

1. Identify assets: funds, privileged roles, contract state, Wasm dependencies, RPC/indexer outputs, deployment keys, and upgrade authority.
2. Identify trust boundaries: Solidity to Wasm, offchain to onchain, RPC to indexer, deployer to explorer verification, user wallet to app.
3. Map actors: users, deployers, admins, keepers, indexers, malicious contracts, compromised RPC, and protocol/runtime assumptions.
4. List Fluent-specific threats before generic smart contract threats.
5. Produce mitigations, test ideas, monitoring checks, and open questions.
6. Use the severity rubric for every material risk.

## Fluent-Specific Threat Areas

- Wasm dependency deployed at the wrong address.
- Solidity interface does not match the Rust/Wasm callable surface.
- Cross-runtime call failure is not handled or tested.
- Compatibility RPC output is treated as raw state truth.
- Deployment runbook skips Wasm verification.
- Admin or upgrade authority is unclear across contract families.
- Offchain services trust unverified explorer or RPC responses.

## Output

Prefer a concise table:

```txt
Risk | Severity | Scenario | Impact | Mitigation | Test/Monitor
```

## Read Next

- `shared/templates/threat-model/README.md`
- `shared/templates/deployment-risk-register/README.md`
- `shared/review-modules/severity-rubric.md`
- `shared/references/security-invariants.md`

