"use client";

import { ArrowUpRight, FileText, Hash, Play, Search, ShieldCheck, Sparkles, Star, Users } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import AtlasAvatar from "@/components/AtlasAvatar";
import ConnectorIcon from "@/components/ConnectorIcon";
import GitHubMark from "@/components/GitHubMark";

export interface DirectoryEntry {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  category: string;
  ecosystem: string[];
  triggerCode: string;
  locale: string;
  setupMinutes: number;
  apps: Array<{ slug: string; label: string }>;
  agents: Array<{ name: string; title: string; color: string; avatarPreset: string; avatarUrl?: string }>;
  skillsCount: number;
  hasReel: boolean;
  hasPdf: boolean;
  hasInfographic: boolean;
}

export default function Directory({ entries }: { entries: DirectoryEntry[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(() => {
    return ["all", ...Array.from(new Set(entries.map((e) => e.category)))];
  }, [entries]);

  const totalAgents = useMemo(() => entries.reduce((acc, e) => acc + e.agents.length, 0), [entries]);
  const totalSkills = useMemo(() => entries.reduce((acc, e) => acc + e.skillsCount, 0), [entries]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter((e) => {
      if (category !== "all" && e.category !== category) return false;
      if (!q) return true;
      return [
        e.name,
        e.tagline,
        e.category,
        e.triggerCode,
        ...e.ecosystem,
        ...e.agents.map((a) => `${a.name} ${a.title}`),
        ...e.apps.map((a) => a.label),
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [entries, category, search]);

  return (
    <main className="page-shell">
      {/* Executive Public Hero */}
      <section className="hero-panel">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <img src="/brand/atlasdesk-logo.png" alt="AtlasDesk" className="hero-desk-logo" />
            <span className="hero-badge">CATÁLOGO PÚBLICO · PT-BR</span>
          </div>
          <h1>
            Equipes de Agentes IA prontas para o seu <span>AtlasBot</span>
          </h1>
          <p className="hero-sub">
            Arquiteturas reais nomeadas por <strong>Cidades do Mundo</strong>, com <code>SOUL.md</code>,{" "}
            <code>SKILL.md</code>, infográficos 4K, vídeo explicativo de 45s e Dossiê PDF de 4 páginas — integradas ao{" "}
            <strong>AtlasDesk-Suite</strong> e governadas pelo <strong>AtlasHQ</strong>.
          </p>

          <div className="hero-search-row">
            <label className="search-box">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar equipe, cidade (Lisboa, Tóquio, Berlim...) ou código (#MARKETING100X)..."
              />
            </label>
          </div>

          <div className="hero-stats">
            <div>
              <strong>{entries.length}</strong>
              <span>Equipes Curadas</span>
            </div>
            <div>
              <strong>{totalAgents}</strong>
              <span>Agentes (Cidades)</span>
            </div>
            <div>
              <strong>{totalSkills}</strong>
              <span>Skills Auditáveis</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Controle Humano</span>
            </div>
          </div>
        </div>

        {/* 3D AtlasBot Squad Showcase */}
        <div className="hero-squad" aria-hidden="true">
          <div className="squad-grid">
            <div className="squad-tile">
              <AtlasAvatar src="/avatars/cities/lisboa.png" preset="guide" name="Lisboa · Estratégia" color="blue" size={96} floating />
              <span>Lisboa</span>
              <small>Estratégia</small>
            </div>
            <div className="squad-tile">
              <AtlasAvatar src="/avatars/cities/paris.png" preset="creator" name="Paris · Criativo" color="purple" size={96} floating />
              <span>Paris</span>
              <small>Criativo</small>
            </div>
            <div className="squad-tile">
              <AtlasAvatar src="/avatars/cities/toquio.png" preset="flow" name="Tóquio · Fluxo" color="pink" size={96} floating />
              <span>Tóquio</span>
              <small>Operações</small>
            </div>
            <div className="squad-tile">
              <AtlasAvatar src="/avatars/cities/zurique.png" preset="analyst" name="Zurique · Dados" color="green" size={96} floating />
              <span>Zurique</span>
              <small>Analytics</small>
            </div>
            <div className="squad-tile">
              <AtlasAvatar src="/avatars/cities/berlim.png" preset="builder" name="Berlim · Técnico" color="orange" size={96} floating />
              <span>Berlim</span>
              <small>Engenharia</small>
            </div>
            <div className="squad-tile">
              <AtlasAvatar src="/avatars/cities/rio.png" preset="flow" name="Rio · Comunidade" color="pink" size={96} floating />
              <span>Rio</span>
              <small>Comunidade</small>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="filter-bar" aria-label="Filtrar por categoria">
        <div className="filter-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`pill-btn ${category === cat ? "active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat === "all" ? "Todas as Equipes" : cat}
            </button>
          ))}
        </div>
        <span className="result-count">
          {filtered.length} {filtered.length === 1 ? "equipe disponível" : "equipes disponíveis"}
        </span>
      </section>

      {/* Team Cards Grid */}
      <section className="team-grid">
        {filtered.map((entry) => {
          const lead = entry.agents[0];
          return (
            <article key={entry.id} className="team-card">
              <Link href={`/teams/${entry.id}`} className="team-card-link">
                <div className="card-top">
                  <div className="card-badges">
                    <span className="cat-badge">{entry.category}</span>
                    <span className="trigger-badge">
                      <Hash size={11} aria-hidden="true" />
                      {entry.triggerCode}
                    </span>
                  </div>
                  <ArrowUpRight size={18} className="card-arrow" aria-hidden="true" />
                </div>

                <div className="card-head">
                  <AtlasAvatar
                    src={lead?.avatarUrl}
                    preset={lead?.avatarPreset ?? "guide"}
                    name={lead?.name ?? entry.name}
                    color={lead?.color ?? "blue"}
                    size={72}
                    floating
                  />
                  <div>
                    <h2>{entry.name}</h2>
                    <div className="ecosystem-row">
                      {entry.ecosystem.map((eco) => (
                        <span key={eco} className="eco-chip">
                          {eco}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="card-tagline">{entry.tagline}</p>

                {/* World-City Agents Strip */}
                <div className="cities-strip">
                  {entry.agents.map((ag) => (
                    <span key={ag.name} className="city-chip">
                      <img src={ag.avatarUrl || `/avatars/${ag.avatarPreset}.png`} alt="" width={22} height={22} />
                      <strong>{ag.name}</strong>
                    </span>
                  ))}
                </div>

                {/* Connectors */}
                <div className="card-connectors">
                  {entry.apps.slice(0, 4).map((app) => (
                    <span key={app.slug} className="connector-chip">
                      <ConnectorIcon slug={app.slug} label={app.label} size="small" />
                      <span>{app.label}</span>
                    </span>
                  ))}
                </div>

                <div className="card-footer">
                  <div className="card-meta">
                    <span>
                      <Users size={13} aria-hidden="true" /> {entry.agents.length} cidades
                    </span>
                    <span>·</span>
                    <span>{entry.skillsCount} skills</span>
                    <span>·</span>
                    <span>~{entry.setupMinutes} min</span>
                  </div>
                  <div className="asset-pills">
                    {entry.hasInfographic && <span title="Infográfico 4K"><Sparkles size={13} /> 4K</span>}
                    {entry.hasReel && <span title="Reel 45s PT-BR"><Play size={13} /> 45s</span>}
                    {entry.hasPdf && <span title="Blueprint PDF 4 páginas"><FileText size={13} /> PDF</span>}
                  </div>
                </div>
              </Link>
            </article>
          );
        })}
      </section>

      {/* Community & Distribution Strip */}
      <section className="community-banner">
        <div className="community-copy">
          <span className="banner-kicker">
            <ShieldCheck size={15} aria-hidden="true" /> OPEN SOURCE (LICENÇA MIT) · COMUNIDADE ATLASHUB &amp; ATLASCLUB
          </span>
          <h2>Ajude o AtlasBot-Teams a crescer: dê uma estrela no GitHub e participe</h2>
          <p>
            Projeto público sob <strong>Licença MIT</strong>. Cada equipe inclui manifesto instalável (
            <code>.atlasteam.json</code>), prompt completo para o Chefe de Gabinete do <strong>AtlasBot</strong>,
            infográficos 4K e dossiê executivo em PDF. Dê uma estrela no GitHub, faça um fork, proponha novas Cidades ou
            envie um Pull Request!
          </p>
        </div>
        <div className="community-actions">
          <a
            href="https://github.com/AtlasHub-Si/AtlasBot-Teams"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            <GitHubMark size={16} />
            <span>Dar Estrela no GitHub</span>
            <Star size={14} aria-hidden="true" />
          </a>
          <Link href="/publish" className="btn btn-secondary">
            Como Contribuir →
          </Link>
        </div>
      </section>
    </main>
  );
}
