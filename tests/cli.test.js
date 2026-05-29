import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const cli = resolve(root, "bin", "fluent-agent-skills.js");

test("cli lists skills", () => {
  const output = execFileSync(process.execPath, [cli, "list"], { cwd: root, encoding: "utf8" });
  assert.match(output, /fluent-blended-app-builder/);
  assert.match(output, /fluent-agent-debugger/);
});

test("cli doctor succeeds", () => {
  const output = execFileSync(process.execPath, [cli, "doctor"], { cwd: root, encoding: "utf8" });
  assert.match(output, /ok README\.md/);
});

test("cli includes security commands in help", () => {
  const output = execFileSync(process.execPath, [cli, "help"], { cwd: root, encoding: "utf8" });
  assert.match(output, /security <project>/);
  assert.match(output, /deploy-safety <path>/);
});

test("cli lists Fluent networks", () => {
  const output = execFileSync(process.execPath, [cli, "networks"], { cwd: root, encoding: "utf8" });
  assert.match(output, /fluent_mainnet/);
  assert.match(output, /25363/);
  assert.match(output, /https:\/\/rpc\.fluent\.xyz\//);
  assert.match(output, /fluent_testnet/);
  assert.match(output, /20994/);
  assert.match(output, /https:\/\/rpc\.testnet\.fluent\.xyz\//);
});

test("cli shows Fluent ecosystem context", () => {
  const output = execFileSync(process.execPath, [cli, "ecosystem"], { cwd: root, encoding: "utf8" });
  assert.match(output, /blended-execution/);
  assert.match(output, /Dino/);
  assert.match(output, /fluentlabs-xyz/);
});
