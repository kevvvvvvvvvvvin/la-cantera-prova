import { CartaVini } from "@/components/CartaVini";
import { dolci, menu, pane } from "@/contenuti";
import { locale } from "@/contenuti";
import { Immagine } from "@/components/Immagine";
import { LinkTelefono } from "@/components/Collegamenti";
import { SceltaMenu } from "@/components/SceltaMenu";
import { ServizioOra } from "@/components/Stato";
import { classeServizio } from "@/lib/tempo";
import { datiMenu, metadati } from "@/lib/seo";

export const metadata = metadati(
  "Il menu",
  "Il menu del pranzo e della cena di La Cantera a Cesena: piatti da condividere, crostini, paste tirate a mano, secondi, i classici, i dolci e il pane con lievito madre.",
  "/menu/",
);

const euro = (p: string) => (
  <>
    <span className="vh">euro </span>
    {p}
  </>
);

/** Le classi di servizio si sommano: un piatto "solo pranzo" in una sezione per entrambi. */
const cl = (...c: (string | undefined)[]) => c.filter(Boolean).join(" ") || undefined;

export default function Menu() {
  return (
    <div className="larga menu-grid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datiMenu([...menu, dolci, pane])).replace(/</g, "\\u003c") }}
      />
      <aside className="lato sx" aria-hidden="true">
        <Immagine className="disegno" src="/img/disegni/cuoco-fiori.png" alt="" />
      </aside>
      <div>
        <header className="testa">
          <Immagine className="em disegno" src="/img/disegni/emblema.png" alt="" />
          <h1 className="tit pagina">il menu</h1>
          <p>
            <ServizioOra />. tutti i giorni paste fatte in casa e lievitati artigianali della nostra cucina.
          </p>
        </header>

        <div className="comandi">
          <SceltaMenu />
          <nav aria-label="sezioni del menu">
            <ul className="indice">
              {menu.map((s) => (
                <li key={s.id} className={classeServizio(s.servizio)}>
                  <a href={`#${s.id}`}>{s.titolo}</a>
                </li>
              ))}
              <li><a href={`#${dolci.id}`}>i dolci</a></li>
              <li><a href="#canta-dei-vini">canta dei vini</a></li>
              <li><a href={`#${pane.id}`}>il pane</a></li>
            </ul>
          </nav>
        </div>

        <div>
          {menu.map((s) => (
            <section key={s.id} className={cl("blocco", classeServizio(s.servizio))} id={s.id} aria-labelledby={`h-${s.id}`}>
              <h2 className="tit" id={`h-${s.id}`}>{s.titolo}</h2>
              <ul className="piatti">
                {s.piatti.map((p) => (
                  <li key={p.nome} className={classeServizio(p.servizio)}>
                    <p>{p.nome}</p>
                    {p.prezzo && <p className="prezzo">{euro(p.prezzo)}</p>}
                  </li>
                ))}
              </ul>
              {s.nota && <p className="nota">{s.nota}</p>}
              {s.disegno && (
                <Immagine className="disegno" src={`/img/disegni/${s.disegno}.png`} alt="" style={{ margin: "var(--s6) auto 0", width: "min(100%,30rem)" }} />
              )}
            </section>
          ))}
        </div>

        <section className="blocco" id={dolci.id} aria-labelledby="t-dolci">
          <h2 className="tit" id="t-dolci">mès que un bar</h2>
          <p style={{ textAlign: "center", margin: "-1rem 0 var(--s6)" }}>i dolci, in formazione</p>
          <ol className="formazione" aria-label="i dolci, schierati in formazione">
            {dolci.piatti.map((p) => (
              <li key={p.maglia}>
                <span className="maglia" aria-hidden="true">{p.maglia}</span>
                <span><span className="vh">maglia {p.maglia}: </span>{p.nome}</span>
                {p.capitano && <span className="capitano" role="img" aria-label="capitano">C</span>}
              </li>
            ))}
          </ol>
          <p className="nota">{dolci.nota}</p>
        </section>

        <div className="blocco">
          <CartaVini Titolo="h2" />
        </div>

        <section className="blocco" id={pane.id} aria-labelledby="t-pane">
          <h2 className="tit" id="t-pane">il pane</h2>
          <p style={{ textAlign: "center" }}><span className="cartiglio">{pane.nota}</span></p>
          <div className="striscia" style={{ marginTop: "var(--s6)" }}>
            <Immagine className="disegno vignetta-1" src="/img/disegni/pane-1.png" alt="Vignetta 1: l'omino stringe una pagnotta davanti al forno" />
            <Immagine className="disegno" src="/img/disegni/pane-2.png" alt="Vignetta 2: l'omino inforna il pane" />
            <Immagine className="disegno" src="/img/disegni/pane-3.png" alt="Vignetta 3: il pane esce dal forno" />
            <Immagine className="disegno vignetta-4" src="/img/disegni/pane-4.png" alt="Vignetta 4: l'omino, soddisfatto, mostra il pane" />
          </div>
          <ul className="pani">
            {pane.piatti.map((p) => <li key={p.nome} className="bolla">{p.nome}</li>)}
          </ul>
        </section>

        <div className="info">
          <p>
            tutti i prezzi si intendono in euro · <span className="solo-p">coperto {locale.coperto.p}</span>
            <span className="solo-c">coperto {locale.coperto.c}</span>
          </p>
          <p>
            allergeni e intolleranze: chiedete al personale o chiamate il <LinkTelefono />
          </p>
        </div>
      </div>
      <aside className="lato dx" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => (
          <Immagine key={n} className="disegno" src={`/img/disegni/orto-${n}.png`} alt="" />
        ))}
      </aside>
    </div>
  );
}
