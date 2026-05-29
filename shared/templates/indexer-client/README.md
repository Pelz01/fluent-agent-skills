# Indexer Client Template

Use this when creating Fluent-aware indexers or diagnostics.

Minimum behavior:

- Print network, chain ID, and RPC URL on startup.
- Label each RPC method as compatibility or raw.
- Keep account/code/hash comparisons within one view unless deliberately comparing both.
- Log method name and block tag for every state read.
- Add a resync/replay path.

Example output shape:

```txt
network=fluent-testnet rpc=https://...
view=compat method=eth_getCode address=0x... block=latest
view=raw method=eth_getRawCode address=0x... block=latest
```

Default public Testnet values:

```txt
network=fluent-testnet
chainId=20994
rpc=https://rpc.testnet.fluent.xyz/
ws=wss://rpc.testnet.fluent.xyz/ws
explorer=https://testnet.fluentscan.xyz/
```
