import { mostre } from "@/contenuti/serate";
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

function ListaMostre({ voci }: { voci: typeof mostre }) {
  return (
    <ul className="eventi">
      {voci.map((mostra) => (
        <li key={mostra.data + mostra.artista}>
          <time className="quando" dateTime={mostra.data}>{mostra.data.split("-").reverse().join(".")}</time>
          <h3>{mostra.artista}</h3>
          {mostra.titolo && <p>{mostra.titolo}</p>}
          {mostra.post && (
            <Esterno href={mostra.post}>
              vedi il post su instagram<span className="vh"> di {mostra.artista}</span>
            </Esterno>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Serate() {
  const archivio = [...mostre].sort((a, b) => b.data.localeCompare(a.data));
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
        <ListaMostre voci={archivio.slice(0, 3)} />
        {archivio.length > 3 && (
          <details className="archivio-mostre">
            <summary className="btn vuoto">
              <span className="apri">mostra le precedenti</span>
              <span className="chiudi">nascondi le precedenti</span>
            </summary>
            <ListaMostre voci={archivio.slice(3)} />
          </details>
        )}
      </section>
    </>
  );
}
