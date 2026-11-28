import Link from "next/link";

export default function NotFound() {
  return (
    <main className="error-page page-wrap">
      <p className="section-index">CAMINO NO ENCONTRADO · 404</p>
      <h1>Este sendero<br /><em>aún no existe.</em></h1>
      <p>Pero hay muchos otros esperándote.</p>
      <Link className="button button-dark" href="/">Volver al inicio <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
