# RPC Compatibility

Fluent exposes Ethereum-compatible behavior for common tooling, while also having Fluent-native/raw state concepts.

Agent checklist for RPC and indexer work:

- Ask whether the tool needs compatibility RPC, raw RPC, or both.
- Avoid comparing raw code/state to Ethereum-compatible code/state without labeling the view.
- Document RPC methods used by the tool.
- Add diagnostics that print chain ID, RPC URL, and method names.
- For explorers/indexers, keep bytecode/account classification explicit.

Official source: https://docs.fluent.xyz/system-architecture/state-and-rpc-compatibility

