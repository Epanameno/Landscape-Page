import Link from "next/link";
import { RouteCard } from "@/components/route-card";
import { SetupNotice } from "@/components/setup-notice";
import { getCategories, getRoutes } from "@/lib/data";

export default async function HomePage() {
  const [routes, categories] = await Promise.all([getRoutes(), getCategories()]);

  return (
    <main>
      <section className="hero">
        <div className="hero-photo" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-content page-wrap">
          <p className="hero-kicker"><span className="live-dot" /> GUÍA DE NATURALEZA · EL SALVADOR</p>
          <h1>Hay lugares<br />que te <em>devuelven</em><br />a ti.</h1>
          <p className="hero-copy">Respira profundo. El camino empieza aquí.</p>
          <Link className="button button-light" href="#rutas">Encuentra tu camino <span aria-hidden="true">↓</span></Link>
        </div>
        <div className="hero-caption"><span>Volcán de Santa Ana</span><span>14°03&apos; N · 89°37&apos; O</span></div>
        <div className="hero-side-note">SAL AFUERA, VUELVE A TI</div>
      </section>

      <section className="intro-section page-wrap" id="sobre">
        <div className="section-index">01 <span>—</span> EL ESPÍRITU</div>
        <div className="intro-copy">
          <h2>Un país pequeño.<br /><em>Un mundo</em> por descubrir.</h2>
          <p>Creemos que la mejor forma de conocer El Salvador es a pie. Reunimos senderos, volcanes y rincones escondidos para que solo tengas que elegir por dónde empezar.</p>
        </div>
        <div className="intro-stamp" aria-label="Explora con respeto">
          <span>✳</span><small>EXPLORA<br />CON RESPETO</small>
        </div>
      </section>

      <section className="explore-section" id="explora">
        <div className="page-wrap">
          <div className="section-heading">
            <div>
              <p className="section-index">02 <span>—</span> ENCUENTRA TU RITMO</p>
              <h2>¿Qué te llama <em>hoy?</em></h2>
            </div>
            <p className="heading-aside">Cada camino tiene<br />su propia manera de contar.</p>
          </div>
          {categories === null ? <SetupNotice /> : (
            <div className="category-grid">
              {categories.map((category, index) => (
                <Link className={`category-card category-${index % 4}`} href={`/categorias/${category.slug}`} key={category.slug}>
                  <span className="category-number">0{index + 1}</span>
                  <span className="category-icon" aria-hidden="true">{category.icon}</span>
                  <span className="category-title">{category.name}</span>
                  <span className="category-desc">{category.description}</span>
                  <span className="category-link" aria-hidden="true">↗</span>
                </Link>
              ))}
              {categories.length === 0 && <p className="empty-state">Pronto habrá nuevas formas de explorar.</p>}
            </div>
          )}
        </div>
      </section>

      <section className="routes-section page-wrap" id="rutas">
        <div className="section-heading">
          <div>
            <p className="section-index">03 <span>—</span> CAMINOS SELECCIONADOS</p>
            <h2>El mapa <em>te espera.</em></h2>
          </div>
          <p className="heading-aside">Rutas que se quedan<br />contigo mucho después.</p>
        </div>
        {routes === null ? <SetupNotice /> : (
          <>
            <div className="routes-grid">
              {routes.slice(0, 3).map((route, index) => <RouteCard key={route.id} route={route} index={index} />)}
            </div>
            {routes.length === 0 && <p className="empty-state">Todavía no hay rutas publicadas. Vuelve pronto.</p>}
            {routes.length > 3 && <div className="center-link"><Link className="text-link" href="/#rutas">Más rutas por descubrir <span aria-hidden="true">↗</span></Link></div>}
          </>
        )}
      </section>

      <section className="quote-section">
        <div className="quote-mark" aria-hidden="true">“</div>
        <blockquote>La naturaleza no tiene prisa,<br />y sin embargo <em>todo se logra.</em></blockquote>
        <p>— Lao Tzu</p>
        <div className="quote-ornament" aria-hidden="true">✳</div>
      </section>
    </main>
  );
}
