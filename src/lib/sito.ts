/**
 * Impostazioni del sito.
 *
 * VERSIONE: le due varianti della direzione A approvate dal committente.
 * - "corsivo": logo corsivo con la stella in testata e grande in copertina.
 * - "emblema": come la prima versione: copertina con l'emblema tra
 *   "la cantera" e "da pranzare / da cenare", testata solo testuale.
 * Si sceglie al momento del build con NEXT_PUBLIC_VERSIONE (vedi README).
 */
export type Versione = "corsivo" | "emblema";

export const VERSIONE: Versione = process.env.NEXT_PUBLIC_VERSIONE === "emblema" ? "emblema" : "corsivo";

/** Prefisso dei percorsi statici (solo per l'anteprima con le due versioni affiancate). */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Percorso di un file in public/, con il prefisso corretto. */
export const asset = (percorso: string) => `${BASE}${percorso}`;

/** Pagine principali, nell'ordine del sommario. Il numero è quello del folio. */
export const PAGINE = [
  { href: "/", nome: "home", n: 1 },
  { href: "/menu/", nome: "menu", n: 2 },
  { href: "/bar/", nome: "bar", n: 3 },
  { href: "/serate/", nome: "serate", n: 4 },
  { href: "/noi/", nome: "noi", n: 5 },
  { href: "/prenota/", nome: "prenota", n: 6 },
  { href: "/dove/", nome: "dove", n: 7 },
] as const;

/** Confronta due percorsi ignorando la barra finale. */
export const stessoPercorso = (a: string | null, b: string) =>
  (a ?? "").replace(/\/$/, "") === b.replace(/\/$/, "");
