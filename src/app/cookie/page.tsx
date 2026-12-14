import Link from "next/link";
import { Testa } from "@/components/Testa";
import { Titolare } from "@/components/Titolare";

export const metadata = { title: "Cookie", description: "Cookie e preferenze del sito di La Cantera, Cesena.", robots: { index: false } };

export default function Cookie() {
  return (
    <>
      <Testa titolo="cookie" />
      <div className="colonna">
        <section className="blocco">
          <h2 className="tit">cosa ricorda il sito</h2>
          <p>
            Il browser ricorda quando apri il sito per la prima volta in una scheda.
            Così, se torni alla home dopo aver sfogliato il menu, la firma non si anima di nuovo.
            Se scegli «ferma il movimento» in fondo alla pagina, ritrovi i disegni e i video fermi anche alla visita successiva.
          </p>
          <p>
            Il sito di La Cantera non installa cookie. Per queste due funzioni usa la memoria del browser.
            I valori restano sul tuo dispositivo e non vengono inviati al ristorante.
          </p>
        </section>
        <section className="blocco">
          <h2 className="tit">quanto dura la memoria</h2>
          <dl className="dati">
            <div>
              <dt>animazione iniziale</dt>
              <dd>La voce «cantera-visita» viene salvata nella memoria di sessione (sessionStorage).
                Dura per la sessione della scheda e di norma si cancella quando la chiudi.</dd>
            </div>
            <div>
              <dt>ferma il movimento</dt>
              <dd>La voce «cantera-disegni» viene salvata nella memoria locale (localStorage) solo quando
                attivi il comando. Non ha una scadenza automatica. Per cancellarla, premi di nuovo
                «ferma il movimento» oppure elimina i dati del sito dal browser.</dd>
            </div>
          </dl>
          <p>Puoi bloccare la memoria del sito nelle impostazioni del browser.
            Potresti rivedere l’animazione o dover ripetere la tua scelta.</p>
        </section>
        <section className="blocco">
          <h2 className="tit">perché usiamo la memoria</h2>
          <p>
            Queste funzioni tecniche servono a mantenere la continuità della navigazione e ad applicare
            la tua scelta sul movimento. Per la memorizzazione strettamente necessaria al servizio richiesto
            si applica l’art. 122, comma 1, del Codice privacy (d.lgs. 196/2003), che consente l’uso senza
            consenso preventivo. Per i dati personali di navigazione, le finalità e le basi giuridiche
            sono indicate nell’<Link href="/privacy/">informativa privacy</Link>.
          </p>
        </section>
        <section className="blocco">
          <h2 className="tit">quando segui un link</h2>
          <p>
            Per prenotare apri il modulo di Pienissimo. Per le indicazioni stradali o i post del locale
            apri Google Maps o Instagram. Questi servizi gestiscono i propri cookie secondo le informative
            disponibili sulle rispettive pagine.
          </p>
        </section>
        <Titolare />
      </div>
    </>
  );
}
