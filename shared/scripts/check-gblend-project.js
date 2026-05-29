import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

function walk(dir, files = []) {
  if (!existsSync(dir)) {
    return files;
  }

  for (const entry of readdirSync(dir)) {
    if (["node_modules", ".git", "out", "cache", "target", "lib"].includes(entry)) {
      continue;
    }

    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) {
      walk(path, files);
    } else {
      files.push(path);
    }
  }

  return files;
}

function readIfExists(path) {
  return existsSync(path) ? readFileSync(path, "utf8") : "";
}

export function scanGblendProject(projectRoot) {
  const findings = [];
  const foundryToml = readIfExists(join(projectRoot, "foundry.toml"));
  const files = walk(projectRoot);
  const textFiles = files.filter((file) => /\.(sol|rs|toml|md|js|ts|sh|ps1)$/i.test(file));
  const contents = textFiles.map((file) => ({ file, text: readIfExists(file) }));

  const hasRustContract = contents.some(({ file, text }) => file.endsWith("Cargo.toml") && /fluentbase/i.test(text));
  const mentionsWasm = contents.some(({ text }) => /wasm/i.test(text));
  const usesGblend = contents.some(({ text }) => /gblend/i.test(text));
  const usesForge = contents.some(({ text }) => /\bforge\b/i.test(text));

  if (!existsSync(join(projectRoot, "foundry.toml"))) {
    findings.push({ level: "warn", message: "Missing foundry.toml; Fluent gblend projects normally keep Foundry-style config." });
  }

  if (foundryToml && !/fluent/i.test(foundryToml)) {
    findings.push({ level: "info", message: "foundry.toml does not mention a Fluent RPC endpoint." });
  }

  if ((hasRustContract || mentionsWasm) && !usesGblend) {
    findings.push({ level: "warn", message: "Project mentions Rust/Wasm but does not mention gblend in scanned files." });
  }

  if (hasRustContract && usesForge && !usesGblend) {
    findings.push({ level: "warn", message: "Rust/Wasm contract detected with forge references but no gblend references." });
  }

  if (mentionsWasm) {
    const hasWasmVerify = contents.some(({ text }) => /verify-contract[\s\S]*--wasm|--wasm[\s\S]*verify-contract/i.test(text));
    if (!hasWasmVerify) {
      findings.push({ level: "warn", message: "Wasm is mentioned but no verification command with --wasm was found." });
    }

    const hasDeployCodeArtifact = contents.some(({ text }) => /deployCode\(["']out\/[^"']+\.wasm\/foundry\.json["']\)/i.test(text));
    if (!hasDeployCodeArtifact) {
      findings.push({ level: "info", message: "No test deployment of out/<Contract>.wasm/foundry.json was found." });
    }
  }

  return findings;
}

