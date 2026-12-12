/**
 * Piè di pagina del menu stampato, usato come separatore tra le "pagine" del sito.
 * timbro: nel piè di pagina il numero cambia per ultimo, come un timbro (fase 08).
 */
export function Folio({ n, timbro = false }: { n: number | string; timbro?: boolean }) {
  return (
    <div className="folio" aria-hidden="true">
      <span>LA CANTERA</span>
      <b key={n} className={timbro ? "timbro" : undefined}>{n}</b>
      <span>CESENA</span>
    </div>
  );
}
