import { LinkTelefono } from "./Collegamenti";
import { locale } from "@/contenuti";

export function Titolare() {
  return (
    <section className="blocco">
      <h2 className="tit">chi tratta i tuoi dati</h2>
      <p>
        Il titolare del trattamento è Voluptas S.r.l., partita IVA {locale.partitaIva},
        con sede in via Luigi Sostegni 13/A, 47521 Cesena (FC). Per informazioni o per esercitare
        i tuoi diritti puoi scrivere alla sede, rivolgerti a La Cantera in piazza Mario Guidazzi 5
        a Cesena o chiamare il <LinkTelefono />.
      </p>
    </section>
  );
}
