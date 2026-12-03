// AtlasBot-Teams Template Folder Reader & Builder
// Reads teams/<slug>/team.md + skills/<name>/SKILL.md and builds:
//   - catalog.json (atlasbot.catalog v1)
//   - packages/<slug>.md (atlasbot: 1 single-file Chief-of-Staff playbook)
//   - teams/<slug>/team.atlasteam.json (atlasbot.team v1 manifest for 1-click import)
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml, stringify as stringifyYaml } from "yaml";

export const MAIN_FILES = ["team.md", "bot.md"];
export const GENERATED_IN_FOLDER = ["team.atlasteam.json"];
export const GENERATED_MARK = "# Generated from teams/";
export const COLORS = new Set(["blue", "purple", "pink", "green", "orange", "teal", "cyan", "red", "yellow", "coral"]);
export const AVATAR_PRESETS = new Set(["guide", "creator", "flow", "analyst", "builder", "shield"]);

const FOLDER_MAX_BYTES = 4 * 1024 * 1024;
const KEY = /^[a-z0-9][a-z0-9_-]*$/;
const SKILL_NAME = /^[a-z0-9][a-z0-9-]{0,63}$/;
const SECRET = /(?:sk-(?:proj-|ant-)?[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|xox[abprs]-[A-Za-z0-9-]{10,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----)/;

const text = (value, max) => typeof value === "string" && value.trim().length > 0 && value.trim().length <= max;
const optional = (value, max) => value === undefined || value === null || (typeof value === "string" && value.length <= max);

export function mainFile(root, slug) {
  return MAIN_FILES.find((name) => existsSync(join(root, "teams", slug, name))) ?? null;
}

export function frontmatter(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) throw new Error("missing YAML frontmatter");
  const value = parseYaml(match[1], { maxAliasCount: 0 });
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("frontmatter is not an object");
  return { meta: value, body: markdown.slice(match[0].length) };
}

function listFiles(dir, prefix = "") {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isSymbolicLink()) return [{ path, link: true }];
    return entry.isDirectory() ? listFiles(join(dir, entry.name), path) : [{ path }];
  });
}

function allowedPath(path) {
  if (MAIN_FILES.includes(path) || path === "README.md" || GENERATED_IN_FOLDER.includes(path)) return true;
  if (/^skills\/[a-z0-9][a-z0-9-]{0,63}\/SKILL\.md$/.test(path)) return true;
  return /^avatars\/[a-z0-9][a-z0-9_-]{0,63}\.(?:webp|png|jpg)$/.test(path);
}

