#!/usr/bin/env node

import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, copyFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { validateSkillPack } from "../shared/scripts/check-skill-pack.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

const command = process.argv[2] ?? "help";
const target = process.argv[3];

function usage() {
  console.log(`fluent-agent-skills

Commands:
  list                 List available skills
  networks             Show known Fluent public network/RPC details
  ecosystem            Show Fluent ecosystem context and official channels
  doctor               Validate this skill pack
  scan <project>       Scan a Fluent project for common workflow issues
  security <project>   Scan for common security footguns
  deploy-safety <path> Scan deployment scripts and runbooks
  install <target>     Install agent entrypoints for codex, claude, cursor, or windsurf
  help                 Show this help
`);
}

function listSkills() {
  const skillsDir = join(root, "skills");
  const skills = readdirSync(skillsDir)
    .filter((name) => statSync(join(skillsDir, name)).isDirectory())
    .sort();

  for (const skill of skills) {
    const metadataPath = join(skillsDir, skill, "metadata.json");
    const metadata = JSON.parse(readFileSync(metadataPath, "utf8"));
    console.log(`${metadata.name}: ${metadata.description}`);
  }
}

function listNetworks() {
  const registryPath = join(root, "shared", "references", "networks.json");
  const registry = JSON.parse(readFileSync(registryPath, "utf8"));
  console.log(`Last checked: ${registry.lastChecked || "unknown"}`);
  console.log(`Official source: ${registry.officialSource || "N/A"}`);
  if (registry.providerSources?.length) {
    console.log(`Provider sources: ${registry.providerSources.join(", ")}`);
  }
  for (const network of registry.networks || []) {
    console.log("");
    console.log(`${network.key || "unknown"} (${network.name || "Unnamed"})`);
    console.log(`  chainId: ${network.chainId ?? "provider-specific; verify with eth_chainId"}`);
    console.log(`  rpc: ${network.rpcUrl ?? "provider endpoint required"}`);
    console.log(`  ws: ${network.wsRpcUrl ?? "provider endpoint required if needed"}`);
    console.log(`  explorer: ${network.explorer ?? "verify with provider/official docs"}`);
    if (network.portal) {
      console.log(`  portal: ${network.portal}`);
    }
    console.log(`  faucet: ${network.faucet ?? "not applicable"}`);
    console.log(`  note: ${network.stability || "N/A"}`);
  }
}

function showEcosystem() {
  const ecosystemPath = join(root, "shared", "references", "ecosystem.json");
  const ecosystem = JSON.parse(readFileSync(ecosystemPath, "utf8"));
  console.log(`Last checked: ${ecosystem.lastChecked || "unknown"}`);
  console.log(`Positioning: ${ecosystem.positioning || "N/A"}`);
  console.log("");
  console.log("Public leadership:");
  for (const person of ecosystem.publicLeadership || []) {
    console.log(`  ${person.name || "Unknown"}: ${person.role || "member"} (${person.identityNote || "N/A"})`);
    console.log(`    source: ${person.source || "N/A"}`);
  }
  console.log("");
  console.log("Funding:");
  for (const item of ecosystem.funding || []) {
    console.log(`  ${item.date || "unknown"}: ${item.amount || "undisclosed"}`);
    console.log(`    lead investors: ${(item.leadInvestors || []).join(", ")}`);
    console.log(`    source: ${item.source || "N/A"}`);
  }
  console.log("");
  console.log("Official channels:");
  for (const [key, value] of Object.entries(ecosystem.officialChannels || {})) {
    console.log(`  ${key}: ${value}`);
  }
  console.log("");
  console.log("Agent rules:");
  for (const rule of ecosystem.agentRules || []) {
    console.log(`  - ${rule}`);
  }
}

async function scanProject(projectPath) {
  if (!projectPath) {
    throw new Error("scan requires a project path");
  }

  const { scanGblendProject } = await import("../shared/scripts/check-gblend-project.js");
  const findings = scanGblendProject(resolve(projectPath));
  if (findings.length === 0) {
    console.log("No common Fluent workflow issues found.");
    return;
  }

  for (const finding of findings) {
    console.log(`[${finding.level}] ${finding.message}`);
  }
}

