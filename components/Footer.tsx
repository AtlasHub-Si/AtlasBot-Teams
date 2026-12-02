export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src="/brand/atlashub-icon.png" alt="AtlasHub.SI" width={24} height={24} className="footer-icon" />
          <span>© AtlasHub.SI · Propriedade &amp; Arquitetura de Agentes</span>
        </div>
        <div className="footer-meta">
          <span>AtlasDesk-Suite · AtlasBot · AtlasHQ</span>
          <span>·</span>
          <span>Open Catalog (MIT)</span>
        </div>
      </div>
    </footer>
  );
}
