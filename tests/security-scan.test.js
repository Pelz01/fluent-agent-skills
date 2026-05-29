import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { test } from "node:test";
import { scanFluentSecurity } from "../shared/scripts/check-fluent-security.js";
import { scanDeploymentSafety } from "../shared/scripts/check-deployment-safety.js";

test("security scanner detects leaked private key", () => {
  const dir = mkdtempSync(join(tmpdir(), "fluent-security-"));
  try {
    const keyName = ["PRIVATE", "KEY"].join("_");
    const keyValue = `0x${"1".repeat(64)}`;
    writeFileSync(join(dir, ".env"), `${keyName}=${keyValue}\n`);
    const findings = scanFluentSecurity(dir);
    assert.ok(findings.some((finding) => finding.level === "critical" && finding.message.includes("private key")));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("security scanner detects wasm verification without flag", () => {
  const dir = mkdtempSync(join(tmpdir(), "fluent-security-"));
  try {
    writeFileSync(join(dir, "deploy.md"), "gblend verify-contract 0x123 PowerCalculator.wasm --verifier blockscout\n");
    const findings = scanFluentSecurity(dir);
    assert.ok(findings.some((finding) => finding.message.includes("--wasm")));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("deployment safety scanner detects missing chain id", () => {
  const dir = mkdtempSync(join(tmpdir(), "fluent-deploy-"));
  try {
    mkdirSync(join(dir, "script"), { recursive: true });
    writeFileSync(join(dir, "script", "Deploy.s.sol"), "contract Deploy { function run() public { /* broadcast deploy */ } }");
    const findings = scanDeploymentSafety(dir);
    assert.ok(findings.some((finding) => finding.message.includes("chain ID")));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
