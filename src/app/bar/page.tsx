import { CartaVini } from "@/components/CartaVini";
import { Folio } from "@/components/Folio";
import { Immagine } from "@/components/Immagine";
import { Testa } from "@/components/Testa";
import { metadati } from "@/lib/seo";

export const metadata = metadati(
  "Il bar",
  "Aperitivo, cocktail, vini e birre da La Cantera a Cesena: al bancone o in piazza, tra il teatro Bonci e il teatro Verdi, fino a tardi.",
  "/bar/",
);

export default function Bar() {
  return (
    <>
      <Testa titolo="il bar" disegno="omino" />
      <section className="colonna">
        <Immagine className="foto-larga" src="/img/foto/bancone.webp" alt="Il barista guarnisce una fila di cocktail sul bancone" sizes="(max-width: 760px) 100vw, 46rem" />
      </section>
      <Folio n={3} />
      <section className="colonna" aria-labelledby="t-ap">
        <h2 className="tit" id="t-ap">aperitivo</h2>
      </section>
      <section className="colonna spazio" aria-labelledby="t-co">
        <h2 className="tit" id="t-co">cocktail</h2>
      </section>
      <section className="colonna spazio" aria-labelledby="t-vi">
        <h2 className="tit" id="t-vi">vini</h2>
        <CartaVini />
      </section>
    </>
  );
}
