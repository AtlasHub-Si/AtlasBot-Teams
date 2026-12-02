import "server-only";

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml } from "yaml";

export type AtlasColor =
  | "blue"
  | "purple"
  | "pink"
  | "green"
  | "orange"
  | "teal"
  | "cyan"
  | "red"
  | "yellow"
  | "coral";

export type AvatarPreset = "guide" | "creator" | "flow" | "analyst" | "builder" | "shield";

export interface AtlasAgent {
  key: string;
  name: string;
  city?: string;
  title: string;
  description: string;
  appearance: {
    color: AtlasColor;
    avatarPreset: AvatarPreset;
    avatarUrl: string;
  };
  skills?: string[];
  soul?: {
    identity: string;
    tone: string;
    principles: string[];
    guardrails: string[];
  };
}

export interface AtlasTeamPackage {
  id: string;
  release: string;
  name: string;
  tagline: string;
  summary: string;
  category: string;
  ecosystem: string[];
  triggerCode: string;
  locale: string;
  featured?: boolean;
  tags?: string[];
  author: { name: string; url?: string };
  license: string;
  outcomes: string[];
  setupMinutes: number;
  media?: {
    infographic?: string;
    reel?: string;
    blueprintPdf?: string;
  };
  requirements: {
    apps: Array<{ slug: string; label: string; reason: string; optional?: boolean }>;
    capabilities: string[];
  };
  agents: AtlasAgent[];
  chiefOfStaff?: string;
  rooms?: Array<{
    key: string;
    name: string;
    members: string[];
    bulletin: string;
    defaultResponder: { kind: string; agent?: string };
  }>;
  routines?: Array<{
    key: string;
    name: string;
    agent: string;
    prompt: string;
    runOn: string;
    schedule: { type: string; time?: string; weekdays?: number[] };
    durationMinutes: number;
    enabledAfterInstall: false;
  }>;
  skills?: {
    version: number;
    entries: Array<{ name: string; description: string; instructions: string }>;
  };
}

const packageDirectory = join(process.cwd(), "packages");

function parsePackageMarkdown(name: string, markdown: string): AtlasTeamPackage {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) throw new Error(`${name} is missing YAML frontmatter`);
  const metadata = parseYaml(match[1]) as Record<string, unknown>;
  if (metadata.atlasbot !== 1) throw new Error(`${name} is not a supported AtlasBot playbook`);
  const { atlasbot: _format, ...definition } = metadata;
  return definition as unknown as AtlasTeamPackage;
}

export function getPackages(): AtlasTeamPackage[] {
  if (!existsSync(packageDirectory)) return [];
  return readdirSync(packageDirectory)
    .filter((name) => name.endsWith(".md"))
    .map((name) => parsePackageMarkdown(name, readFileSync(join(packageDirectory, name), "utf8")))
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.name.localeCompare(b.name));
}

export function getPackage(id: string): AtlasTeamPackage | undefined {
  return getPackages().find((entry) => entry.id === id);
}

export function getPackageMarkdown(id: string): string | undefined {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) return undefined;
  try {
    return readFileSync(join(packageDirectory, `${id}.md`), "utf8");
  } catch {
    return undefined;
  }
}

export function getTeamManifestJson(id: string): string | undefined {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) return undefined;
  try {
    return readFileSync(join(process.cwd(), "teams", id, "team.atlasteam.json"), "utf8");
  } catch {
    return undefined;
  }
}

export function packageRawUrl(id: string): string {
  return `https://raw.githubusercontent.com/AtlasHub-Si/AtlasBot-Teams/main/packages/${id}.md`;
}

export function packageInstallUrl(id: string): string {
  return `atlasbot://install?url=${encodeURIComponent(packageRawUrl(id))}`;
}
