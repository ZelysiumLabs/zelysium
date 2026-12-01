import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const ignored = new Set([
  ".git",
  "node_modules",
  ".next",
  "out",
  "target",
  ".venv",
  "coverage",
  "__pycache__",
]);
const textExtensions = new Set([
  ".md",
  ".mjs",
  ".ts",
  ".tsx",
  ".rs",
  ".py",
  ".json",
  ".yml",
  ".toml",
  ".svg",
  ".css",
]);
const problems = [];
let files = 0;
let links = 0;

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const filename = path.join(directory, entry.name);
    const relative = path.relative(root, filename);
    if (entry.isSymbolicLink()) {
      problems.push(`${relative}: symbolic links are not portable source`);
    } else if (entry.isDirectory()) {
      await walk(filename);
    } else {
      files++;
      if (entry.name.startsWith(".env") && entry.name !== ".env.example") {
        problems.push(`${relative}: local environment file`);
      }
      if (!textExtensions.has(path.extname(filename)) || entry.name === "package-lock.json")
        continue;
      const text = await readFile(filename, "utf8");
      if (
        /github_pat_[A-Za-z0-9_]{30,}|gh[pousr]_[A-Za-z0-9]{30,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(
          text,
        )
      ) {
        problems.push(`${relative}: credential pattern; inspect locally`);
      }
      if (/\/(?:Users|Volumes)\/[A-Za-z0-9]/.test(text)) {
        problems.push(`${relative}: machine-specific absolute path`);
      }
      if (path.extname(filename) !== ".md") continue;
      for (const match of text.matchAll(/\[[^\]\n]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
        const url = match[1];
        if (/^(?:[a-z]+:|#|\/)/i.test(url)) continue;
        const destination = decodeURIComponent(url.split("#")[0]);
        if (!destination) continue;
        links++;
        try {
          await stat(path.resolve(path.dirname(filename), destination));
        } catch {
          problems.push(`${relative}: missing local link ${destination}`);
        }
      }
    }
  }
}

await walk(root);
assert.equal(problems.length, 0, problems.join("\n"));
console.log(`Repository checks passed: ${files} files and ${links} local documentation links.`);
