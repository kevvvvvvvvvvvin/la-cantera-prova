import Link from "next/link";
import { locale } from "@/contenuti";
import { Esterno } from "@/components/Collegamenti";
import { Folio } from "@/components/Folio";
import { Immagine } from "@/components/Immagine";
import { Testa } from "@/components/Testa";
import { metadati } from "@/lib/seo";
import { eventi, laSera as LA_SERA } from "@/contenuti";
import { Eventi } from "@/components/Eventi";
import { oggiACesena } from "@/lib/date";
import { datiEvento } from "@/lib/seo";

export const metadata = metadati(
  "Le serate",
  "Cibo, cocktail, musica dal vivo, dj set e mostre la sera da La Cantera a Cesena, tra il teatro Bonci e il teatro Verdi.",
  "/serate/",
);

/** Dati strutturati schema.org Event per le serate future al momento del build. */
function DatiEventi() {
  const oggi = oggiACesena();
  const futuri = eventi.filter((e) => e.data >= oggi).map(datiEvento);
  if (!futuri.length) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(futuri).replace(/</g, "\\u003c") }} />;
}

export default function Serate() {
  return (
    <>
      <Testa titolo="le serate" sotto="cibo, cocktail, musica dal vivo, dj set e mostre." disegno="tavolata" />
      <section className="colonna" aria-labelledby="t-pr">
        <h2 className="tit" id="t-pr">in programma</h2>
        <Eventi voci={eventi} oggiAlBuild={oggiACesena()} instagram={locale.instagram} />
        <DatiEventi />
      </section>
      <Folio n={4} />
      <section className="colonna" aria-labelledby="t-ti">
        <h2 className="tit" id="t-ti">cosa succede</h2>
        <div className="scheda">
          <Immagine src="/img/foto/dj-rosso.webp" alt="Una DJ alla console" sizes="(max-width: 760px) 100vw, 22rem" />
          <ul className="elenco">
            {LA_SERA.map((v) => <li key={v}><div>{v}</div></li>)}
          </ul>
        </div>
      </section>
      <section className="colonna spazio" aria-labelledby="t-ar">
        <h2 className="tit" id="t-ar">archivio delle mostre</h2>
        <p className="manca">l&apos;archivio di particol&apos;arte (artisti, date, immagini) richiede il materiale e il consenso degli artisti.</p>
        <p className="azioni" style={{ marginTop: "var(--s6)" }}>
          <Link className="btn" href="/prenota/">prenota per stasera</Link>
          <Esterno className="btn vuoto" href={locale.instagram}>segui su instagram</Esterno>
        </p>
      </section>
    </>
  );
}
