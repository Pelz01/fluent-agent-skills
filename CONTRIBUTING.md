# Contributing

Contributions should make coding agents better at Fluent-specific work.

Good contributions include:

- New skills with clear trigger conditions.
- Templates that demonstrate real Fluent workflows.
- Review rules for mistakes agents commonly miss.
- Scripts that detect project or skill-pack issues.
- Compatibility updates when Fluent tooling changes.

Avoid copying Fluent docs or source code into this repo. Summarize in original language and link to official sources.

## New Skill Checklist

- Add `skills/<skill-name>/SKILL.md`.
- Add `skills/<skill-name>/metadata.json`.
- Add `skills/<skill-name>/README.md`.
- Include clear trigger rules.
- Link to relevant shared references.
- Add at least one example prompt when useful.
- Run `npm test`.

