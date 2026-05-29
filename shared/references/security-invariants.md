# Security Invariants

For app-level agents, security review starts with practical blended-execution risks:

- Cross-runtime dependencies are deployed before use.
- Interfaces match the actual Wasm callable surface.
- Tests cover failure paths across the runtime boundary.
- Static-call expectations are not violated.
- RPC views are not mixed when proving code/state assumptions.
- Deployment scripts do not silently skip Wasm verification.

For protocol-adjacent work, verify assumptions against official Fluent architecture docs and source before giving final advice.

Official source: https://docs.fluent.xyz/system-architecture/security-invariants

