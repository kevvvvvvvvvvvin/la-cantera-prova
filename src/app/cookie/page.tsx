import { Testa } from "@/components/Testa";
import { PreferenzeCookie } from "@/components/Consenso";
import { CLARITY_ID, GA4_ID, SERVE_CONSENSO } from "@/lib/misure";
import { fotoHome } from "@/contenuti";

const FOTO_DAL_CMS = fotoHome.some((f) => f.src.startsWith("https://"));

export const metadata = { title: "Cookie", description: "Informativa cookie del sito di La Cantera, Cesena.", robots: { index: false } };

/**
 * Descrive ciò che il sito fa davvero, in base agli strumenti configurati al build.
 * Il testo legale definitivo va validato da un consulente (vedi manca in fondo).
 */
export default function Cookie() {
  return (
    <>
      <Testa titolo="cookie" />
      <section className="colonna">
        <h2 className="tit">cosa ricorda il sito</h2>
        <p>
          senza chiederti nulla, il sito non imposta cookie. i caratteri sono ospitati sul sito;{" "}
          {FOTO_DAL_CMS
            ? "alcune foto arrivano dal servizio di immagini del nostro gestionale dei contenuti (sanity, cdn.sanity.io)."
            : "anche le immagini."} nella memoria del tuo browser ricorda solo tre scelte che fai tu, che non escono mai dal tuo dispositivo: se preferisci il
          menu a pagine o a elenco, se hai fermato il movimento, e la tua risposta sulle statistiche.
        </p>

        <h2 className="tit spazio">statistiche, solo con il tuo consenso</h2>
        {SERVE_CONSENSO ? (
          <>
            <p>se accetti, per capire come viene usato il sito (pagine viste, clic su prenota, telefono e indicazioni) usiamo:</p>
            <ul className="elenco">
              {GA4_ID && (
                <li>
                  <div>
                    google analytics 4 (google ireland)
                    <small>
                      cookie statistici, indirizzo ip anonimizzato da google, nessun uso pubblicitario.{" "}
                      <a href="https://policies.google.com/technologies/cookies?hl=it" target="_blank" rel="noopener noreferrer">
                        informativa di google<span className="vh"> (si apre in una nuova scheda)</span>
                      </a>
                    </small>
                  </div>
                </li>
              )}
              {CLARITY_ID && (
                <li>
                  <div>
                    microsoft clarity
                    <small>
                      mappe dei clic e dello scorrimento, senza registrare ciò che scrivi.{" "}
                      <a href="https://learn.microsoft.com/clarity/setup-and-installation/cookie-list" target="_blank" rel="noopener noreferrer">
                        cookie di clarity<span className="vh"> (si apre in una nuova scheda)</span>
                      </a>
                    </small>
                  </div>
                </li>
              )}
            </ul>
            <p className="spazio">
              puoi cambiare idea quando vuoi: <PreferenzeCookie />
            </p>
          </>
        ) : (
          <p>al momento il sito non usa strumenti di statistica.</p>
        )}

        <h2 className="tit spazio">prenotazioni</h2>
        <p>
          il modulo di prenotazione è un servizio di pienissimo e si apre sul suo sito, con la sua informativa e i suoi cookie (per
          esempio la protezione anti-spam).
        </p>
        <p className="manca">testo legale definitivo (titolare, durata dei cookie, basi giuridiche) da validare con un consulente prima della pubblicazione.</p>
      </section>
    </>
  );
}
