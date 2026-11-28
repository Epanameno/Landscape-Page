import { getSupabase } from "@/lib/supabase";

export type Category = {
  slug: string;
  name: string;
  description: string;
  icon: string;
};

export type Route = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  location: string;
  category_slug: string;
  category_name: string;
  duration: string;
  difficulty: string;
  image_url: string;
  highlights: string[];
};

export async function getRoutes(): Promise<Route[] | null> {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("routes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(`No se pudieron cargar las rutas: ${error.message}`);
  return data as Route[];
}

export async function getRouteBySlug(slug: string): Promise<Route | null> {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("routes")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(`No se pudo cargar la ruta: ${error.message}`);
  return data as Route | null;
}

export async function getCategories(): Promise<Category[] | null> {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("name");

  if (error) throw new Error(`No se pudieron cargar las categorías: ${error.message}`);
  return data as Category[];
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(`No se pudo cargar la categoría: ${error.message}`);
  return data as Category | null;
}

export async function getRoutesByCategory(slug: string): Promise<Route[] | null> {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("routes")
    .select("*")
    .eq("category_slug", slug)
    .order("title");

  if (error) throw new Error(`No se pudieron cargar las rutas: ${error.message}`);
  return data as Route[];
}
