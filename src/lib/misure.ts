/**
 * Configurazione delle misure (fase 09). Gli identificativi arrivano da variabili
 * d'ambiente al build: senza, nessuno strumento esiste e il banner non compare.
 *   NEXT_PUBLIC_GA4_ID        Google Analytics 4, per esempio G-XXXXXXXXXX
 *   NEXT_PUBLIC_CLARITY_ID    Microsoft Clarity, per esempio abcd1234ef
 *   NEXT_PUBLIC_GSC_VERIFICA  codice del meta tag di verifica di Google Search Console
 * Sono identificativi pubblici (finiscono comunque nella pagina), non segreti.
 */
const pulito = (v: string | undefined, forma: RegExp) => (v && forma.test(v) ? v : undefined);

export const GA4_ID = pulito(process.env.NEXT_PUBLIC_GA4_ID, /^G-[A-Z0-9]{4,20}$/);
export const CLARITY_ID = pulito(process.env.NEXT_PUBLIC_CLARITY_ID, /^[a-z0-9]{6,20}$/);
export const GSC_VERIFICA = pulito(process.env.NEXT_PUBLIC_GSC_VERIFICA, /^[A-Za-z0-9_-]{10,100}$/);

/**
 * Sito di prova (NEXT_PUBLIC_PROVA=1): non deve finire nei motori di ricerca.
 * ogni pagina ha noindex (il robots.txt di prova conta solo se il sito è alla radice del dominio).
 */
export const SITO_DI_PROVA = process.env.NEXT_PUBLIC_PROVA === "1";

/** true se c'è almeno uno strumento che richiede il consenso. */
export const SERVE_CONSENSO = Boolean(GA4_ID || CLARITY_ID);

/** Chiave della scelta nel browser; la scelta vale 6 mesi, poi si richiede (Garante, linee guida 2021). */
export const CHIAVE_CONSENSO = "cantera-consenso";
export const DURATA_CONSENSO_GIORNI = 180;
