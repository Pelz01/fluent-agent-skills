import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ignoredDirs = new Set([".git", "node_modules", "out", "cache", "target", "dist", "build"]);
const textFilePattern = /\.(sol|rs|toml|md|js|ts|json|env|example|sh|ps1|yml|yaml)$/i;
const taskMarkerPattern = new RegExp("TO" + "DO|FIX" + "ME", "i");
const sensitiveContextPattern = /security|auth|admin|upgrade|verify|wasm|rpc/i;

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
    } else if (textFilePattern.test(entry)) {
      files.push(path);
    }
  }

  return files;
}

function read(path) {
  return readFileSync(path, "utf8");
}

function relative(root, file) {
  return file.replace(root, "").replace(/^[/\\]/, "");
}

export function scanFluentSecurity(projectRoot) {
  const findings = [];
  const files = walk(projectRoot);

  for (const file of files) {
    const text = read(file);
    const name = relative(projectRoot, file);

    if (/PRIVATE_KEY\s*=\s*(0x)?[a-fA-F0-9]{64}/.test(text)) {
      findings.push({
        level: "critical",
        file: name,
        message: "Possible private key committed in plain text."
      });
    }

    if (/0x[a-fA-F0-9]{64}/.test(text) && !/1111111111111111111111111111111111111111111111111111111111111111|0000000000000000000000000000000000000000000000000000000000000000/.test(text)) {
      findings.push({
        level: "high",
        file: name,
        message: "64-hex value found; confirm it is not a private key."
      });
    }

    if (/MNEMONIC\s*=\s*["']?([a-z]+ ){11,23}[a-z]+["']?/i.test(text)) {
      findings.push({
        level: "critical",
        file: name,
        message: "Possible mnemonic phrase committed in plain text."
      });
    }

    if (/verify-contract/i.test(text) && /\.wasm/i.test(text) && !/--wasm/i.test(text)) {
      findings.push({
        level: "high",
        file: name,
        message: "Wasm verification command appears to be missing --wasm."
      });
    }

    if (/eth_getRawCode|eth_getRawStorage/i.test(text) && /eth_getCode|eth_getStorageAt/i.test(text) && !/compat|raw/i.test(text)) {
      findings.push({
        level: "medium",
        file: name,
        message: "Raw and compatibility RPC methods appear together without explicit labeling."
      });
    }

    if (/delegatecall/i.test(text) && /\.sol$/i.test(file)) {
      findings.push({
        level: "medium",
        file: name,
        message: "delegatecall found; review carefully in blended app context."
      });
    }

    if (/tx\.origin/i.test(text) && /\.sol$/i.test(file)) {
      findings.push({
        level: "high",
        file: name,
        message: "tx.origin authorization pattern found."
      });
    }

    if (taskMarkerPattern.test(text) && sensitiveContextPattern.test(text)) {
      findings.push({
        level: "info",
        file: name,
        message: `Security-relevant ${["TO", "DO"].join("")}/${["FIX", "ME"].join("")} found.`
      });
    }
  }

  return findings;
}
