import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const requiredTopLevel = [
  "README.md",
  "NOTICE.md",
  "AGENTS.md",
  "CLAUDE.md",
  "package.json",
  "compatibility.md"
];

const requiredSkillFiles = ["SKILL.md", "README.md", "metadata.json"];

export function validateSkillPack(root) {
  const messages = [];
  let ok = true;

  for (const file of requiredTopLevel) {
    const exists = existsSync(join(root, file));
    messages.push(`${exists ? "ok" : "missing"} ${file}`);
    ok = ok && exists;
  }

  const skillsDir = join(root, "skills");
  if (!existsSync(skillsDir)) {
    return { ok: false, messages: [...messages, "missing skills/"] };
  }

  const skills = readdirSync(skillsDir)
    .filter((name) => statSync(join(skillsDir, name)).isDirectory())
    .sort();

  if (skills.length === 0) {
    ok = false;
    messages.push("missing skill directories");
  }

  for (const skill of skills) {
    for (const file of requiredSkillFiles) {
      const path = join(skillsDir, skill, file);
      const exists = existsSync(path);
      messages.push(`${exists ? "ok" : "missing"} skills/${skill}/${file}`);
      ok = ok && exists;
    }

    const metadataPath = join(skillsDir, skill, "metadata.json");
    if (existsSync(metadataPath)) {
      try {
        const metadata = JSON.parse(readFileSync(metadataPath, "utf8"));
        const hasRequiredMetadata = Boolean(metadata.name && metadata.description && Array.isArray(metadata.triggers));
        messages.push(`${hasRequiredMetadata ? "ok" : "invalid"} skills/${skill}/metadata.json fields`);
        ok = ok && hasRequiredMetadata;
      } catch {
        messages.push(`invalid skills/${skill}/metadata.json JSON`);
        ok = false;
      }
    }
  }

  const referencesDir = join(root, "shared", "references");
  const templatesDir = join(root, "shared", "templates");
  const reviewDir = join(root, "shared", "review-modules");
  const antiPatternsDir = join(root, "shared", "anti-patterns");
  const validationDir = join(root, "shared", "validation");
  const claudePluginDir = join(root, ".claude-plugin");
  for (const dir of [referencesDir, templatesDir, reviewDir, antiPatternsDir, validationDir, claudePluginDir]) {
    const exists = existsSync(dir);
    messages.push(`${exists ? "ok" : "missing"} ${dir.replace(root + "\\", "").replace(root + "/", "")}`);
    ok = ok && exists;
  }

  for (const file of [
    "shared/anti-patterns/ANTI-PATTERNS.md",
    "shared/validation/prompts.md",
    "shared/validation/agent-effectiveness.md",
    "shared/references/networks.md",
    "shared/references/networks.json",
    "shared/references/ecosystem.md",
    "shared/references/ecosystem.json",
    ".claude-plugin/plugin.json",
    ".claude-plugin/marketplace.json"
  ]) {
    const exists = existsSync(join(root, file));
    messages.push(`${exists ? "ok" : "missing"} ${file}`);
    ok = ok && exists;
  }

  return { ok, messages };
}
