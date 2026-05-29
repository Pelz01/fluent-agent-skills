# Deployment Review

Check:

- Deployment order is explicit.
- Wasm contract addresses are captured and reused.
- Constructor args are recorded.
- Chain ID and RPC URL are recorded.
- Wasm verification includes `--wasm`.
- Solidity verification includes constructor args when needed.
- Post-deploy smoke tests call across the runtime boundary.

