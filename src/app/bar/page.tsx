import Link from "next/link";
import { Folio } from "@/components/Folio";
import { Immagine } from "@/components/Immagine";
import { Testa } from "@/components/Testa";
import { metadati } from "@/lib/seo";
import { cocktail } from "@/contenuti";

export const metadata = metadati(
  "Il bar",
  "Aperitivo, cocktail, vini e birre da La Cantera a Cesena: al bancone o in piazza, tra il teatro Bonci e il teatro Verdi, fino a tardi.",
  "/bar/",
);

export default function Bar() {
  return (
    <>
      <Testa titolo="il bar" sotto="aperitivo, cocktail, vini e birre. al bancone o in piazza, tra i due teatri, fino a tardi." disegno="omino" />
      <section className="colonna">
        <Immagine className="foto-larga" src="/img/foto/bancone.webp" alt="Il barista guarnisce una fila di cocktail sul bancone" sizes="(max-width: 760px) 100vw, 46rem" />
        <p className="manca" style={{ marginTop: "var(--s6)" }}>
          la carta del bar non è ancora disponibile: cocktail, vini, birre e prezzi sono da confermare con il locale.
        </p>
      </section>
      <Folio n={3} />
      <section className="colonna" aria-labelledby="t-ap">
        <h2 className="tit" id="t-ap">l&apos;aperitivo</h2>
        <ul className="elenco">
          <li><div>dove<small>al bancone o fuori, nel dehors sulla piazza</small></div></li>
          <li><div>quando<small>dal pomeriggio; orari da confermare</small></div></li>
          <li><div>con cosa<small>stuzzichini serviti con il drink (dalle recensioni: da confermare con il locale)</small></div></li>
        </ul>
      </section>
      <section className="colonna spazio" aria-labelledby="t-co">
        <h2 className="tit" id="t-co">i cocktail</h2>
        {cocktail.length ? (
          <ul className="piatti">
            {cocktail.map((c) => (
              <li key={c.nome}>
                <p>{c.nome}</p>
                {c.ingredienti && <p className="ingredienti">{c.ingredienti}</p>}
                {c.prezzo && <p className="prezzo"><span className="vh">euro </span>{c.prezzo}</p>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="manca">la carta dei cocktail è da confermare con il locale: nomi, ingredienti e prezzi.</p>
        )}
      </section>
      <section className="colonna spazio" aria-labelledby="t-vi">
        <h2 className="tit" id="t-vi">vini e birre</h2>
        <p className="manca">vini al calice, bottiglie e birre: da confermare con il locale.</p>
        <p style={{ textAlign: "center", marginTop: "var(--s6)" }}>
          <Link className="btn" href="/prenota/">prenota per l&apos;aperitivo</Link>
        </p>
      </section>
    </>
  );
}
