import type { Servizio } from "@/contenuti/tipi";

export const nomeServizio = (s: Servizio) => (s === "p" ? "da pranzare" : "da cenare");

/** Classe CSS che mostra un elemento solo nel servizio indicato (vedi lib/script-stato.ts). */
export const classeServizio = (s?: Servizio) => (s ? `solo-${s}` : undefined);
