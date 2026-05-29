# Fluent Networks And RPC

Last checked: 2026-05-29

Agents should know the public Fluent networks and must verify live values against official Fluent docs before production deployment.

Official source: https://docs.fluent.xyz/connect-to-fluent/

## Fluent Mainnet

Use Mainnet only when the user explicitly asks for production deployment, production querying, bridging, or mainnet verification.

```toml
[rpc_endpoints]
fluent_mainnet = "https://rpc.fluent.xyz"
```

Network facts:

- Network name: Fluent Mainnet
- HTTPS RPC URL: `https://rpc.fluent.xyz/`
- Chain ID: `25363`
- Symbol: `ETH`
- Explorer: `https://fluentscan.xyz/`
- Portal/bridge: `https://portal.fluent.xyz/`

Agent rules for Mainnet:

- Do not default to Mainnet for examples or tests.
- Verify the endpoint with `eth_chainId` before deployment.
- Record the returned chain ID in deployment artifacts.
- Ask before broadcasting transactions or using private keys.

Example endpoint validation:

```bash
curl -s https://rpc.fluent.xyz/ \
  -H "content-type: application/json" \
  -d '{"jsonrpc":"2.0","method":"eth_chainId","params":[],"id":1}'
```

## Fluent Testnet

Use Testnet for normal development and testing.

```toml
[rpc_endpoints]
fluent_testnet = "https://rpc.testnet.fluent.xyz"
```

Network facts:

- Network name: Fluent Testnet
- HTTPS RPC URL: `https://rpc.testnet.fluent.xyz/`
- WebSocket RPC URL: `wss://rpc.testnet.fluent.xyz/ws`
- Chain ID: `20994`
- Symbol: `ETH`
- Explorer: `https://testnet.fluentscan.xyz/`
- Faucet/dev portal: `https://testnet.fluent.xyz/dev-portal`

## Fluent Devnet

Use Devnet only when a task explicitly needs the developer preview environment. It is experimental and may reset.

```toml
[rpc_endpoints]
fluent_devnet = "https://rpc.devnet.fluent.xyz"
```

Network facts:

- Network name: Fluent Developer Preview
- HTTPS RPC URL: `https://rpc.devnet.fluent.xyz/`
- WebSocket RPC URL: `wss://rpc.dev.gblend.xyz/ws`
- Chain ID: `20993`
- Symbol: `ETH`
- Explorer: `https://devnet.fluentscan.xyz/`
- Faucet/dev portal: `https://testnet.fluent.xyz/dev-portal`

## Agent Rules

- Default to `fluent_testnet` when scaffolding examples.
- Add chain ID checks to deployment scripts.
- Do not ask the user for the RPC URL unless they need a private endpoint, custom provider, or non-default network.
- Do ask before broadcasting transactions or using a private key.
- Treat network values as time-sensitive; verify official docs when deployment matters.
