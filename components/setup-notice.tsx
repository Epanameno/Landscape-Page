export function SetupNotice() {
  return (
    <div className="setup-notice" role="status">
      <span className="setup-icon" aria-hidden="true">↗</span>
      <div>
        <strong>Tu próxima aventura está a un paso.</strong>
        <p>Conecta Supabase para cargar las rutas. Sigue los pasos de configuración en el README.</p>
      </div>
    </div>
  );
}
