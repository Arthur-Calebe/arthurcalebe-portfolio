export function ProjectMockup({ type }) {
  if (type === 'ecommerce') {
    return (
      <div className="mockup mockup--ecommerce" aria-hidden="true">
        <div className="mockup__chrome">
          <span className="mockup__dot" />
          <span className="mockup__dot" />
          <span className="mockup__dot" />
          <span className="mockup__url">essenciadofruto.store</span>
        </div>
        <div className="mockup__body mockup__body--grid">
          <div className="mockup__product-card">
            <div className="mockup__swatch mockup__swatch--mint" />
            <div className="mockup__line mockup__line--lg" />
            <div className="mockup__line mockup__line--sm" />
          </div>
          <div className="mockup__product-card">
            <div className="mockup__swatch mockup__swatch--amber" />
            <div className="mockup__line mockup__line--lg" />
            <div className="mockup__line mockup__line--sm" />
          </div>
          <div className="mockup__whatsapp-bar">
            <span className="mockup__pill-badge">Cart · 2 items</span>
            <span className="mockup__cta-chip">WhatsApp →</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'locadora') {
    return (
      <div className="mockup mockup--java" aria-hidden="true">
        <div className="mockup__chrome">
          <span className="mockup__dot" />
          <span className="mockup__dot" />
          <span className="mockup__dot" />
          <span className="mockup__url">LocadoraService.java</span>
        </div>
        <div className="mockup__code-preview">
          <div className="mockup__code-line">
            <span className="tok-kw">class</span> <span className="tok-type">Locacao</span> {'{'}
          </div>
          <div className="mockup__code-line indent">
            <span className="tok-type">Veiculo</span> frota;
          </div>
          <div className="mockup__code-line indent">
            <span className="tok-type">Status</span> state = <span className="tok-str">DISPONIVEL</span>;
          </div>
          <div className="mockup__code-line indent">
            <span className="tok-kw">return</span> calcularDiaria(dias);
          </div>
          <div className="mockup__code-line">{'}'}</div>
        </div>
      </div>
    );
  }

  if (type === 'gaap') {
    return (
      <div className="mockup mockup--gaap" aria-hidden="true">
        <div className="mockup__chrome">
          <span className="mockup__dot" />
          <span className="mockup__dot" />
          <span className="mockup__dot" />
          <span className="mockup__url">gaap.api · swagger/v1</span>
        </div>
        <div className="mockup__gaap-layout">
          <div className="mockup__gaap-stats">
            <span className="mockup__badge-mini">GAAP · RBAC</span>
            <span className="mockup__gaap-chip">DRF · Token Auth</span>
          </div>
          <div className="mockup__gaap-endpoint">
            <span className="mockup__method mockup__method--get">GET</span>
            <span className="mockup__path">/api/atletas/treinos</span>
            <span className="mockup__status">200</span>
          </div>
          <div className="mockup__gaap-endpoint">
            <span className="mockup__method mockup__method--post">POST</span>
            <span className="mockup__path">/api/agendamentos</span>
            <span className="mockup__status">201</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mockup mockup--acb" aria-hidden="true">
      <div className="mockup__chrome">
        <span className="mockup__dot" />
        <span className="mockup__dot" />
        <span className="mockup__dot" />
        <span className="mockup__url">acb-portal.react</span>
      </div>
      <div className="mockup__acb-layout">
        <div className="mockup__acb-nav">
          <span className="mockup__badge-mini">ACB</span>
          <span className="mockup__line mockup__line--xs" />
        </div>
        <div className="mockup__acb-hero">
          <div className="mockup__line mockup__line--lg" />
          <div className="mockup__line mockup__line--md" />
        </div>
        <div className="mockup__acb-cols">
          <div className="mockup__mini-box" />
          <div className="mockup__mini-box" />
          <div className="mockup__mini-box" />
        </div>
      </div>
    </div>
  );
}
