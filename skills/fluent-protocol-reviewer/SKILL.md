# Fluent Protocol Reviewer

Use this skill only for protocol-adjacent Fluent code or infrastructure-sensitive changes.

Examples include runtime routing, precompiles, rWasm execution, gas/fuel accounting, account wrappers, raw RPC behavior, bridges/hooks, proof/witness code, and low-level host interfaces.

## Workflow

1. Identify whether the change is app-level or protocol-adjacent.
2. Locate the exact runtime, precompile, RPC, or state transition boundary affected.
3. Read the relevant official docs/source before making claims.
4. Check consensus, determinism, metering, memory, static-call, and upgrade assumptions.
5. Look for mismatch between compatibility behavior and raw/native behavior.
6. Produce findings with severity, affected invariant, reproduction path, and recommended fix.

## Review Questions

- Can two nodes execute this path differently?
- Can untrusted input allocate or decode before bounds checks?
- Is gas/fuel charged before expensive work?
- Can static-call context mutate state through an indirect path?
- Can runtime routing be bypassed or confused?
- Can an upgrade change behavior without the expected authority path?
- Does RPC presentation hide a state distinction that infra relies on?

## Guardrails

- Do not invent protocol behavior.
- Mark uncertain claims as assumptions.
- Prefer official Fluent docs and source links for consensus-sensitive details.
- If the code is app-level only, use `fluent-audit-reviewer` instead.

## Read Next

- `shared/review-modules/protocol-sensitive-review.md`
- `shared/review-modules/severity-rubric.md`
- `shared/references/security-invariants.md`
- `shared/references/rpc-compatibility.md`

