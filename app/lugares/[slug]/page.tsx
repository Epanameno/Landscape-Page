import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SetupNotice } from "@/components/setup-notice";
import { getRouteBySlug } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const route = await getRouteBySlug(slug);
  return { title: route ? `${route.title} — raíz.` : "Ruta — raíz." };
}

export default async function RoutePage({ params }: Props) {
  const { slug } = await params;
  const route = await getRouteBySlug(slug);

  if (!route) {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      return <main className="detail-page page-wrap"><Link className="back-link" href="/">← Volver a raíz</Link><SetupNotice /></main>;
    }
    notFound();
  }

  return (
    <main className="detail-page">
      <div className="detail-cover" style={{ backgroundImage: `linear-gradient(180deg, rgba(17,34,25,.08), rgba(17,34,25,.62)), url("${route.image_url}")` }}>
        <div className="detail-cover-inner page-wrap">
          <Link className="back-link back-link-light" href="/">← Volver a explorar</Link>
          <p className="hero-kicker"><span className="live-dot" /> {route.category_name} · {route.location}</p>
          <h1>{route.title}</h1>
          <p>{route.summary}</p>
        </div>
      </div>
      <div className="detail-body page-wrap">
        <div className="detail-main">
          <p className="section-index">EL CAMINO</p>
          <h2>Sal a buscar <em>tu momento.</em></h2>
          <p className="detail-description">{route.summary}</p>
          <h3>Lo que encontrarás</h3>
          <ul className="highlight-list">{route.highlights.map((highlight) => <li key={highlight}><span aria-hidden="true">✳</span>{highlight}</li>)}</ul>
        </div>
        <aside className="detail-facts">
          <p className="section-index">ANTES DE SALIR</p>
          <div className="fact-row"><span>Ubicación</span><strong>{route.location}</strong></div>
          <div className="fact-row"><span>Duración</span><strong>{route.duration}</strong></div>
          <div className="fact-row"><span>Dificultad</span><strong>{route.difficulty}</strong></div>
          <Link className="button button-dark" href="/">Descubrir otra ruta <span aria-hidden="true">↗</span></Link>
        </aside>
      </div>
    </main>
  );
}
