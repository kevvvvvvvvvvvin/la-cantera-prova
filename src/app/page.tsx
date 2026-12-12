import Link from "next/link";
import { Copertina } from "@/components/Copertina";
import { Folio } from "@/components/Folio";
import { Immagine } from "@/components/Immagine";
import { VideoLoop } from "@/components/VideoLoop";
import { LinkMappa, LinkTelefono } from "@/components/Collegamenti";
import { Orari } from "@/components/Stato";
import { Nuvola } from "@/components/Nuvola";
import { metadati } from "@/lib/seo";
import { fotoHome, laSera as LA_SERA } from "@/contenuti";

export const metadata = {
  ...metadati(
    "La Cantera · bistrot e cocktail bar a Cesena",
    "Bistrot e cocktail bar in piazza Mario Guidazzi a Cesena, tra il teatro Bonci e il teatro Verdi: paste tirate a mano, pane con lievito madre, cocktail e cucina fino a tardi.",
    "/",
  ),
  title: { absolute: "La Cantera · bistrot e cocktail bar a Cesena" },
};


export default function Home() {
  return (
    <>
      <Copertina />

      <Folio n={1} />
      <section className="larga" aria-labelledby="t-mom">
        <h2 className="tit" id="t-mom">dal pranzo a dopo teatro</h2>
        <ol className="momenti solo-nomi">
          <li><strong>pranzo</strong></li>
          <li><strong>aperitivo</strong></li>
          <li><strong>cena</strong></li>
          <li><strong>dopo teatro</strong></li>
        </ol>
      </section>

      <section className="larga spazio" aria-labelledby="t-fig">
        <h2 className="tit" id="t-fig">in tavola</h2>
        <ul className="figurine" tabIndex={0} aria-label="piatti in evidenza, scorri in orizzontale">
          {fotoHome.map((f) => (
            <li className="figurina" key={f.video ?? f.src}>
              {f.video ? (
                <VideoLoop nome={f.video} etichetta={f.alt} />
              ) : (
                <Immagine src={f.src} alt={f.alt} larghezza={f.larghezza} altezza={f.altezza} sizes="18rem" />
              )}
            </li>
          ))}
        </ul>
        <p style={{ textAlign: "center" }}>
          <Link className="btn vuoto" href="/menu/">tutto il menu</Link>
        </p>
      </section>

      <Folio n={2} />
      <section className="colonna" aria-labelledby="t-sera">
        <h2 className="tit" id="t-sera">la sera</h2>
        <div className="scheda">
          <VideoLoop nome="serata" etichetta="Una serata al locale: persone in movimento sotto le luci" className="video-sera" />
          <div>
            <ul className="elenco">
              {LA_SERA.map((v) => <li key={v}><div>{v}</div></li>)}
            </ul>
            <p><Link className="btn vuoto" href="/serate/">tutte le serate</Link></p>
          </div>
        </div>
      </section>

      <Folio n={3} />
      <section className="colonna coppia" aria-labelledby="t-noi">
        <h2 className="vh" id="t-noi">noi</h2>
        <Nuvola breve />
      </section>
      <p style={{ textAlign: "center" }}>
        <Link className="btn vuoto" href="/noi/">chi siamo</Link>
      </p>

      <Folio n={4} />
      <section className="colonna" aria-labelledby="t-dove">
        <h2 className="tit" id="t-dove">dove e quando</h2>
        <dl className="dati">
          <div><dt>dove</dt><dd>piazza mario guidazzi 5, cesena · <LinkMappa /></dd></div>
          <div><dt>quando</dt><Orari /></div>
          <div><dt>chiamaci</dt><dd><LinkTelefono /></dd></div>
        </dl>
      </section>
    </>
  );
}
