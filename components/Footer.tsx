import GitHubMark from "@/components/GitHubMark";

const REPO_URL = "https://github.com/AtlasHub-Si/AtlasBot-Teams";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src="/brand/atlashub-icon.png" alt="AtlasHub.SI" width={24} height={24} className="footer-icon" />
          <span>© AtlasHub.SI · Propriedade &amp; Arquitetura de Agentes</span>
        </div>
        <div className="footer-meta">
          <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noreferrer" className="footer-link">
            Licença MIT (Código Aberto)
          </a>
          <span>·</span>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="footer-link footer-gh">
            <GitHubMark size={14} />
            <span>GitHub · Dar Estrela ★</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
