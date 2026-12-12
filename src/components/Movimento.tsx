"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Sistema di movimento lato browser (fase 08). Gli effetti sono in stili/movimento.css;
 * qui solo ciò che il CSS non sa fare da solo.
 */

/**
 * true dal primo cambio di pagina in poi: il movimento di cambio pagina non parte
 * al caricamento. Calcolato durante il render (non in un effetto) perché la classe
 * deve esserci già nel primo disegno della pagina nuova, altrimenti lampeggia.
 * L'aggiornamento del ref è idempotente: ripetere il render dà lo stesso risultato.
 */
export function useDopoIlPrimo() {
  const percorso = usePathname();
  const precedente = useRef(percorso);
  const navigato = useRef(false);
  if (precedente.current !== percorso) {
    navigato.current = true;
    precedente.current = percorso;
  }
  return navigato.current;
}

/**
 * Contenuto della pagina. Dopo un collegamento interno entra con una dissolvenza
 * breve (classe .entra); la chiave sul percorso fa ripartire l'animazione.
 */
export function Transizione({ children }: { children: ReactNode }) {
  const percorso = usePathname();
  const dopo = useDopoIlPrimo();
  useEffect(() => {
    if (!dopo) return;
    // Dopo un collegamento interno il focus va al titolo della pagina nuova,
    // così tastiera e lettori di schermo ripartono da lì.
    const h1 = document.querySelector<HTMLElement>("#contenuto h1");
    if (h1) {
      h1.setAttribute("tabindex", "-1");
      h1.focus({ preventScroll: true });
    }
  }, [percorso, dopo]);
  return (
    <div key={percorso} className={dopo ? "entra" : undefined}>
      {children}
    </div>
  );
}

/** Ferma il tremolio dei disegni fuori schermo (niente lavoro inutile) e li sfasa tra loro. */
export function DisegniVisibili() {
  const percorso = usePathname();
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const osservatore = new IntersectionObserver((voci) => {
      for (const v of voci) v.target.classList.toggle("fuori", !v.isIntersecting);
    });
    document.querySelectorAll<HTMLElement>(".disegno, .sequenza").forEach((el, i) => {
      // Ogni disegno parte da una posa diversa: tremano come disegni fatti a mano,
      // non come un unico foglio che vibra.
      if (el.classList.contains("disegno")) el.style.animationDelay = `-${(i * 0.29) % 0.75}s`;
      osservatore.observe(el);
    });
    return () => osservatore.disconnect();
  }, [percorso]);
  return null;
}

/**
 * "ferma il movimento": disegni e video si muovono da soli senza fine, quindi chi visita
 * deve poterli fermare (WCAG 2.2.2). Interruttore con etichetta fissa: lo stato lo dice
 * aria-pressed. La scelta resta ricordata.
 */
export function FermaDisegni() {
  const [fermo, setFermo] = useState(false);
  useEffect(() => setFermo(document.documentElement.classList.contains("fermo")), []);
  const cambia = () => {
    const nuovo = !fermo;
    document.documentElement.classList.toggle("fermo", nuovo);
    try {
      if (nuovo) localStorage.setItem("cantera-disegni", "fermi");
      else localStorage.removeItem("cantera-disegni");
    } catch {
      /* scelta valida solo per questa visita */
    }
    setFermo(nuovo);
  };
  return (
    <button type="button" className="ferma" aria-pressed={fermo} onClick={cambia}>
      ferma il movimento
    </button>
  );
}
