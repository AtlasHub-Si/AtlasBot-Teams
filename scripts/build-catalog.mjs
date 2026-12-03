import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { catalogEntry, GENERATED_MARK, mainFile, manifestV1, packageV1, readFolder, teamReadme } from "./teams-folder.mjs";

export function buildCatalog(root) {
  mkdirSync(join(root, "packages"), { recursive: true });
  const written = [];
  const write = (relPath, content) => {
    const target = join(root, relPath);
    if (existsSync(target) && readFileSync(target, "utf8") === content) return;
    writeFileSync(target, content, "utf8");
    written.push(relPath);
  };

  const slugs = readdirSync(join(root, "teams"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  const entries = [];
  const skipped = [];

  for (const slug of slugs) {
    if (!mainFile(root, slug)) continue;
    const { errors, folder } = readFolder(root, slug);
    if (!folder) {
      skipped.push(`${slug}: ${errors.join("; ")}`);
      continue;
    }
    const markdown = packageV1(folder, root);
    write(`packages/${slug}.md`, markdown);
    write(`teams/${slug}/team.atlasteam.json`, `${JSON.stringify(manifestV1(folder, root), null, 2)}\n`);
    write(`teams/${slug}/README.md`, teamReadme(folder));
    entries.push(catalogEntry(folder, root));
  }

  // Remove orphaned generated packages
  const kept = new Set(entries.map((e) => e.package));
  for (const file of readdirSync(join(root, "packages")).filter((f) => f.endsWith(".md"))) {
    const rel = `packages/${file}`;
    const content = readFileSync(join(root, rel), "utf8");
    if (!kept.has(rel) && content.includes(`\n${GENERATED_MARK}`)) {
      rmSync(join(root, rel));
      written.push(`(removed) ${rel}`);
    }
  }

  const catalog = {
    format: "atlasbot.catalog",
    version: 1,
    owner: "AtlasHub.SI",
    ecosystem: ["AtlasDesk-Suite", "AtlasBot", "AtlasHQ"],
    teams: entries,
  };
  write("catalog.json", `${JSON.stringify(catalog, null, 2)}\n`);
  return { written, entries: entries.length, skipped };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const { written, entries, skipped } = buildCatalog(root);
  console.log(`AtlasBot-Teams: built ${entries} teams; ${written.length ? `updated ${written.length} files` : "up to date"}.`);
  if (skipped.length) {
    console.error(`Skipped:\n- ${skipped.join("\n- ")}`);
    process.exitCode = 1;
  }
}
