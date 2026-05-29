# Fluent Agent Skills

Independent, community-maintained skill pack for coding agents building on the Fluent ecosystem.

This repository helps agents build, review, debug, migrate, and deploy Fluent blended-execution applications using `gblend`, Fluentbase, Solidity, Rust/Wasm, and Fluent RPC patterns.

It is designed for Codex, Claude Code, Cursor, Windsurf, and generic coding agents.

It follows the portable agent-skills shape: each skill lives under `skills/<name>/SKILL.md`, with shared references, templates, anti-patterns, validation prompts, and local static checks.

## What This Is

Fluent official repositories provide protocol code, SDKs, CLIs, docs, and examples.

This repository provides an agent enablement layer:

- Skills that tell coding agents when and how to help with Fluent work.
- Templates for common blended app patterns.
- Review modules for Fluent-specific mistakes.
- Scripts that catch common project and skill-pack issues.
- Multi-agent entrypoints such as `AGENTS.md`, `CLAUDE.md`, Cursor rules, and Windsurf rules.
- Anti-patterns and adversarial prompts for measuring whether an agent actually learned Fluent-specific behavior.

## Skills

- `fluent-blended-app-builder`: Build Solidity + Rust/Wasm blended applications.
- `fluent-gblend-workflow`: Use `gblend` correctly for init, build, test, deploy, and verify.
- `fluentbase-rust-wasm`: Write and review Fluentbase Rust/Wasm contracts.
- `fluent-audit-reviewer`: Review Fluent apps for blended-execution risks.
- `fluent-migration-assistant`: Move Foundry/Solidity projects toward Fluent-ready structure.
- `fluent-rpc-indexer`: Build indexers and infra against Fluent RPC semantics.
- `fluent-deployment-verifier`: Produce deployment and Blockscout verification flows.
- `fluent-agent-debugger`: Debug failed Fluent builds, tests, deployments, and configs.
- `fluent-threat-modeler`: Create Fluent-specific threat models for blended apps.
- `fluent-protocol-reviewer`: Review protocol-adjacent Fluent code and runtime assumptions.

## Install

Local development:

```bash
npm install
npm test
```

Use the CLI from this checkout:

```bash
node bin/fluent-agent-skills.js doctor
node bin/fluent-agent-skills.js list
node bin/fluent-agent-skills.js ecosystem
node bin/fluent-agent-skills.js install codex
node bin/fluent-agent-skills.js security <project>
node bin/fluent-agent-skills.js deploy-safety <project>
```

After publishing, the intended shape is:

```bash
npx fluent-agent-skills doctor
npx fluent-agent-skills install codex
npx fluent-agent-skills install claude
npx fluent-agent-skills install cursor
npx fluent-agent-skills install windsurf
```

## Official Fluent Sources

This repo summarizes workflows in its own words and links to official sources instead of copying them.

- Fluent docs: https://docs.fluent.xyz/
- gblend docs: https://docs.fluent.xyz/gblend/
- Fluentbase: https://github.com/fluentlabs-xyz/fluentbase
- gblend: https://github.com/fluentlabs-xyz/gblend
- Fluent organization: https://github.com/fluentlabs-xyz

## Status

Early community tooling. Expect the compatibility notes and templates to evolve as Fluent tooling changes.
