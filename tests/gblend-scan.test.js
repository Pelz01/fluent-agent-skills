import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { test } from "node:test";
import { scanGblendProject } from "../shared/scripts/check-gblend-project.js";

test("scanner warns when wasm is present without wasm verification", () => {
  const dir = mkdtempSync(join(tmpdir(), "fluent-scan-"));
  try {
    mkdirSync(join(dir, "src"), { recursive: true });
    writeFileSync(join(dir, "foundry.toml"), "[profile.default]\nsrc = \"src\"\n");
    writeFileSync(join(dir, "src", "README.md"), "This project has a Wasm contract and uses gblend build.");

    const findings = scanGblendProject(dir);
    assert.ok(findings.some((finding) => finding.message.includes("--wasm")));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("scanner accepts minimal non-wasm project", () => {
  const dir = mkdtempSync(join(tmpdir(), "fluent-scan-"));
  try {
    mkdirSync(join(dir, "src"), { recursive: true });
    writeFileSync(join(dir, "foundry.toml"), "[rpc_endpoints]\nfluent_testnet = \"https://rpc.testnet.fluent.xyz\"\n");
    writeFileSync(join(dir, "src", "Counter.sol"), "contract Counter {}");

    const findings = scanGblendProject(dir);
    assert.equal(findings.length, 0);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

