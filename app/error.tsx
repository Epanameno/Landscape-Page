"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="error-page page-wrap">
      <p className="section-index">ALGO SE CRUZÓ EN EL CAMINO</p>
      <h1>No pudimos cargar<br /><em>este paisaje.</em></h1>
      <p>Revisa tu conexión e inténtalo de nuevo. Si el problema continúa, verifica la configuración de Supabase.</p>
      <button className="button button-dark" onClick={() => reset()}>Intentar de nuevo <span aria-hidden="true">↻</span></button>
    </main>
  );
}
