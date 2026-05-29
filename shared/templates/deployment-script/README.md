# Deployment Script Template

Runbook fields:

```txt
Network:
Chain ID:
RPC URL:
Explorer API:
Deployer:
Commit:

Wasm contracts:
- Name:
  Artifact:
  Address:
  Verify command:

Solidity contracts:
- Name:
  Constructor args:
  Address:
  Verify command:

Smoke tests:
- Command:
- Expected result:
```

Default public Testnet values:

```txt
Network: Fluent Testnet
Chain ID: 20994
RPC URL: https://rpc.testnet.fluent.xyz/
Explorer: https://testnet.fluentscan.xyz/
```

Wasm verification reminder:

```bash
gblend verify-contract <address> <Contract>.wasm --wasm --verifier blockscout --verifier-url <explorer-api>
```
