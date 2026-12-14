/**
 * Unico punto da cui il sito legge i contenuti.
 *
 * Prima di ogni build `script/contenuti-cms.mjs` scarica dal CMS (Sanity) i contenuti
 * che la proprietà può cambiare e li scrive in `cms.json`. Qui ogni campo del CMS,
 * se c'è, sostituisce il valore predefinito scritto nei file di questa cartella.
 * Senza CMS configurato `cms.json` è vuoto e il sito usa i predefiniti.
 */
import cmsGrezzo from "./cms.json";
import { locale as localeBase, URL_SITO } from "./locale";
import { dolci as dolciBase, menu as menuBase, pane as paneBase } from "./menu";
import { LA_SERA } from "./serate";
import type { ContenutiCms, Foto } from "./tipi";

const cms = cmsGrezzo as ContenutiCms;

export const locale = {
  ...localeBase,
  orari: cms.orari?.length ? cms.orari : localeBase.orari,
  coperto: cms.coperto ?? localeBase.coperto,
};
export { URL_SITO };

export const menu = cms.menu?.length ? cms.menu : menuBase;
export const dolci = cms.dolci ?? dolciBase;
export const pane = cms.pane ?? paneBase;
export const laSera = cms.laSera?.length ? cms.laSera : LA_SERA;
export const cocktail = cms.cocktail ?? [];
export const eventi = cms.eventi ?? [
  {
    data: "2026-12-31",
    titolo: "CANTERA FACTORY 27",
    descrizione: "consolle by: sushiforbreakfast - Nicola Ceccarelli - Victor Leonardi",
    post: "https://www.instagram.com/lacantera/p/Dg0YeVViA18/",
  },
];
export const comunicazioni = cms.comunicazioni ?? [];

/** Foto della sezione "in tavola" della home. */
export const fotoHome: Foto[] = cms.fotoHome?.length
  ? cms.fotoHome
  : [
      { src: "/img/foto/pasta-taglio.webp", alt: "Mani che tagliano la sfoglia" },
      { src: "/img/foto/pagnotta.webp", alt: "Impasto lavorato a mano sul banco", video: "impasto" },
      { src: "/img/foto/polpo.webp", alt: "Tentacolo di polpo alla piastra" },
      { src: "/img/foto/grissini.webp", alt: "Grissini al sesamo appena tagliati sulla teglia", video: "grissini" },
      { src: "/img/foto/strozzapreti.webp", alt: "Strozzapreti appena fatti sul banco" },
      { src: "/img/foto/pagnotta.webp", alt: "Pagnotta di semola appena sfornata" },
    ];

/** true se i contenuti arrivano dal CMS (per la documentazione e i controlli). */
export const DAL_CMS = Object.keys(cms).length > 0;
