# Deployment And Verification

Fluent deployments should record enough data for another agent to reproduce and verify the run.

Minimum runbook:

- Network name and chain ID.
- RPC URL.
- Explorer/API URL.
- Deployer address.
- Commit hash.
- Contract names and addresses.
- Constructor args.
- Wasm artifact names.
- Verification commands.
- Post-deploy smoke test command.

For Wasm verification, ensure the command includes the Wasm artifact and `--wasm`.

Official source: https://docs.fluent.xyz/gblend/usage

