import { Immagine } from "./Immagine";

/**
 * Il manifesto "noi", testo del menu stampato, in una nuvoletta con l'omino sulle rocce.
 * Restituisce i due figli della griglia .coppia.
 */
export function Nuvola({ breve = false }: { breve?: boolean }) {
  return (
    <>
      <blockquote className="nuvola">
        <p>chi siamo? da dove veniamo? perché esistiamo? perché abbiamo sempre le occhiaie?</p>
        <p>non lo sappiamo.</p>
        <p>sappiamo che qui si mangia, si beve, si ride e si finisce per fare più tardi del previsto.</p>
        {!breve && <p>la cantera. perché sei sempre il benvenuto/a. anche quando forse sarebbe ora di andare a dormire.</p>}
      </blockquote>
      <figure>
        <Immagine className="disegno" src="/img/disegni/noi-rocce.png" alt="Un omino in piedi su un cumulo di rocce" style={{ width: "78%" }} />
        <Immagine className="scritta" src="/img/disegni/noi-scritta.png" alt={breve ? "Scritto a mano: noi (chi siamo?)" : ""} />
      </figure>
    </>
  );
}
