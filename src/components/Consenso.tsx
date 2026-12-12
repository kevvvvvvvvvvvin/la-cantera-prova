"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CHIAVE_CONSENSO, CLARITY_ID, DURATA_CONSENSO_GIORNI, GA4_ID, SERVE_CONSENSO } from "@/lib/misure";

/**
 * Consenso e misure (fase 09).
 *
 * Regole (Garante privacy, linee guida cookie del 10/06/2021):
 * - prima della scelta non si carica nessuno strumento di misura né si scrive alcun cookie;
 * - "rifiuta" è facile quanto "accetta"; chiudere con la X equivale a rifiutare;
 * - la scelta vale 6 mesi e si cambia in ogni momento da "preferenze cookie" nel piè di pagina.
 *
 * Dopo il consenso: Google Analytics 4 (gtag.js, IP già anonimizzato da GA4) e Microsoft
 * Clarity, se configurati. Gli eventi del sito passano da traccia() e, senza consenso,
 * non vanno da nessuna parte.
 */

type Scelta = "si" | "no";
type Finestra = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; clarity?: (...a: unknown[]) => void };

const leggi = (): Scelta | null => {
  try {
    const v = JSON.parse(localStorage.getItem(CHIAVE_CONSENSO) || "null") as { s: Scelta; t: number; k?: string } | null;
    if (!v || v.k !== STRUMENTI || Date.now() - v.t > DURATA_CONSENSO_GIORNI * 864e5) return null;
    return v.s;
  } catch {
    return null;
  }
};
const scrivi = (s: Scelta) => {
  try {
    localStorage.setItem(CHIAVE_CONSENSO, JSON.stringify({ s, t: Date.now(), k: STRUMENTI }));
  } catch {
    /* senza memoria la scelta vale per questa visita */
  }
};

let attivo = false;

/**
 * Pagina di arrivo e provenienza, prese al primo caricamento: se il consenso arriva
 * dopo qualche pagina, i parametri UTM (per esempio dal link della bio di Instagram)
 * e il referrer non vanno persi.
 */
const atterraggio = typeof window === "undefined" ? null : { url: location.href, provenienza: document.referrer };
let primaVista = true;

/** Strumenti attivi: se cambiano, la scelta salvata non vale più e si richiede. */
const STRUMENTI = [GA4_ID && "ga4", CLARITY_ID && "clarity"].filter(Boolean).join("+");

/** Invia un evento agli strumenti, solo se c'è il consenso. */
export function traccia(evento: string, parametri: Record<string, string | number | undefined> = {}) {
  if (!attivo) return;
  const w = window as Finestra;
  w.gtag?.("event", evento, parametri);
  w.clarity?.("event", evento);
}

/** Pagina vista: la prima usa l'indirizzo di arrivo, con i suoi parametri UTM. */
function paginaVista() {
  const prima = primaVista && atterraggio;
  primaVista = false;
  traccia("page_view", {
    page_path: location.pathname,
    page_location: prima ? atterraggio.url : location.href,
    page_referrer: prima ? atterraggio.provenienza || undefined : undefined,
    page_title: document.title,
  });
  // interesse per cibo, bere ed eventi (il percorso può avere un prefisso, per esempio su GitHub Pages)
  const p = location.pathname;
  if (/\/menu\/?$/.test(p)) traccia("visualizzazione_menu", { interesse: "cibo" });
  if (/\/bar\/?$/.test(p)) traccia("visualizzazione_bar", { interesse: "bere" });
  if (/\/serate\/?$/.test(p)) traccia("visualizzazione_serate", { interesse: "eventi" });
}

/** Revoca: dice agli strumenti di smettere, cancella i loro cookie, poi ricarica. */
function revoca() {
  const w = window as Finestra;
  w.gtag?.("consent", "update", { analytics_storage: "denied" });
  w.clarity?.("consent", false);
  const dominio = location.hostname.split(".").slice(-2).join(".");
  for (const c of document.cookie.split(";")) {
    const nome = c.split("=")[0].trim();
    if (!/^(_ga|_gid|_gat|_clck|_clsk|CLID|MUID)/.test(nome)) continue;
    for (const d of ["", `;domain=${location.hostname}`, `;domain=.${dominio}`])
      document.cookie = `${nome}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${d}`;
  }
  location.reload();
}

