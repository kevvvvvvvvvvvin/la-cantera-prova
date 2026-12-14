import Link from "next/link";
import { Testa } from "@/components/Testa";
import { Titolare } from "@/components/Titolare";

export const metadata = { title: "Privacy", description: "Informativa privacy del sito di La Cantera, Cesena.", robots: { index: false } };

export default function Privacy() {
  return (
    <>
      <Testa titolo="privacy" sotto="informativa ai sensi dell’art. 13 del Regolamento (UE) 2016/679 (GDPR)" />
      <div className="colonna">
        <Titolare />
        <section className="blocco">
          <h2 className="tit">quando navighi</h2>
          <p>
            Per mostrarti le pagine, il server riceve l’indirizzo IP, la data e l’ora della richiesta,
            la risorsa richiesta e informazioni tecniche sul browser. Questi dati sono necessari per
            collegarti al sito. Li utilizziamo per farlo funzionare, individuare errori e prevenire abusi.
          </p>
          <p>
            La base giuridica è il legittimo interesse del titolare a garantire il funzionamento
            e la sicurezza del sito (art. 6, par. 1, lett. f GDPR). I dati sono trattati per il tempo
            della richiesta. Gli eventuali registri tecnici seguono il ciclo di cancellazione del
            fornitore di hosting. In caso di incidenti, i dati pertinenti possono essere conservati
            fino alla chiusura delle verifiche e delle eventuali controversie.
          </p>
          <p>
            Per sapere quali informazioni restano sul dispositivo e come eliminarle, consulta la
            pagina <Link href="/cookie/">cookie</Link>.
          </p>
        </section>
        <section className="blocco">
          <h2 className="tit">richieste e prenotazioni</h2>
          <p>
            Quando ci chiami o prenoti, usiamo il nome, i recapiti, la data, l’orario,
            il numero di persone e le indicazioni che ci fornisci per risponderti e organizzare il tavolo.
            Il modulo online si apre su Pienissimo, dove puoi leggere l’informativa prima dell’invio.
          </p>
          <p>
            Scegli tu se contattarci. Senza i dati necessari potremmo non riuscire a rispondere
            o a confermare il tavolo. Trattiamo questi dati per eseguire le misure richieste prima
            del servizio e per fornirlo (art. 6, par. 1, lett. b GDPR), fino alla gestione completa
            della richiesta o della prenotazione.
          </p>
          <p>
            Se la legge impone di conservare documenti, li teniamo per il periodo previsto dalla norma
            applicabile (art. 6, par. 1, lett. c GDPR). Per tutelare i nostri diritti in caso di contestazioni,
            conserviamo i soli dati necessari fino alla definizione della controversia, sulla base del
            legittimo interesse alla difesa (art. 6, par. 1, lett. f GDPR).
          </p>
        </section>
        <section className="blocco">
          <h2 className="tit">chi può ricevere i dati</h2>
          <p>
            Possono accedere ai dati le persone autorizzate dal titolare e i fornitori di hosting,
            assistenza tecnica e gestione delle prenotazioni, nei limiti del loro incarico.
            Comunichiamo i dati alle autorità quando la legge lo richiede.
          </p>
          <p>
            Per eventuali trasferimenti fuori dallo Spazio economico europeo si applicano le garanzie
            del capo V GDPR, come una decisione di adeguatezza o le clausole contrattuali tipo della
            Commissione europea. Puoi chiedere al titolare quali garanzie si applicano e come ottenerne copia.
          </p>
        </section>
        <section className="blocco">
          <h2 className="tit">i tuoi diritti</h2>
          <p>
            Puoi chiedere al titolare di accedere ai tuoi dati, correggerli, cancellarli,
            limitarne il trattamento o ottenerne la portabilità nei casi previsti dagli artt. 15–22 GDPR.
            Puoi opporti ai trattamenti basati sul legittimo interesse per motivi legati alla tua situazione.
            Per esercitare questi diritti usa i contatti indicati in apertura.
          </p>
          <p>
            Puoi presentare reclamo al <a href="https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/4535524">Garante
            per la protezione dei dati personali</a> o rivolgerti all’autorità giudiziaria.
          </p>
        </section>
      </div>
    </>
  );
}
