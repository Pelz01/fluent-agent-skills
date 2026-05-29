# Threat Model Template

Use this template for Fluent app security design.

```txt
System:
Network:
Review date:
Commit:

Assets:
- 

Actors:
- 

Trust boundaries:
- Solidity contract <-> Rust/Wasm contract
- User/wallet <-> frontend/backend
- Backend/indexer <-> Fluent RPC
- Deployment scripts <-> explorer verification

Entry points:
- 

Fluent-specific assumptions:
- 

Risks:
| Risk | Severity | Scenario | Impact | Mitigation | Test/Monitor |
| --- | --- | --- | --- | --- | --- |

Open questions:
- 
```

