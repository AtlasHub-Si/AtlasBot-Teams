import Link from "next/link";
import { Star } from "lucide-react";
import GitHubMark from "@/components/GitHubMark";
import ThemeToggle from "@/components/ThemeToggle";

const REPO_URL = "https://github.com/AtlasHub-Si/AtlasBot-Teams";

export default function Header() {
  return (
    <header className="site-header">
      <nav className="header-inner" aria-label="Navegação principal">
        <Link href="/" className="brand-lockup" aria-label="AtlasBot-Teams Home">
          <img src="/brand/logo-mark.png" alt="AtlasBot" width={28} height={28} className="brand-mark" />
          <span className="brand-title">AtlasBot<strong>-Teams</strong></span>
          <span className="brand-pill">AtlasDesk · AtlasHQ</span>
        </Link>
        <div className="header-links">
          <Link href="/">Equipes</Link>
          <Link href="/publish">Contribuir</Link>
          <a href="https://atlashub.si" target="_blank" rel="noreferrer">AtlasHub.SI ↗</a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="gh-star-btn"
            title="Dê uma estrela e contribua no GitHub"
          >
            <GitHubMark size={15} />
            <span>Star no GitHub</span>
            <Star size={13} className="gh-star-icon" aria-hidden="true" />
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
