import { Immagine } from "./Immagine";

/** Testa delle pagine interne: disegno facoltativo, titolo tra losanghe, sottotitolo. */
export function Testa({ titolo, sotto, disegno }: { titolo: string; sotto?: string; disegno?: string }) {
  return (
    <header className="testa colonna">
      {disegno && <Immagine className="em disegno" src={`/img/disegni/${disegno}.png`} alt="" />}
      <h1 className="tit pagina">{titolo}</h1>
      {sotto && <p>{sotto}</p>}
    </header>
  );
}
