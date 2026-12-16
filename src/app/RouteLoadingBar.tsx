/** Cienki pasek u góry okna, widoczny podczas doczytywania kodu strony. */
export function RouteLoadingBar() {
  return (
    <div
      role="progressbar"
      aria-label="Ładowanie strony"
      className="fixed inset-x-0 top-0 z-50 h-1 overflow-hidden bg-leaf-100"
    >
      <div className="h-full w-1/3 bg-leaf-600 motion-safe:animate-loading-bar" />
    </div>
  )
}
