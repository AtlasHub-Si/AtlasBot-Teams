import Directory, { type DirectoryEntry } from "@/components/Directory";
import { getPackages } from "@/lib/packages";

export default function Home() {
  const entries: DirectoryEntry[] = getPackages().map((entry) => ({
    id: entry.id,
    name: entry.name,
    tagline: entry.tagline,
    summary: entry.summary,
    category: entry.category,
    ecosystem: entry.ecosystem,
    triggerCode: entry.triggerCode,
    locale: entry.locale,
    setupMinutes: entry.setupMinutes,
    apps: entry.requirements.apps.map((app) => ({ slug: app.slug, label: app.label })),
    agents: entry.agents.map((agent) => ({
      name: agent.name,
      title: agent.title,
      color: agent.appearance.color,
      avatarPreset: agent.appearance.avatarPreset,
      avatarUrl: agent.appearance.avatarUrl,
    })),
    skillsCount: entry.skills?.entries.length ?? 0,
    hasInfographic: Boolean(entry.media?.infographic),
    hasReel: Boolean(entry.media?.reel),
    hasPdf: Boolean(entry.media?.blueprintPdf),
  }));

  return <Directory entries={entries} />;
}
