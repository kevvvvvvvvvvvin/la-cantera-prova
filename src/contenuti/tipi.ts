/**
 * Tipi dei contenuti. Sono la forma che avranno i documenti del CMS (fase 09):
 * finché il CMS non c'è, i contenuti vivono nei file .ts di questa cartella.
 */

/** "p" = solo pranzo, "c" = solo cena. Assente = entrambi i servizi. */
export type Servizio = "p" | "c";

export interface Piatto {
  nome: string;
  /** Prezzo in euro con il punto, come nei menu stampati ("11.00"). Assente per il pane. */
  prezzo?: string;
  servizio?: Servizio;
  /** Numero di maglia, solo per i dolci ("mès que un bar"). */
  maglia?: number;
  capitano?: boolean;
}

export interface SezioneMenu {
  titolo: string;
  /** Ancora nella pagina del menu. */
  id: string;
  servizio?: Servizio;
  nota?: string;
  /** Disegno sotto la sezione, da public/img/disegni. */
  disegno?: string;
  piatti: Piatto[];
}

export interface FasciaOraria {
  giorni: string;
  orario: string;
  /** Ora di chiusura, mostrata come "oggi aperti fino alle …". */
  chiude: string;
  /** Giorni della settimana coperti: 0 domenica … 6 sabato. */
  numeri: number[];
}

export interface Cocktail {
  nome: string;
  ingredienti?: string;
  prezzo?: string;
}

export interface Evento {
  titolo: string;
  /** Data in formato AAAA-MM-GG. */
  data: string;
  /** Ora di inizio, "21:30". */
  ora?: string;
  /** "dj set", "musica dal vivo", "mostra"… */
  tipo?: string;
  descrizione?: string;
  /** true se ha senso il pulsante "prenota per questa sera". */
  prenotabile?: boolean;
  post?: string;
}

/** Avviso in cima al sito (chiusure, ferie, serate speciali), visibile tra due date. */
export interface Comunicazione {
  testo: string;
  /** AAAA-MM-GG, compreso. Assente = da subito. */
  dal?: string;
  /** AAAA-MM-GG, compreso. Assente = finché non si toglie. */
  al?: string;
  link?: string;
}

export interface Foto {
  /** Se c'è, al posto della foto va la clip in public/video/<video>.mp4 (la foto resta come alternativa). */
  video?: string;
  /** Percorso in public/ ("/img/foto/polpo.webp") o indirizzo del CDN del CMS. */
  src: string;
  alt: string;
  larghezza?: number;
  altezza?: number;
}

/** Tutto ciò che la proprietà può cambiare dal CMS. Ogni campo è facoltativo: se manca vale il predefinito. */
export interface ContenutiCms {
  menu?: SezioneMenu[];
  dolci?: SezioneMenu;
  pane?: SezioneMenu;
  orari?: FasciaOraria[];
  coperto?: { p: string; c: string };
  laSera?: string[];
  cocktail?: Cocktail[];
  eventi?: Evento[];
  comunicazioni?: Comunicazione[];
  fotoHome?: Foto[];
}