export function readFolder(root, slug) {
  const errors = [];
  const at = `teams/${slug}`;
  const dir = join(root, "teams", slug);
  const fail = (message) => { errors.push(`${at}: ${message}`); };

  if (!/^[a-z0-9][a-z0-9-]{0,62}$/.test(slug)) fail("folder name must be a lowercase slug");
  const main = mainFile(root, slug);
  if (!main) return { errors: [`${at}: needs team.md or bot.md`], folder: null };

  const files = listFiles(dir);
  let bytes = 0;
  for (const file of files) {
    if (file.link) { fail(`${file.path} is a symlink`); continue; }
    if (!allowedPath(file.path)) { fail(`${file.path} is not an allowed template file`); continue; }
    bytes += statSync(join(dir, file.path)).size;
    if (file.path.endsWith(".md")) {
      const content = readFileSync(join(dir, file.path), "utf8");
      if (SECRET.test(content)) fail(`${file.path} looks like it contains a secret or API key`);
    }
  }
  if (bytes > FOLDER_MAX_BYTES) fail("exceeds 4 MB");

  let meta, body;
  try {
    ({ meta, body } = frontmatter(readFileSync(join(dir, main), "utf8")));
  } catch (error) {
    return { errors: [...errors, `${at}/${main}: ${error.message}`], folder: null };
  }

  const where = `${at}/${main}`;
  const bad = (message) => errors.push(`${where}: ${message}`);
  if (meta.atlasbot !== 2) bad("expected atlasbot: 2");
  if (!text(meta.name, 100)) bad("name is required");
  if (!text(meta.tagline, 180)) bad("tagline is required");
  if (!optional(meta.summary, 2000)) bad("summary too long");
  if (!optional(meta.category, 80)) bad("category too long");
  if (meta.setupMinutes !== undefined && (!Number.isInteger(meta.setupMinutes) || meta.setupMinutes < 1 || meta.setupMinutes > 240)) {
    bad("setupMinutes must be 1-240");
  }

  const agents = Array.isArray(meta.agents) ? meta.agents : [];
  if (agents.length === 0 || agents.length > 50) bad("agents must contain 1-50 agents");
  const keys = new Set();
  const named = new Set();
  for (const [index, agent] of agents.entries()) {
    const who = `agent ${index + 1}`;
    if (!text(agent?.key, 64) || !KEY.test(agent.key)) bad(`${who} has invalid key`);
    else if (keys.has(agent.key)) bad(`${who} duplicates key ${agent.key}`);
    else keys.add(agent.key);
    if (!text(agent?.name, 100)) bad(`${who} needs a name`);
    const preset = agent?.appearance?.avatarPreset;
    if (preset !== undefined && !AVATAR_PRESETS.has(preset)) {
      bad(`${who} uses unknown avatarPreset "${preset}"`);
    }
    for (const skill of agent?.skills ?? []) {
      if (typeof skill !== "string" || !SKILL_NAME.test(skill)) bad(`${who} invalid skill name`);
      else if (!existsSync(join(dir, "skills", skill, "SKILL.md"))) bad(`${who} references missing skills/${skill}/SKILL.md`);
      else named.add(skill);
    }
  }

  const leader = meta.team?.leader ?? meta.chiefOfStaff;
  if (leader !== undefined && !keys.has(leader)) bad("team.leader references unknown agent");

  for (const [index, routine] of (Array.isArray(meta.routines) ? meta.routines : []).entries()) {
    if (routine?.enabledAfterInstall !== false) bad(`routine ${index + 1} must set enabledAfterInstall: false`);
    if (routine?.agent !== undefined && !keys.has(routine.agent)) bad(`routine ${index + 1} references unknown agent`);
  }

  const skills = [];
  if (existsSync(join(dir, "skills"))) {
    for (const name of readdirSync(join(dir, "skills")).sort()) {
      const path = join(dir, "skills", name, "SKILL.md");
      if (!existsSync(path)) continue;
      const content = readFileSync(path, "utf8");
      try {
        const { meta: skill } = frontmatter(content);
        if (skill.name !== name) errors.push(`${at}/skills/${name}/SKILL.md: name must match folder "${name}"`);
        if (!text(skill.description, 1024)) errors.push(`${at}/skills/${name}/SKILL.md: description required`);
        skills.push({ name, description: String(skill.description ?? "").trim(), instructions: content });
      } catch (error) {
        errors.push(`${at}/skills/${name}/SKILL.md: ${error.message}`);
      }
    }
  }

  const files_ = files.filter((f) => !f.link).map((f) => f.path).sort();
  return {
    errors,
    folder: errors.length ? null : { slug, kind: main === "bot.md" ? "bot" : "department", main, meta, body, skills, named, files: files_ },
  };
}

const color = (value) => (COLORS.has(value) ? value : "blue");

function defaults(folder) {
  const { meta } = folder;
  return {
    release: meta.release ? String(meta.release) : "1.0.0",
    summary: text(meta.summary, 2000) ? meta.summary.trim() : meta.tagline.trim(),
    category: text(meta.category, 80) ? meta.category.trim() : "Operações",
    author: text(meta.author?.name, 100)
      ? { name: meta.author.name.trim(), ...(meta.author.url ? { url: meta.author.url } : {}) }
      : { name: "AtlasHub.SI", url: "https://atlashub.si" },
    license: text(meta.license, 80) ? meta.license.trim() : "MIT",
    ecosystem: Array.isArray(meta.ecosystem) && meta.ecosystem.length ? meta.ecosystem : ["AtlasDesk-Suite", "AtlasBot"],
    triggerCode: text(meta.triggerCode, 40) ? meta.triggerCode.trim().toUpperCase() : folder.slug.toUpperCase().replace(/-/g, ""),
    locale: text(meta.locale, 16) ? meta.locale.trim() : "PT-BR",
    featured: Boolean(meta.featured),
    outcomes: Array.isArray(meta.outcomes) && meta.outcomes.length ? meta.outcomes.map((v) => v.trim()) : [meta.tagline.trim()],
    setupMinutes: Number.isInteger(meta.setupMinutes) ? meta.setupMinutes : 5,
    apps: (meta.requirements?.apps ?? []).map((app) => ({
      slug: text(app.slug, 80) && KEY.test(app.slug)
        ? app.slug
        : app.label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "app",
      label: app.label.trim(),
      reason: text(app.reason, 240) ? app.reason.trim() : `Conectar ${app.label.trim()}.`,
      ...(app.optional === true ? { optional: true } : {}),
    })),
  };
}

