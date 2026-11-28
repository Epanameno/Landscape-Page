# Landscape-Page

Guía de naturaleza de El Salvador.

Landing page responsive para explorar rutas de senderismo, volcanes, bosques, cascadas y costa salvadoreña. Construida con Next.js 16 App Router, React Server Components y Supabase.

## Funcionalidades

- Inicio con contenido editorial, categorías y rutas destacadas.
- Rutas dinámicas `/lugares/[slug]` y `/categorias/[slug]`.
- Consultas de lectura a Supabase desde Server Components.
- Indicador de carga, página de error con reintento y página 404.
- RLS activado en las tablas; lectura pública habilitada y sin políticas de escritura pública.
- Diseño adaptable a móvil, tablet y escritorio.

## Requisitos

- Node.js 20.9 o superior (requisito de Next.js 16).
- npm.
- Proyecto de Supabase.

## Configuración local

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. En Supabase, abre **SQL Editor**, copia el contenido de `supabase/schema.sql` y ejecútalo. Esto crea las tablas `categories` y `routes`, configura RLS y agrega cuatro categorías y cinco rutas de ejemplo.

3. Copia `.env.example` como `.env.local` y reemplaza los valores por los de **Project Settings → API** de tu proyecto:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anon
   # Alternativamente, usa el nombre de variable para la nueva clave publishable:
   # NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=tu_clave_publishable
   ```

   Puedes utilizar la clave `anon` heredada o la nueva clave `publishable`. Nunca uses ni publiques la `service_role` o una clave secreta en el navegador.

4. Inicia la aplicación:

   ```bash
   npm run dev
   ```

   Abre [http://localhost:3000](http://localhost:3000).

## Variables de entorno

| Variable | Descripción |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` o `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Clave pública anon heredada o publishable del proyecto |

Si estas variables no están definidas, la página muestra una indicación clara para conectar Supabase; no incluye datos de muestra falsos en las consultas.

## Despliegue

1. Publica el repositorio en GitHub.
2. Importa el repositorio desde [Vercel](https://vercel.com/new) y conserva los comandos predeterminados de Next.js.
3. Agrega `NEXT_PUBLIC_SUPABASE_URL` y una de las variables de clave pública (`NEXT_PUBLIC_SUPABASE_ANON_KEY` o `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`) en **Project Settings → Environment Variables** de Vercel.
4. Despliega y prueba el inicio, una ruta (por ejemplo `/lugares/volcan-santa-ana`) y una categoría (por ejemplo `/categorias/volcanes`).

El proyecto está listo para desplegar, pero la URL de producción y el repositorio público deben generarse desde las cuentas del estudiante.
