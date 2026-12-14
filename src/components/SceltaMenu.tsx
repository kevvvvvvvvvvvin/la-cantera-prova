"use client";

import { useEffect, useState } from "react";
import type { Servizio } from "@/contenuti/tipi";

/** Seleziona pranzo o cena nella pagina del menu. */
export function SceltaMenu() {
  const [servizio, setServizio] = useState<Servizio>("c");

  useEffect(() => {
    const r = document.documentElement.dataset;
    const servizioOra = r.servizio;
    setServizio(r.servizio === "p" ? "p" : "c");
    // La scelta pranzo/cena vale solo nella pagina del menu: uscendo si torna
    // al servizio dell'ora, così la copertina della home resta corretta.
    return () => {
      if (servizioOra) document.documentElement.dataset.servizio = servizioOra;
    };
  }, []);

  const scegliServizio = (s: Servizio) => {
    document.documentElement.dataset.servizio = s;
    setServizio(s);
  };
  return (
    <div className="scelta" role="group" aria-label="servizio">
      <button className="btn" type="button" aria-pressed={servizio === "p"} onClick={() => scegliServizio("p")}>
        da pranzare
      </button>
      <button className="btn" type="button" aria-pressed={servizio === "c"} onClick={() => scegliServizio("c")}>
        da cenare
      </button>
    </div>
  );
}
