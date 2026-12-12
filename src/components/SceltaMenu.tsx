"use client";

import { useEffect, useState } from "react";
import type { Servizio } from "@/contenuti/tipi";

type Vista = "pagine" | "elenco";

/**
 * Pulsanti del menu: servizio (pranzo / cena) e vista (pagine / elenco).
 * Cambiano gli attributi su <html> letti dal CSS (lib/script-stato.ts);
 * la vista scelta resta memorizzata nel browser.
 */
export function SceltaMenu() {
  const [servizio, setServizio] = useState<Servizio>("c");
  const [vista, setVista] = useState<Vista>("pagine");

  useEffect(() => {
    const r = document.documentElement.dataset;
    const servizioOra = r.servizio;
    setServizio(r.servizio === "p" ? "p" : "c");
    setVista(r.vista === "elenco" ? "elenco" : "pagine");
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
  const scegliVista = (v: Vista) => {
    if (v === "elenco") document.documentElement.dataset.vista = "elenco";
    else delete document.documentElement.dataset.vista;
    try {
      localStorage.setItem("cantera-vista", v);
    } catch {
      /* memoria del browser non disponibile: la scelta vale solo per questa visita */
    }
    setVista(v);
  };

  return (
    <>
      <div className="scelta" role="group" aria-label="servizio">
        <button className="btn" type="button" aria-pressed={servizio === "p"} onClick={() => scegliServizio("p")}>
          da pranzare
        </button>
        <button className="btn" type="button" aria-pressed={servizio === "c"} onClick={() => scegliServizio("c")}>
          da cenare
        </button>
      </div>
      <div className="scelta" role="group" aria-label="vista del menu">
        <button className="btn" type="button" aria-pressed={vista === "pagine"} onClick={() => scegliVista("pagine")}>
          pagine
        </button>
        <button className="btn" type="button" aria-pressed={vista === "elenco"} onClick={() => scegliVista("elenco")}>
          elenco
        </button>
      </div>
    </>
  );
}
