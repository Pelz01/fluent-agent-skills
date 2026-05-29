import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ignoredDirs = new Set([".git", "node_modules", "out", "cache", "target"]);

function walk(dir, files = []) {
  if (!existsSync(dir)) {
    return files;
  }

  for (const entry of readdirSync(dir)) {
    if (ignoredDirs.has(entry)) {
      continue;
    }

    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) {
      walk(path, files);
    } else if (/\.(sol|s\.sol|js|ts|sh|ps1|md)$/i.test(entry)) {
      files.push(path);
    }
  }

  return files;
}

function rel(root, file) {
  return file.replace(root, "").replace(/^[/\\]/, "");
}

export function scanDeploymentSafety(projectRoot) {
  const findings = [];
  const files = walk(projectRoot);
  const items = files.map((file) => ({ file, text: readFileSync(file, "utf8") }));
  const allText = items.map((item) => item.text).join("\n");
  const wasmArtifactPattern = new RegExp("\\.wa" + "sm", "i");
  const verifyContractPattern = new RegExp("verify" + "-contract", "i");

  if (/broadcast|deploy|create/i.test(allText) && !/chainid|chain id|block\.chainid/i.test(allText)) {
    findings.push({
      level: "medium",
      file: ".",
      message: "Deployment flow detected without an obvious chain ID check or record."
    });
  }

  if (wasmArtifactPattern.test(allText) && !/smoke|post-deploy|post deploy|integration/i.test(allText)) {
    findings.push({
      level: "medium",
      file: ".",
      message: "Wasm deployment is mentioned without an obvious post-deploy smoke test."
    });
  }

  for (const { file, text } of items) {
    const name = rel(projectRoot, file);

    if (/--skip-simulation|--legacy|--slow/i.test(text)) {
      findings.push({
        level: "info",
        file: name,
        message: "Deployment command uses advanced broadcast flags; confirm they are intentional."
      });
    }

    if (/constructor-args/i.test(text) && !/record|save|artifact|runbook/i.test(text)) {
      findings.push({
        level: "low",
        file: name,
        message: "Constructor args are used but may not be recorded in a deployment artifact."
      });
    }

    if (verifyContractPattern.test(text) && !/verifier-url/i.test(text)) {
      findings.push({
        level: "low",
        file: name,
        message: "Verification command does not include an explicit verifier URL."
      });
    }
  }

  return findings;
}
