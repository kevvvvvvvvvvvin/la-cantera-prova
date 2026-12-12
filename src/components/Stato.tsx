import { locale } from "@/contenuti";

/**
 * Testi che dipendono dall'ora di Cesena. Sono tutti nell'HTML statico; il CSS mostra
 * quello giusto in base agli attributi impostati in <head> (lib/script-stato.ts).
 */

/** "da pranzare" o "da cenare". */
export function ServizioOra() {
  return (
    <>
      <span className="solo-p">da pranzare</span>
      <span className="solo-c">da cenare</span>
    </>
  );
}

/** Un orario per ogni fascia: si vede solo quello del giorno di servizio. */
function PerFascia({ campo }: { campo: "apre" | "chiude" }) {
  return (
    <>
      {locale.orari.map((f, i) => (
        <span key={f.giorni} className={`fascia fascia-${i}`}>
          {f.orario === "chiuso" ? "" : campo === "chiude" ? f.chiude : f.orario.slice(0, 5)}
        </span>
      ))}
    </>
  );
}

/**
 * "oggi aperti fino alle 01:30" se il locale è aperto, "oggi apriamo alle 17:00"
 * se non ha ancora aperto; niente se è chiuso o se JavaScript è spento.
 */
export function OggiAperti({ className }: { className?: string }) {
  return (
    <span className={`se-stato ${className ?? ""}`}>
      <span className="se-aperto">
        oggi aperti fino alle <strong><PerFascia campo="chiude" /></strong>
      </span>
      <span className="se-prima">
        oggi apriamo alle <strong><PerFascia campo="apre" /></strong>
      </span>
    </span>
  );
}

/** Tabella degli orari: la giornata di oggi in neretto e annunciata ai lettori di schermo. */
export function Orari() {
  return (
    <dd className="orari">
      {locale.orari.map((f, i) => (
        <span key={f.giorni} style={{ display: "contents" }}>
          <span className={`f-${i}`}>
            {f.giorni}
            <span className={`vh fascia fascia-${i}`}> (oggi)</span>
          </span>
          <span className={`f-${i}`}>{f.orario}</span>
        </span>
      ))}
    </dd>
  );
}
