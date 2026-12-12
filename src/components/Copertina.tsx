import Link from "next/link";
import { VERSIONE } from "@/lib/sito";
import { Immagine } from "./Immagine";
import { OggiAperti } from "./Stato";

const TITOLO = "La Cantera, bistrot e cocktail bar a Cesena, tra il teatro Bonci e il teatro Verdi";

function Azioni() {
  return (
    <div className="azioni">
      <Link className="btn" href="/prenota/">
        prenota un tavolo
      </Link>
      <Link className="btn vuoto" href="/menu/">
        guarda il menu
      </Link>
    </div>
  );
}

/**
 * Copertina della home, nelle due versioni approvate della direzione A.
 * corsivo: logo completo grande, poi "da bere e da mangiare".
 * emblema: "la cantera" · emblema · "da bere e da mangiare", come la copertina del menu.
 * La firma è fissa (richiesta del committente): il servizio dell'ora resta nel menu.
 */
export function Copertina() {
  if (VERSIONE === "emblema") {
    return (
      <section className="copertina-em" aria-labelledby="t-home">
        <h1 className="vh" id="t-home">{TITOLO}</h1>
        <span className="firma" aria-hidden="true">la cantera</span>
        <Immagine
          className="em disegno"
          src="/img/disegni/emblema.png"
          alt="L'emblema di La Cantera: un vaso di fiori dentro una sagoma nera, con una stella in basso"
          prioritaria
        />
        <span className="firma dx" aria-hidden="true">da bere e da mangiare</span>
        <p className="oggi"><OggiAperti className="oggi-frase" /></p>
        <Azioni />
      </section>
    );
  }
  return (
    <section className="copertina" aria-labelledby="t-home">
      <h1 className="vh" id="t-home">{TITOLO}</h1>
      <span className="logo-scritto">
        <Immagine className="logo-g" src="/img/logo-completo.svg" alt="" prioritaria />
      </span>
      <span className="firma" aria-hidden="true">da bere e da mangiare</span>
      <p className="oggi"><OggiAperti className="oggi-frase" /></p>
      <Azioni />
    </section>
  );
}