export function packageV1(folder, root) {
  const { meta, slug } = folder;
  const base = defaults(folder);
  const leader = meta.team?.leader ?? meta.chiefOfStaff ?? meta.agents[0].key;

  const mediaBase = join(root, "public", "media", slug);
  const media = {
    ...(existsSync(join(mediaBase, "infographic-4x5.png")) ? { infographic: `/media/${slug}/infographic-4x5.png` } : {}),
    ...(existsSync(join(mediaBase, "reel-pt-br.mp4")) ? { reel: `/media/${slug}/reel-pt-br.mp4` } : {}),
    ...(existsSync(join(mediaBase, "blueprint-pt-br.pdf")) ? { blueprintPdf: `/media/${slug}/blueprint-pt-br.pdf` } : {}),
  };

  const resolveAvatarUrl = (agentKey, preset) => {
    const safePreset = AVATAR_PRESETS.has(preset) ? preset : "guide";
    if (existsSync(join(root, "public", "avatars", "cities", `${agentKey}.png`))) {
      return `/avatars/cities/${agentKey}.png`;
    }
    return `/avatars/${safePreset}.png`;
  };

  const agents = meta.agents.map((agent) => ({
    key: agent.key,
    name: agent.name.trim(),
    city: agent.city?.trim() || agent.name.trim(),
    title: text(agent.title, 200) ? agent.title.trim() : "Especialista",
    description: typeof agent.description === "string" ? agent.description.trim() : "",
    appearance: {
      color: color(agent.appearance?.color),
      avatarPreset: AVATAR_PRESETS.has(agent.appearance?.avatarPreset) ? agent.appearance.avatarPreset : "guide",
      avatarUrl: resolveAvatarUrl(agent.key, agent.appearance?.avatarPreset),
    },
    ...(agent.soul ? { soul: agent.soul } : {}),
    ...(Array.isArray(agent.skills) && agent.skills.length ? { skills: agent.skills } : {}),
  }));

  const rooms = (Array.isArray(meta.rooms) ? meta.rooms : []).map((room) => ({
    key: room.key,
    name: room.name,
    members: room.members,
    bulletin: typeof room.bulletin === "string" ? room.bulletin : "",
    defaultResponder: room.defaultResponder ?? { kind: "agent", agent: leader },
  }));

  const routines = (Array.isArray(meta.routines) ? meta.routines : []).map((r) => ({
    ...r,
    enabledAfterInstall: false,
  }));

  const referencedSkills = folder.skills.filter((s) => folder.named.has(s.name));

  const pkg = {
    id: slug,
    release: base.release,
    name: meta.name.trim(),
    tagline: meta.tagline.trim(),
    summary: base.summary,
    category: base.category,
    ecosystem: base.ecosystem,
    triggerCode: base.triggerCode,
    locale: base.locale,
    featured: base.featured,
    author: base.author,
    license: base.license,
    ...(Array.isArray(meta.tags) ? { tags: meta.tags } : {}),
    outcomes: base.outcomes,
    setupMinutes: base.setupMinutes,
    ...(Object.keys(media).length ? { media } : {}),
    requirements: {
      apps: base.apps,
      capabilities: Array.isArray(meta.requirements?.capabilities) ? meta.requirements.capabilities : [],
    },
    agents,
    chiefOfStaff: leader,
    ...(rooms.length ? { rooms } : {}),
    ...(routines.length ? { routines } : {}),
    ...(referencedSkills.length ? { skills: { version: 1, entries: referencedSkills } } : {}),
  };

  const front = `---\n${GENERATED_MARK}${folder.slug}/${folder.main} by scripts/build-catalog.mjs. Edit teams/${folder.slug}/ instead.\n${stringifyYaml({ atlasbot: 1, ...pkg }, { lineWidth: 0 }).trim()}\n---\n`;

  const agentDocs = agents
    .map((a) => {
      const soulBlock = a.soul
        ? `\n- **Identidade (\`SOUL.md\`):** ${a.soul.identity}\n- **Tom & Postura:** ${a.soul.tone}\n- **Princípios:** ${(a.soul.principles ?? []).join(" · ")}\n- **Guardrails (nunca fazer):** ${(a.soul.guardrails ?? []).join(" · ")}`
        : "";
      return `### ${a.name} — ${a.title}\n**Chave:** \`${a.key}\` · **Avatar:** \`${a.appearance.avatarPreset}\`\n\n${a.description}${soulBlock}`;
    })
    .join("\n\n");

  const connDocs = base.apps
    .map((app) => `- **${app.label}${app.optional ? " (recomendada)" : " (obrigatória)"}:** ${app.reason}`)
    .join("\n");

  const skillDocs = referencedSkills
    .map((s) => `- **\`${s.name}\`:** ${s.description}`)
    .join("\n");

  const roomDocs = rooms
    .map((r) => `### ${r.name}\n**Membros:** ${r.members.map((m) => `\`${m}\``).join(", ")}\n\n${r.bulletin}`)
    .join("\n\n");

  const body = `
