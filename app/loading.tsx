export default function Loading() {
  return (
    <main className="loading-page page-wrap" aria-live="polite" aria-busy="true">
      <span className="loading-mark" aria-hidden="true">✳</span>
      <p>Cargando el camino...</p>
    </main>
  );
}
