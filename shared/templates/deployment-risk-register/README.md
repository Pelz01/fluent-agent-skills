# Deployment Risk Register Template

Use this before deploying Fluent blended applications.

```txt
Deployment:
Network:
Chain ID:
Commit:
Deployer:

Risk register:
| Risk | Severity | Owner | Mitigation | Status |
| --- | --- | --- | --- | --- |
| Wasm dependency deployed at wrong address | High |  | Record address and smoke test caller | Open |
| Wasm verification skipped | Medium |  | Run gblend verify-contract with --wasm | Open |
| Constructor args not recorded | Medium |  | Save exact args and verification command | Open |
| RPC endpoint mismatch | Medium |  | Confirm chain ID before broadcast | Open |
| Admin key handling unclear | High |  | Document signer, multisig, and rotation | Open |

Post-deploy checks:
- Chain ID confirmed.
- Wasm contracts verified.
- Solidity contracts verified.
- Cross-runtime smoke test passed.
- Addresses committed to deployment artifact.
```

