import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2, ExternalLink, FileDown, Hash, Shield, Sparkles } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import AtlasAvatar from "@/components/AtlasAvatar";
import ConnectorIcon from "@/components/ConnectorIcon";
import CopyMarkdown from "@/components/CopyMarkdown";
import DownloadJsonButton from "@/components/DownloadJsonButton";
import { getPackage, getPackageMarkdown, getPackages, getTeamManifestJson } from "@/lib/packages";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPackages().map((entry) => ({ slug: entry.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getPackage(slug);
  if (!entry) return {};
  return {
    title: entry.name,
    description: entry.tagline,
  };
}

export default async function TeamDetailPage({ params }: Props) {
  const { slug } = await params;
  const entry = getPackage(slug);
  const markdown = getPackageMarkdown(slug);
  const manifestJson = getTeamManifestJson(slug);
  if (!entry || !markdown) notFound();

  const lead = entry.agents[0];
  const related = getPackages().filter((p) => p.id !== entry.id).slice(0, 3);

  return (
    <main className="detail-shell">
      <nav className="breadcrumbs" aria-label="Navegação">
        <Link href="/" className="back-link">
          <ArrowLeft size={15} /> Voltar ao catálogo
        </Link>
        <span>/</span>
        <span>{entry.category}</span>
      </nav>

      {/* Hero Card */}
      <section className="detail-hero-card">
        <div className="detail-hero-top">
          <div className="detail-identity">
            <AtlasAvatar
              src={lead?.appearance.avatarUrl}
              preset={lead?.appearance.avatarPreset ?? "guide"}
              name={lead?.name ?? entry.name}
              color={lead?.appearance.color ?? "blue"}
              size={88}
              floating
            />
            <div>
              <div className="card-badges">
                <span className="cat-badge">{entry.category}</span>
                {entry.ecosystem.map((eco) => (
                  <span key={eco} className="eco-chip">
                    {eco}
                  </span>
                ))}
                <span className="trigger-badge">
                  <Hash size={11} /> {entry.triggerCode}
                </span>
              </div>
              <h1>{entry.name}</h1>
              <p className="detail-tagline">{entry.tagline}</p>
            </div>
          </div>
        </div>

        <p className="detail-summary">{entry.summary}</p>

        <div className="detail-actions">
          <CopyMarkdown markdown={markdown} label="Copiar Prompt Chefe de Gabinete" variant="primary" />
          {entry.media?.blueprintPdf && (
            <a href={entry.media.blueprintPdf} download className="btn btn-secondary">
              <FileDown size={16} aria-hidden="true" />
              <span>Baixar Blueprint PDF (4 págs)</span>
            </a>
          )}
          {manifestJson && (
            <DownloadJsonButton filename={`${entry.id}.atlasteam.json`} jsonContent={manifestJson} />
          )}
        </div>

        <div className="trigger-callout">
          <Sparkles size={16} aria-hidden="true" />
          <span>
            <strong>Código de Comentário Social:</strong> Publique o Reel com a chamada{" "}
            <em>&ldquo;Escreva <code>{entry.triggerCode}</code> nos comentários para receber este projeto completo&rdquo;</em>.
          </span>
        </div>
      </section>

      {/* Media Showcase: 4K Infographic + 45s Narrated Reel */}
      {(entry.media?.infographic || entry.media?.reel) && (
        <section className="media-showcase">
          {entry.media?.infographic && (
            <div className="media-card">
              <div className="media-card-head">
                <h2>Mapa Arquitetural 4K (4:5)</h2>
                <a href={entry.media.infographic} target="_blank" rel="noreferrer" className="text-link">
                  Abrir em 4K <ExternalLink size={13} />
                </a>
              </div>
              <a href={entry.media.infographic} target="_blank" rel="noreferrer" className="infographic-wrap">
                <img src={entry.media.infographic} alt={`Infográfico ${entry.name}`} />
              </a>
            </div>
          )}

          {entry.media?.reel && (
            <div className="media-card">
              <div className="media-card-head">
                <h2>Reel Explicativo (45s · PT-BR)</h2>
                <a href={entry.media.reel} download className="text-link">
                  Baixar MP4 <FileDown size={13} />
                </a>
              </div>
              <div className="reel-wrap">
                <video
                  src={entry.media.reel}
                  poster={entry.media.infographic}
                  controls
                  playsInline
                  preload="metadata"
                />
              </div>
            </div>
          )}
        </section>
      )}

      {/* World-City Agents + SOUL.md */}
      <section className="section-block">
        <div className="section-head">
          <h2>Equipe — Agentes (Cidades do Mundo) &amp; SOUL.md</h2>
          <span>{entry.agents.length} especialistas coordenados</span>
        </div>
        <div className="agents-grid">
          {entry.agents.map((agent, idx) => (
            <article key={agent.key} className="agent-card">
              <div className="agent-card-head">
                <AtlasAvatar
                  src={agent.appearance.avatarUrl}
                  preset={agent.appearance.avatarPreset}
                  name={agent.name}
                  color={agent.appearance.color}
                  size={66}
                />
                <div>
                  <span className="agent-index">0{idx + 1} · {agent.key}</span>
                  <h3>{agent.name}</h3>
                  <p className="agent-role">{agent.title}</p>
                </div>
              </div>
              <p className="agent-desc">{agent.description}</p>
              {agent.soul && (
                <div className="soul-panel">
                  <div><strong>Identidade:</strong> {agent.soul.identity}</div>
                  <div><strong>Tom:</strong> {agent.soul.tone}</div>
                  <div><strong>Princípios:</strong> {agent.soul.principles.join(" · ")}</div>
                  <div className="guardrail-line">
                    <Shield size={13} aria-hidden="true" />
                    <span><strong>Guardrails:</strong> {agent.soul.guardrails.join(" · ")}</span>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Skills & Connections */}
      <section className="two-col-section">
        <div className="panel-card">
          <h2>Skills Operacionais (SKILL.md)</h2>
          <div className="skill-list">
            {(entry.skills?.entries ?? []).map((s) => (
              <div key={s.name} className="skill-item">
                <code>{s.name}</code>
                <p>{s.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-card">
          <h2>Conexões &amp; Integrações</h2>
          <div className="conn-list">
            {entry.requirements.apps.map((app) => (
              <div key={app.slug} className="conn-item">
                <ConnectorIcon slug={app.slug} label={app.label} size="medium" />
                <div>
                  <strong>
                    {app.label}{" "}
                    <small className={app.optional ? "opt-tag" : "req-tag"}>
                      {app.optional ? "Recomendada" : "Obrigatória"}
                    </small>
                  </strong>
                  <p>{app.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Business Outcomes */}
      <section className="panel-card">
        <h2>Casos de Uso Reais &amp; Resultados</h2>
        <ul className="outcomes-list">
          {entry.outcomes.map((o) => (
            <li key={o}>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Expandable Full Markdown Playbook */}
      <details className="playbook-details">
        <summary>Visualizar Playbook Completo em Markdown (Chefe de Gabinete)</summary>
        <div className="playbook-toolbar">
          <code>packages/{entry.id}.md</code>
          <CopyMarkdown markdown={markdown} label="Copiar Markdown" variant="secondary" />
        </div>
        <pre>{markdown}</pre>
      </details>

      {/* Related Teams */}
      {related.length > 0 && (
        <section className="section-block">
          <div className="section-head">
            <h2>Outras Equipes do Catálogo</h2>
          </div>
          <div className="related-grid">
            {related.map((cand) => (
              <Link key={cand.id} href={`/teams/${cand.id}`} className="related-card">
                <div className="related-head">
                  <AtlasAvatar
                    src={cand.agents[0]?.appearance.avatarUrl}
                    preset={cand.agents[0]?.appearance.avatarPreset ?? "guide"}
                    name={cand.name}
                    color={cand.agents[0]?.appearance.color ?? "blue"}
                    size={48}
                  />
                  <div>
                    <strong>{cand.name}</strong>
                    <span>{cand.agents.map((a) => a.name).join(" · ")}</span>
                  </div>
                </div>
                <p>{cand.tagline}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
