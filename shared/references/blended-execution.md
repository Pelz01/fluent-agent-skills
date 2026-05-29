# Blended Execution

Blended execution means application logic can span execution environments while sharing one application-level flow.

Agent checklist:

- Identify every runtime involved.
- Identify each cross-runtime call boundary.
- Confirm whether calls are synchronous and atomic in the expected path.
- Add tests that fail if the Wasm dependency is missing or misaddressed.
- Document deployment order.

Do not describe Fluent as a bridge-based architecture unless the specific feature being discussed is actually a bridge.

Official source: https://docs.fluent.xyz/knowledge-base/fluent-overview/