async function scanSecurity(projectPath) {
  if (!projectPath) {
    throw new Error("security requires a project path");
  }

  const { scanFluentSecurity } = await import("../shared/scripts/check-fluent-security.js");
  const findings = scanFluentSecurity(resolve(projectPath));
  if (findings.length === 0) {
    console.log("No common security footguns found.");
    return;
  }

  for (const finding of findings) {
    console.log(`[${finding.level}] ${finding.file}: ${finding.message}`);
  }
}

async function scanDeploySafety(projectPath) {
  if (!projectPath) {
    throw new Error("deploy-safety requires a project path");
  }

  const { scanDeploymentSafety } = await import("../shared/scripts/check-deployment-safety.js");
  const findings = scanDeploymentSafety(resolve(projectPath));
  if (findings.length === 0) {
    console.log("No common deployment safety issues found.");
    return;
  }

  for (const finding of findings) {
    console.log(`[${finding.level}] ${finding.file}: ${finding.message}`);
  }
}

function copyRecursive(source, destination) {
  const stat = statSync(source);
  if (stat.isDirectory()) {
    mkdirSync(destination, { recursive: true });
    for (const entry of readdirSync(source)) {
      copyRecursive(join(source, entry), join(destination, entry));
    }
    return;
  }

  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(source, destination);
}

function install(targetName) {
  const home = process.env.HOME || process.env.USERPROFILE;
  if (!home) {
    throw new Error("Could not resolve home directory");
  }

  const installers = {
    codex: () => {
      const destination = join(home, ".codex", "skills", "fluent-agent-skills");
      copyRecursive(join(root, "skills"), join(destination, "skills"));
      copyRecursive(join(root, "shared"), join(destination, "shared"));
      copyFileSync(join(root, "AGENTS.md"), join(destination, "AGENTS.md"));
      return destination;
    },
    claude: () => {
      const destination = join(home, ".claude", "fluent-agent-skills");
      copyRecursive(join(root, "skills"), join(destination, "skills"));
      copyRecursive(join(root, "shared"), join(destination, "shared"));
      copyFileSync(join(root, "CLAUDE.md"), join(destination, "CLAUDE.md"));
      return destination;
    },
    cursor: () => {
      const destination = join(process.cwd(), ".cursor", "rules");
      mkdirSync(destination, { recursive: true });
      copyFileSync(
        join(root, ".cursor", "rules", "fluent-agent-skills.mdc"),
        join(destination, "fluent-agent-skills.mdc")
      );
      return destination;
    },
    windsurf: () => {
      const destination = join(process.cwd(), ".windsurf", "rules");
      mkdirSync(destination, { recursive: true });
      copyFileSync(
        join(root, ".windsurf", "rules", "fluent-agent-skills.md"),
        join(destination, "fluent-agent-skills.md")
      );
      return destination;
    }
  };

  if (!installers[targetName]) {
    throw new Error("install target must be one of: codex, claude, cursor, windsurf");
  }

  const destination = installers[targetName]();
  console.log(`Installed ${targetName} support to ${destination}`);
}

try {
  if (command === "help" || command === "--help" || command === "-h") {
    usage();
  } else if (command === "list") {
    listSkills();
  } else if (command === "networks") {
    listNetworks();
  } else if (command === "ecosystem") {
    showEcosystem();
  } else if (command === "doctor") {
    const result = validateSkillPack(root);
    for (const line of result.messages) {
      console.log(line);
    }
    if (!result.ok) {
      process.exitCode = 1;
    }
  } else if (command === "scan") {
    await scanProject(target);
  } else if (command === "security") {
    await scanSecurity(target);
  } else if (command === "deploy-safety") {
    await scanDeploySafety(target);
  } else if (command === "install") {
    install(target);
  } else {
    usage();
    process.exitCode = 1;
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
