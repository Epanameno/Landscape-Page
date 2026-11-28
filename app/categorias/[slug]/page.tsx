import Link from "next/link";
import { notFound } from "next/navigation";
import { RouteCard } from "@/components/route-card";
import { SetupNotice } from "@/components/setup-notice";
import { getCategories, getCategoryBySlug, getRoutesByCategory } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const categories = await getCategories();
  return (categories ?? []).map(({ slug }) => ({ slug }));
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const [category, routes] = await Promise.all([getCategoryBySlug(slug), getRoutesByCategory(slug)]);

  if (!category || !routes) {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      return <main className="category-page page-wrap"><Link className="back-link" href="/">← Volver a raíz</Link><SetupNotice /></main>;
    }
    notFound();
  }

  return (
    <main className="category-page page-wrap">
      <Link className="back-link" href="/">← Volver a explorar</Link>
      <div className="category-intro">
        <span className="category-icon category-icon-large" aria-hidden="true">{category.icon}</span>
        <p className="section-index">RUTAS PARA CADA RITMO</p>
        <h1>{category.name}<em>.</em></h1>
        <p>{category.description}</p>
      </div>
      <div className="routes-grid category-routes">
        {routes.map((route, index) => <RouteCard key={route.id} route={route} index={index} />)}
      </div>
      {routes.length === 0 && <p className="empty-state">Aún no hay rutas en esta categoría. Vuelve pronto.</p>}
    </main>
  );
}
