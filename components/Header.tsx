import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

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
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
