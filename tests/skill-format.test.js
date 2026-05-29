import assert from "node:assert/strict";
import { test } from "node:test";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { validateSkillPack } from "../shared/scripts/check-skill-pack.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

test("skill pack validates", () => {
  const result = validateSkillPack(root);
  assert.equal(result.ok, true, result.messages.join("\n"));
});

test("quality benchmark folders are present", () => {
  const result = validateSkillPack(root);
  assert.ok(result.messages.includes("ok shared/anti-patterns/ANTI-PATTERNS.md"));
  assert.ok(result.messages.includes("ok shared/validation/prompts.md"));
  assert.ok(result.messages.includes("ok .claude-plugin/plugin.json"));
});
