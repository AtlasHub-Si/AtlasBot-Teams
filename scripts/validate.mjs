import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, normalize, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { mainFile, readFolder } from "./teams-folder.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const FORBIDDEN_BRANDS = /\b(OpenMausBot|BotMRR|HubSpot|Paperclip|mausteam)\b/i;

function fail(message) {
  errors.push(message);
}

function safeFile(relPath, suffix) {
  if (typeof relPath !== "string" || !relPath.endsWith(suffix)) return false;
  const abs = resolve(root, normalize(relPath));
  return abs.startsWith(`${root}${sep}`) && existsSync(abs);
}

const catalogPath = join(root, "catalog.json");
const citiesRegistryPath = join(root, "registry", "cities.json");
const registeredCityKeys = new Set();

if (!existsSync(citiesRegistryPath)) {
  fail("registry/cities.json missing — canonical World-Cities registry is required");
} else {
  const reg = JSON.parse(readFileSync(citiesRegistryPath, "utf8"));
  if (reg.format !== "atlasbot.cities" || !Array.isArray(reg.cities)) {
    fail("registry/cities.json must be format atlasbot.cities");
  } else {
    for (const city of reg.cities) {
      if (registeredCityKeys.has(city.key)) fail(`registry/cities.json: duplicate city key "${city.key}"`);
      registeredCityKeys.add(city.key);
    }
  }
}

if (!existsSync(catalogPath)) {
  fail("catalog.json missing — run npm run catalog first");
} else {
  const catalog = JSON.parse(readFileSync(catalogPath, "utf8"));
  if (catalog.format !== "atlasbot.catalog" || catalog.version !== 1 || !Array.isArray(catalog.teams)) {
    fail("catalog.json must be atlasbot.catalog version 1");
  } else {
    const slugs = new Set();
    for (const team of catalog.teams) {
      if (slugs.has(team.slug)) fail(`duplicate slug ${team.slug}`);
      slugs.add(team.slug);

      if (!safeFile(team.manifest, ".atlasteam.json")) fail(`missing manifest ${team.manifest}`);
      if (!safeFile(team.package, ".md")) fail(`missing package ${team.package}`);
      if (!safeFile(team.readme, "README.md")) fail(`missing readme ${team.readme}`);
      for (const skill of team.skills ?? []) {
        if (!safeFile(skill, "SKILL.md")) fail(`missing skill ${skill}`);
      }
      for (const av of team.avatars ?? []) {
        const avPath = join(root, "public", av.picture.replace(/^\//, ""));
        if (!existsSync(avPath)) fail(`${team.slug}: missing avatar asset public${av.picture}`);
        if (registeredCityKeys.size > 0 && !registeredCityKeys.has(av.key)) {
          fail(`${team.slug}: agent "${av.key}" is not registered in registry/cities.json`);
        }
      }
    }

    const folders = readdirSync(join(root, "teams"), { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name);
    for (const folder of folders) {
      if (!mainFile(root, folder)) {
        fail(`teams/${folder}: missing team.md or bot.md`);
        continue;
      }
      const { errors: folderErrors } = readFolder(root, folder);
      folderErrors.forEach(fail);
      if (!slugs.has(folder)) fail(`teams/${folder}: not present in catalog.json (run npm run catalog)`);
    }

    // Brand hygiene scan across teams/ and packages/
    for (const dirName of ["teams", "packages"]) {
      const scanDir = join(root, dirName);
      if (!existsSync(scanDir)) continue;
      const walk = (d) => {
        for (const entry of readdirSync(d, { withFileTypes: true })) {
          const full = join(d, entry.name);
          if (entry.isDirectory()) walk(full);
          else if (/\.(md|json)$/.test(entry.name)) {
            const content = readFileSync(full, "utf8");
            const m = content.match(FORBIDDEN_BRANDS);
            if (m) fail(`${relative(root, full)}: forbidden external brand reference "${m[0]}"`);
          }
        }
      };
      walk(scanDir);
    }

    if (errors.length === 0) {
      console.log(`AtlasBot-Teams validated ${catalog.teams.length} teams cleanly (0 errors, 0 brand leaks).`);
    }
  }
}

if (errors.length > 0) {
  console.error("Validation failed:");
  for (const err of errors) console.error(`- ${err}`);
  process.exitCode = 1;
}