function carica(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function attiva() {
  if (attivo) return;
  attivo = true;
  const w = window as Finestra;
  if (GA4_ID) {
    w.dataLayer = w.dataLayer || [];
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    w.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    w.gtag("js", new Date());
    // la pagina vista la manda il componente a ogni cambio di percorso
    w.gtag("config", GA4_ID, { send_page_view: false });
    carica(`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`);
  }
  if (CLARITY_ID) {
    w.clarity =
      w.clarity ||
      function clarity() {
        // eslint-disable-next-line prefer-rest-params
        ((w.clarity as unknown as { q?: unknown[] }).q ||= []).push(arguments);
      };
    w.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
    carica(`https://www.clarity.ms/tag/${CLARITY_ID}`);
  }
}

/** Da dove parte un clic: testata, barra mobile, piè di pagina o pagina. */
const punto = (el: Element) =>
  (el.closest("[data-punto]") as HTMLElement | null)?.dataset.punto ??
  (el.closest(".testata") ? "testata" : el.closest(".barra-prenota") ? "barra" : el.closest(".piede") ? "piede" : "pagina");

export function Consenso() {
  const percorso = usePathname();
  const [aperto, setAperto] = useState(false);
  const primoPercorso = useRef(true);

  const decidi = useCallback((s: Scelta) => {
    scrivi(s);
    setAperto(false);
    if (s === "si") {
      attiva();
      paginaVista();
    } else if (attivo) {
      revoca();
    }
  }, []);

  // all'avvio: scelta già fatta o banner
  useEffect(() => {
    if (!SERVE_CONSENSO) return;
    const s = leggi();
    if (s === "si") {
      attiva();
      paginaVista();
    } else if (s === null) setAperto(true);
    const riapri = () => setAperto(true);
    window.addEventListener("cantera:preferenze-cookie", riapri);
    return () => window.removeEventListener("cantera:preferenze-cookie", riapri);
  }, []);

  // pagina vista a ogni cambio di percorso (navigazione interna compresa)
  useEffect(() => {
    // al primo montaggio la pagina vista la manda già l'avvio (con l'indirizzo di arrivo)
    if (primoPercorso.current) {
      primoPercorso.current = false;
      return;
    }
    if (!primaVista) paginaVista();
  }, [percorso]);

  // clic misurati: prenota, modulo Pienissimo, telefono, indicazioni, Instagram, scelte del menu
  useEffect(() => {
    const clic = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest("a, button");
      if (!el) return;
      const href = el.getAttribute("href") || "";
      const dove = punto(el);
      if (href.includes("forms.pienissimo.pro")) traccia("apri_modulo_prenotazione", { punto: dove });
      else if (/\/prenota\/?$/.test(href)) traccia("clic_prenota", { punto: dove });
      else if (href.startsWith("tel:")) traccia("clic_telefono", { punto: dove });
      else if (href.includes("maps.google")) traccia("clic_indicazioni", { punto: dove });
      else if (href.includes("instagram.com")) traccia("clic_instagram", { punto: dove });
      else if (el.closest('[aria-label="servizio"]')) traccia("scelta_servizio", { valore: el.textContent?.trim() });
      else if (el.closest('[aria-label="vista del menu"]')) traccia("scelta_vista_menu", { valore: el.textContent?.trim() });
      else if (el.closest(".indice")) traccia("sezione_menu", { sezione: el.textContent?.trim(), interesse: "cibo" });
    };
    document.addEventListener("click", clic, { capture: true });
    return () => document.removeEventListener("click", clic, { capture: true });
  }, []);

  if (!aperto) return null;
  return (
    <div className="consenso" role="dialog" aria-modal="false" aria-labelledby="consenso-titolo">
      <button type="button" className="consenso-chiudi" aria-label="chiudi senza accettare" onClick={() => decidi("no")}>
        ×
      </button>
      <p id="consenso-titolo" className="consenso-titolo">
        posso contare le visite?
      </p>
      <p>
        se accetti usiamo google analytics e microsoft clarity per capire come viene usato il sito: pagine viste, clic su prenota, telefono e
        indicazioni. niente pubblicità. senza consenso il sito funziona uguale. <Link href="/cookie/">dettagli</Link>
      </p>
      <div className="consenso-scelte">
        <button type="button" className="btn vuoto" onClick={() => decidi("no")}>
          rifiuta
        </button>
        <button type="button" className="btn vuoto" onClick={() => decidi("si")}>
          accetta
        </button>
      </div>
    </div>
  );
}

/** Pulsante nel piè di pagina per rivedere la scelta (solo se ci sono strumenti da consentire). */
export function PreferenzeCookie() {
  if (!SERVE_CONSENSO) return null;
  return (
    <button type="button" className="ferma" onClick={() => window.dispatchEvent(new Event("cantera:preferenze-cookie"))}>
      preferenze cookie
    </button>
  );
}
