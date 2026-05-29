# Protocol-Sensitive Review

Use this for Fluent runtime, precompile, RPC, account, proof, or low-level host changes.

Check:

- Determinism across nodes.
- Metering before expensive work.
- Bounds checks before allocation, copy, decode, or host calls.
- Static-call immutability.
- Runtime routing and account ownership assumptions.
- Upgrade authority and migration behavior.
- Error handling and panic boundaries.
- Compatibility RPC versus raw/native state views.
- Test coverage for malformed inputs and boundary values.

Finding pattern:

```txt
[High] Bounds check occurs after allocation in <path>
Affected invariant: bounds-before-allocation.
Scenario: attacker submits <input> that forces allocation before size validation.
Impact: node resource exhaustion or inconsistent failure behavior.
Recommended fix: validate length and metering before allocation.
Test: add malformed input case with maximum declared length.
```

