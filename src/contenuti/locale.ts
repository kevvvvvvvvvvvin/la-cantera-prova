import type { FasciaOraria } from "./tipi";

/**
 * Dati verificati del locale (PROJECT.md, scheda Google, modulo Pienissimo, 12/12/2026).
 * Un dato non verificato non entra qui: si scrive "da confermare" nella pagina.
 */
export const locale = {
  nome: "La Cantera",
  descrizione: "bistrot e cocktail bar a Cesena, tra il teatro Bonci e il teatro Verdi",
  indirizzo: {
    via: "piazza Mario Guidazzi 5",
    cap: "47521",
    citta: "Cesena",
    provincia: "FC",
    paese: "IT",
  },
  /** Partita IVA comunicata dal committente (12/12/2026). Ragione sociale: non pubblicata, su richiesta. */
  partitaIva: "03752060404",
  telefono: "+3905471865945",
  telefonoTesto: "0547 186 5945",
  /** Unico canale di prenotazione: modulo ufficiale Pienissimo (DECISIONS n. 15). */
  prenota: "https://forms.pienissimo.pro/?hashform=izjqkau1ugzq1bd7eeto45dv15rowr51&id=Fl7E3J",
  maps: "https://maps.google.com/?cid=17703130525948588028",
  instagram: "https://www.instagram.com/lacantera/",
  coperto: { p: "2,00", c: "2,50" },
  orari: [
    { giorni: "lunedì – giovedì", orario: "11:00 – 01:30", chiude: "01:30", numeri: [1, 2, 3, 4] },
    { giorni: "venerdì – sabato", orario: "11:00 – 02:30", chiude: "02:30", numeri: [5, 6] },
    { giorni: "domenica", orario: "17:00 – 24:00", chiude: "24:00", numeri: [0] },
  ] satisfies FasciaOraria[],
} as const;

/** Indirizzo pubblico del sito: dominio da confermare con la proprietà. */
export const URL_SITO = process.env.NEXT_PUBLIC_SITO_URL || "https://www.lacantera.example";
