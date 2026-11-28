import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Raíz, inicio">
          <span className="brand-mark" aria-hidden="true">R</span>
          <span>raíz<span className="brand-period">.</span></span>
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          <Link href="/#rutas">Rutas</Link>
          <Link href="/#explora">Explora</Link>
          <Link className="nav-cta" href="/#sobre">Nuestra historia <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </header>
  );
}