# ${pkg.name}

${pkg.tagline}

> **Entregue este arquivo ao Chefe de Gabinete do AtlasBot.** Este é o blueprint completo da equipe no ecossistema **${base.ecosystem.join(" + ")}** (AtlasHub.SI).

## Ativação (Chefe de Gabinete — AtlasBot)

Atue como **Chefe de Gabinete do AtlasBot** (arquitetura AtlasHub.SI). Leia o documento completo antes de agir. Confirme o objetivo do usuário e eventuais informações faltantes, depois crie a sala, instancie cada agente especialista (preservando os nomes de Cidades do Mundo, papéis, \`SOUL.md\` e \`SKILL.md\`) e valide o fluxo com um teste interno antes de qualquer envio externo.

Nunca peça senhas ou chaves de API coladas em texto plano — utilize sempre o fluxo oficial de conexões do **AtlasDesk-Suite** e **AtlasBot**. Nunca envie mensagens, publique conteúdo, gaste orçamento ou ative rotinas sem aprovação humana explícita. Todas as rotinas iniciam pausadas.

## Missão

${pkg.summary}

## Resultados Esperados

${pkg.outcomes.map((o) => `- ${o}`).join("\n")}

## Conexões & Integrações

${connDocs}

## Equipe (Cidades do Mundo)

${agentDocs}

## Chefe de Sala (Default Responder)

O líder operacional da sala é \`${leader}\`. Este agente coordena delegações, consolida entregas e apresenta decisões claras para aprovação humana.

${roomDocs ? `## Sala Operacional\n\n${roomDocs}\n` : ""}
${skillDocs ? `## Skills (SKILL.md)\n\n${skillDocs}\n` : ""}
## Regra de Conclusão

Entregue um resultado objetivo ao usuário, separe fatos observados de hipóteses, cite fontes e datas quando usar dados externos e deixe explícito o que depende de aprovação humana em 1 clique.

---
*© AtlasHub.SI · Propriedade & Arquitetura de Agentes · AtlasBot-Teams*
`;

  return `${front}${body}`;
}

export function manifestV1(folder, root) {
  const { meta } = folder;
  const base = defaults(folder);
  const leader = meta.team?.leader ?? meta.chiefOfStaff ?? meta.agents[0].key;
  const room = Array.isArray(meta.rooms) ? meta.rooms[0] : undefined;

  return {
    format: "atlasbot.team",
    version: 1,
    owner: "AtlasHub.SI",
    ecosystem: base.ecosystem,
    triggerCode: base.triggerCode,
    locale: base.locale,
    team: {
      name: meta.name.trim(),
      description: base.summary,
      members: meta.agents.map((agent) => {
        const preset = AVATAR_PRESETS.has(agent.appearance?.avatarPreset) ? agent.appearance.avatarPreset : "guide";
        const hasCityAvatar = root && existsSync(join(root, "public", "avatars", "cities", `${agent.key}.png`));
        return {
          key: agent.key,
          name: agent.name.trim(),
          title: agent.title?.trim() || "Especialista",
          description: agent.description?.trim() || "",
          appearance: {
            color: color(agent.appearance?.color),
            avatarPreset: preset,
            avatarUrl: hasCityAvatar ? `/avatars/cities/${agent.key}.png` : `/avatars/${preset}.png`,
          },
          skills: agent.skills ?? [],
        };
      }),
      room: {
        name: room ? room.name : `${meta.name.trim()} Room`,
        bulletin: room?.bulletin ?? "",
        defaultResponder: { kind: "member", member: leader },
      },
    },
  };
}

export function catalogEntry(folder, root) {
  const { meta, slug } = folder;
  const base = defaults(folder);
  const mediaBase = join(root, "public", "media", slug);

  return {
    slug,
    name: meta.name.trim(),
    summary: meta.tagline.trim(),
    category: base.category,
    ecosystem: base.ecosystem,
    triggerCode: base.triggerCode,
    locale: base.locale,
    featured: base.featured,
    outcome: base.outcomes[0].slice(0, 300),
    setupMinutes: base.setupMinutes,
    package: `packages/${slug}.md`,
    manifest: `teams/${slug}/team.atlasteam.json`,
    readme: `teams/${slug}/README.md`,
    folder: `teams/${slug}`,
    main: `teams/${slug}/${folder.main}`,
    kind: folder.kind,
    author: base.author.name,
    members: meta.agents.length,
    skills: folder.skills.map((s) => `teams/${slug}/skills/${s.name}/SKILL.md`),
    requires: { apps: base.apps.map((a) => a.label) },
    media: {
      infographic: existsSync(join(mediaBase, "infographic-4x5.png")) ? `/media/${slug}/infographic-4x5.png` : null,
      reel: existsSync(join(mediaBase, "reel-pt-br.mp4")) ? `/media/${slug}/reel-pt-br.mp4` : null,
      blueprintPdf: existsSync(join(mediaBase, "blueprint-pt-br.pdf")) ? `/media/${slug}/blueprint-pt-br.pdf` : null,
    },
    avatars: meta.agents.map((agent) => {
      const preset = AVATAR_PRESETS.has(agent.appearance?.avatarPreset) ? agent.appearance.avatarPreset : "guide";
      const hasCityAvatar = existsSync(join(root, "public", "avatars", "cities", `${agent.key}.png`));
      return {
        key: agent.key,
        name: agent.name.trim(),
        title: agent.title?.trim() || "Especialista",
        color: color(agent.appearance?.color),
        avatarPreset: preset,
        picture: hasCityAvatar ? `/avatars/cities/${agent.key}.png` : `/avatars/${preset}.png`,
      };
    }),
  };
}

export function teamReadme(folder) {
  const { meta, slug } = folder;
  const base = defaults(folder);
  const bots = meta.agents.map((a) => `- **${a.name.trim()}** (\`${a.key}\`) — ${a.title.trim()}`).join("\n");
  const skills = folder.skills.map((s) => `- **\`${s.name}\`:** ${s.description}`).join("\n");
  return `# ${meta.name.trim()}\n\n${meta.tagline.trim()}\n\n**Stack:** ${base.ecosystem.join(" · ")} · **Código Comentário:** \`${base.triggerCode}\` · **Idioma:** \`${base.locale}\`\n\n## Agentes (Cidades do Mundo)\n\n${bots}\n\n## Skills\n\n${skills}\n\n## Como Instalar\n\nImporte \`teams/${slug}/team.atlasteam.json\` no **AtlasBot / AtlasDesk-Suite** ou copie o playbook completo em [\`packages/${slug}.md\`](../../packages/${slug}.md) diretamente para o seu **Chefe de Gabinete**.\n\n---\n*© AtlasHub.SI · Propriedade & Arquitetura de Agentes*\n`;
}
