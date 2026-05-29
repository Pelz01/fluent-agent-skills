# Shared Scripts

Scripts in this repo are agent helpers. They should be conservative, readable, and dependency-light.

- `check-skill-pack.js`: validates this repository's skill structure.
- `check-gblend-project.js`: scans a Fluent project for common blended-workflow mistakes.
- `check-fluent-security.js`: scans for common security footguns such as leaked keys and risky Fluent verification/RPC patterns.
- `check-deployment-safety.js`: scans deployment runbooks/scripts for missing safety checks.
