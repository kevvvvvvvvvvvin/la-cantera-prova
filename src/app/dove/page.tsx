import { LinkMappa, LinkTelefono } from "@/components/Collegamenti";
import { Immagine } from "@/components/Immagine";
import { Orari } from "@/components/Stato";
import { Testa } from "@/components/Testa";
import { metadati } from "@/lib/seo";

export const metadata = metadati(
  "Dove siamo",
  "La Cantera è in piazza Mario Guidazzi 5 a Cesena, tra il teatro Bonci e il teatro Verdi. Orari, telefono e indicazioni.",
  "/dove/",
);

export default function Dove() {
  return (
    <>
      <Testa titolo="dove e quando" sotto="piazza mario guidazzi 5, cesena." />
      <section className="colonna">
        <div className="scheda">
          <dl className="dati">
            <div><dt>indirizzo</dt><dd>piazza mario guidazzi 5<br />47521 cesena (fc)</dd><dd><LinkMappa>indicazioni su google maps</LinkMappa></dd></div>
            <div><dt>orari</dt><Orari /></div>
            <div><dt>telefono</dt><dd><LinkTelefono /></dd></div>
            <div><dt>email</dt><dd>da confermare</dd></div>
            <div><dt>servizi</dt><dd>dehors sulla piazza; opzioni vegetariane, vegane e senza glutine e cani ammessi: da confermare con il locale</dd></div>
          </dl>
          <Immagine src="/img/foto/facciata.webp" alt="La balaustra della facciata di un teatro sulla piazza" sizes="(max-width: 760px) 100vw, 22rem" />
        </div>
        <p className="nota spazio">la mappa si apre in google maps solo se tocchi il link: il sito non carica servizi esterni.</p>
      </section>
    </>
  );
}
