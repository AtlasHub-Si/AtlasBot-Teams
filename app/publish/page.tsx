import Link from "next/link";
import { ArrowLeft, GitPullRequest, ShieldCheck, Star, Terminal } from "lucide-react";
import GitHubMark from "@/components/GitHubMark";

const REPO_URL = "https://github.com/AtlasHub-Si/AtlasBot-Teams";

export default function PublishPage() {
  return (
    <main className="detail-shell">
      <nav className="breadcrumbs">
        <Link href="/" className="back-link">
          <ArrowLeft size={15} /> Voltar ao catálogo
        </Link>
        <span>/</span>
        <span>Contribuir</span>
      </nav>

      <section className="detail-hero-card">
        <h1>Publique uma nova Equipe no AtlasBot-Teams</h1>
        <p className="detail-summary">
          O <strong>AtlasBot-Teams</strong> é um catálogo público open-source sob{" "}
          <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noreferrer" className="text-link">
            Licença MIT
          </a>
          , mantido pela <strong>AtlasHub.SI</strong>. Qualquer membro da comunidade pode propor uma nova equipe com
          agentes nomeados por Cidades do Mundo, skills em Markdown e guardrails claros de aprovação humana.
        </p>

        <div className="detail-actions" style={{ marginTop: 14 }}>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="btn btn-primary">
            <GitHubMark size={16} />
            <span>Dar Estrela &amp; Fazer Fork no GitHub</span>
            <Star size={14} />
          </a>
          <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noreferrer" className="btn btn-secondary">
            Ver Licença MIT
          </a>
        </div>

        <div className="two-col-section" style={{ marginTop: 24 }}>
          <div className="panel-card">
            <h2><Terminal size={17} /> 1. Estrutura da pasta</h2>
            <pre className="mini-code">{`teams/minha-equipe/
├── team.md                  # Frontmatter atlasbot: 2
└── skills/
    └── minha-skill/
        └── SKILL.md         # Playbook passo a passo`}</pre>
          </div>

          <div className="panel-card">
            <h2><ShieldCheck size={17} /> 2. Regras de Curadoria</h2>
            <ul className="outcomes-list">
              <li><span>Zero credenciais, tokens ou chaves em texto plano.</span></li>
              <li><span>Toda rotina inicia pausada (<code>enabledAfterInstall: false</code>).</span></li>
              <li><span>Nomes de agentes em Cidades do Mundo + avatares oficiais AtlasBot.</span></li>
              <li><span>Valide localmente com <code>npm run catalog &amp;&amp; npm run validate</code>.</span></li>
            </ul>
          </div>
        </div>

        <div className="trigger-callout" style={{ marginTop: 20 }}>
          <GitPullRequest size={16} />
          <span>
            Envie um Pull Request em{" "}
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="text-link">
              github.com/AtlasHub-Si/AtlasBot-Teams
            </a>
            . Equipes aprovadas entram automaticamente no portal <strong>teams.atlashub.si</strong> e podem receber
            geração do Infográfico 4K, Reel 45s e Blueprint PDF.
          </span>
        </div>
      </section>
    </main>
  );
}
