import { LinkPrenota, LinkTelefono } from "@/components/Collegamenti";
import { OggiAperti, Orari } from "@/components/Stato";
import { Testa } from "@/components/Testa";
import { metadati } from "@/lib/seo";

export const metadata = metadati(
  "Prenota un tavolo",
  "Prenota un tavolo da La Cantera a Cesena con il modulo di prenotazione del locale, oppure chiama lo 0547 186 5945.",
  "/prenota/",
);

export default function Prenota() {
  return (
    <>
      <Testa titolo="prenota" sotto="ti teniamo un posto alla tavolata." disegno="tavolata" />
      <section className="colonna">
        <div className="riquadro">
          <p style={{ margin: 0, fontWeight: 700 }}>scegli giorno, ora e quanti siete: ci vogliono tre passaggi.</p>
          <LinkPrenota className="btn grande" />
        </div>
      </section>
      <section className="colonna spazio" aria-labelledby="t-alt">
        <h2 className="tit" id="t-alt">preferisci parlare con qualcuno?</h2>
        <dl className="dati">
          <div><dt>chiamaci</dt><dd><LinkTelefono /></dd></div>
          <div className="se-stato"><dt>oggi</dt><dd><OggiAperti /></dd></div>
          <div><dt>orari</dt><Orari /></div>
          <div>
            <dt>gruppi e feste</dt>
            <dd><span className="manca" style={{ display: "block" }}>contatto e condizioni per gruppi ed eventi privati: da confermare con il locale</span></dd>
          </div>
        </dl>
      </section>
    </>
  );
}
