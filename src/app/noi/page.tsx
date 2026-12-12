import { Folio } from "@/components/Folio";
import { Immagine } from "@/components/Immagine";
import { Nuvola } from "@/components/Nuvola";
import { SchemaTeatri } from "@/components/SchemaTeatri";
import { Testa } from "@/components/Testa";
import { metadati } from "@/lib/seo";

export const metadata = metadati(
  "Chi siamo",
  "La Cantera, bistrot e cocktail bar tra due teatri a Cesena: il manifesto del menu, il pane e le paste fatte in casa, il dehors sulla piazza.",
  "/noi/",
);

const CASA = [
  { src: "/img/foto/pasta-taglio.webp", alt: "Mani che tagliano la sfoglia", testo: "la sfoglia, tagliata a mano" },
  { src: "/img/foto/pagnotta.webp", alt: "Pagnotta di semola appena sfornata", testo: "il pane di semola, con lievito madre" },
  { src: "/img/foto/grissini.webp", alt: "Grissini al sesamo nero", testo: "i grissinini al sesamo nero" },
];

export default function Noi() {
  return (
    <>
      <Testa titolo="noi" sotto="(chi siamo?) (da dove veniamo?) (perché esistiamo?) in breve." />
      <section className="colonna coppia" aria-label="il manifesto">
        <Nuvola />
      </section>
      <Folio n={5} />
      <section className="colonna" aria-labelledby="t-luogo">
        <h2 className="tit" id="t-luogo">tra i due teatri</h2>
        <SchemaTeatri />
        <p>
          siamo in piazza mario guidazzi, tra il teatro bonci e il teatro verdi. dal settembre 2023 il locale è più grande e il
          dehors occupa la piazza (fonte: stampa locale; dettagli da confermare con il locale).
        </p>
      </section>
      <section className="colonna spazio" aria-labelledby="t-casa">
        <h2 className="tit" id="t-casa">fatto in casa</h2>
        <div className="incollate" role="group" aria-label="foto del fatto in casa" tabIndex={0}>
          {CASA.map((f) => (
            <figure key={f.src}>
              <Immagine src={f.src} alt={f.alt} sizes="(max-width: 760px) 72vw, 15rem" />
              <figcaption>{f.testo}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="colonna spazio" aria-labelledby="t-nome">
        <h2 className="tit" id="t-nome">perché cantera</h2>
        <p>
          in spagnolo la cantera è il vivaio di una squadra: chi cresce in casa. come le nostre paste e il nostro pane. e i dolci
          scendono in campo in formazione: mès que un bar.
        </p>
        <p className="nota">testo da confermare con il locale</p>
      </section>
    </>
  );
}
