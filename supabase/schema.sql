create extension if not exists "pgcrypto";

create table if not exists public.categories (
  slug text primary key,
  name text not null,
  description text not null,
  icon text not null default '✳'
);

create table if not exists public.routes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  location text not null,
  category_slug text not null references public.categories(slug),
  category_name text not null,
  duration text not null,
  difficulty text not null,
  image_url text not null,
  highlights text[] not null default '{}',
  created_at timestamptz not null default now()
);

alter table public.categories enable row level security;
alter table public.routes enable row level security;

drop policy if exists "Public can read categories" on public.categories;
create policy "Public can read categories"
  on public.categories for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read routes" on public.routes;
create policy "Public can read routes"
  on public.routes for select
  to anon, authenticated
  using (true);

grant usage on schema public to anon, authenticated;
grant select on table public.categories, public.routes to anon, authenticated;

insert into public.categories (slug, name, description, icon) values
  ('volcanes', 'Volcanes', 'Sube alto. Mira el mundo desde otro lugar.', '△'),
  ('bosques', 'Bosques', 'Senderos verdes para bajar el ritmo.', '♧'),
  ('cascadas', 'Cascadas', 'Sigue el sonido del agua y déjate llevar.', '⌁'),
  ('playas', 'Costa salvaje', 'Donde el camino se encuentra con el mar.', '☼')
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  icon = excluded.icon;

insert into public.routes (slug, title, summary, location, category_slug, category_name, duration, difficulty, image_url, highlights) values
  ('volcan-santa-ana', 'Volcán de Santa Ana', 'Camina entre nubes hasta el cráter turquesa más impresionante del país.', 'Santa Ana', 'volcanes', 'Volcanes', '4–5 horas', 'Moderada', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85', array['Cráter con laguna de color turquesa', 'Vistas panorámicas de Cerro Verde', 'Bosque de altura y aire fresco']),
  ('cerro-verde', 'Cerro Verde', 'Un bosque nublado que invita a caminar despacio y mirar hacia arriba.', 'Santa Ana', 'bosques', 'Bosques', '2–3 horas', 'Fácil', 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85', array['Senderos bajo árboles centenarios', 'Miradores naturales al Izalco', 'Clima fresco todo el año']),
  ('cascadas-tamanique', 'Cascadas de Tamanique', 'Desciende por senderos tropicales hasta pozas escondidas entre las rocas.', 'La Libertad', 'cascadas', 'Cascadas', '3–4 horas', 'Moderada', 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=85', array['Pozas naturales para refrescarse', 'Vegetación tropical exuberante', 'Guías locales de la comunidad']),
  ('el-imposible', 'Parque El Imposible', 'Adéntrate en uno de los bosques tropicales más diversos de Centroamérica.', 'Ahuachapán', 'bosques', 'Bosques', '4–6 horas', 'Desafiante', 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85', array['Biodiversidad única de la región', 'Ríos y miradores escondidos', 'Senderos entre bosque maduro']),
  ('playa-el-tunco', 'Costa de El Tunco', 'Camina junto al Pacífico y encuentra la calma entre olas y atardeceres.', 'La Libertad', 'playas', 'Costa salvaje', '1–2 horas', 'Fácil', 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85', array['Atardeceres frente al océano', 'Pozas entre formaciones rocosas', 'Caminata costera junto al Pacífico'])
on conflict (slug) do update set
  title = excluded.title,
  summary = excluded.summary,
  location = excluded.location,
  category_slug = excluded.category_slug,
  category_name = excluded.category_name,
  duration = excluded.duration,
  difficulty = excluded.difficulty,
  image_url = excluded.image_url,
  highlights = excluded.highlights;
