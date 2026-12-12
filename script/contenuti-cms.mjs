// Scarica dal CMS (Sanity) i contenuti che la proprietà può cambiare e li scrive in
// src/contenuti/cms.json, che il sito legge al build (src/contenuti/index.ts).
//
// Senza SANITY_PROJECT_ID scrive {} e il sito usa i contenuti predefiniti.
// Con SANITY_PROJECT_ID, se il CMS non risponde o i dati sono illeggibili, il build
// si ferma: meglio nessun aggiornamento che un sito pubblicato con contenuti sbagliati.
//
// Variabili d'ambiente (mai nel codice):
//   SANITY_PROJECT_ID   identificativo del progetto Sanity (pubblico, non segreto)
//   SANITY_DATASET      di solito "production"
//   SANITY_TOKEN        solo se il dataset è privato: token di sola lettura
//
// API usata: Query HTTP di Sanity (documentata), https://www.sanity.io/docs/http-query
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const USCITA = join(import.meta.dirname, "..", "src", "contenuti", "cms.json");
const progetto = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET || "production";
const token = process.env.SANITY_TOKEN;

if (!progetto) {
  writeFileSync(USCITA, "{}\n");
  console.log("contenuti: CMS non configurato, uso i contenuti predefiniti");
  process.exit(0);
}
if (!/^[a-z0-9-]+$/.test(progetto) || !/^[a-z0-9_-]+$/.test(dataset)) {
  console.error("contenuti: SANITY_PROJECT_ID o SANITY_DATASET non validi");
  process.exit(1);
}

const QUERY = `{
  "impostazioni": *[_id == "impostazioni"][0]{
    fasce[]{etichetta, giorni, apre, chiude},
    copertoPranzo, copertoCena, laSera,
    fotoHome[]{alt, "src": asset->url, "larghezza": asset->metadata.dimensions.width, "altezza": asset->metadata.dimensions.height}
  },
  "sezioni": *[_type == "sezioneMenu" && !(_id in path("drafts.**"))] | order(ordine asc){
    titolo, "id": slug.current, tipo, servizio, nota, disegno,
    piatti[]{nome, prezzo, servizio, maglia, capitano}
  },
  "cocktail": *[_type == "cocktail" && !(_id in path("drafts.**"))] | order(ordine asc){nome, ingredienti, prezzo},
  "eventi": *[_type == "evento" && !(_id in path("drafts.**"))] | order(data asc){titolo, data, ora, tipo, descrizione, prenotabile},
  "comunicazioni": *[_type == "comunicazione" && !(_id in path("drafts.**"))]{testo, dal, al, link}
}`;

const url = `https://${progetto}.${token ? "api" : "apicdn"}.sanity.io/v2025-02-19/data/query/${dataset}?query=${encodeURIComponent(QUERY)}`;
let dati;
try {
  const r = await fetch(url, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
  if (!r.ok) throw new Error(`risposta ${r.status}`);
  dati = (await r.json()).result;
} catch (e) {
  console.error(`contenuti: impossibile leggere il CMS (${e.message}). Build fermato.`);
  process.exit(1);
}

// ---- conversione e controlli: un elemento non valido si scarta con un avviso ----
const avvisi = [];
const testo = (v) => (typeof v === "string" && v.trim() ? v.trim() : undefined);
const ora = (v) => (typeof v === "string" && /^(([01]\d|2[0-3]):[0-5]\d|24:00)$/.test(v) ? v : undefined);
const data = (v) => {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return undefined;
  const d = new Date(`${v}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v ? v : undefined;
};
const prezzo = (v) => {
  if (v === undefined || v === null || String(v).trim() === "") return undefined;
  const n = Number(String(v).replace(",", "."));
  return Number.isFinite(n) && n >= 0 ? n.toFixed(2) : undefined;
};
const servizio = (v) => (v === "pranzo" ? "p" : v === "cena" ? "c" : undefined);
const slug = (v) => (typeof v === "string" && /^[a-z0-9-]+$/.test(v) ? v : undefined);

const cms = {};
const imp = dati.impostazioni ?? {};

const fasce = (imp.fasce ?? [])
  .map((f) => {
    const apre = ora(f.apre), chiude = ora(f.chiude);
    const giorni = (f.giorni ?? []).map(Number).filter((g) => g >= 0 && g <= 6);
    if (!testo(f.etichetta) || !apre || !chiude || !giorni.length) {
      avvisi.push(`fascia oraria incompleta scartata: ${JSON.stringify(f)}`);
      return null;
    }
    return { giorni: testo(f.etichetta), orario: `${apre} – ${chiude}`, chiude, numeri: giorni };
  })
  .filter(Boolean);
if (fasce.length) {
  // i giorni non elencati in nessuna fascia sono giorni di chiusura
  const coperti = new Set(fasce.flatMap((f) => f.numeri));
  const NOMI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  const chiusi = [1, 2, 3, 4, 5, 6, 0].filter((g) => !coperti.has(g));
  if (chiusi.length) fasce.push({ giorni: chiusi.map((g) => NOMI[g]).join(", "), orario: "chiuso", chiude: "", numeri: chiusi });
  cms.orari = fasce;
}
if (prezzo(imp.copertoPranzo) && prezzo(imp.copertoCena))
  cms.coperto = { p: prezzo(imp.copertoPranzo).replace(".", ","), c: prezzo(imp.copertoCena).replace(".", ",") };
const laSera = (imp.laSera ?? []).map(testo).filter(Boolean);
if (laSera.length) cms.laSera = laSera;
const foto = (imp.fotoHome ?? [])
  // solo immagini del CDN di Sanity, con dimensioni numeriche
  .filter((f) => typeof f?.src === "string" && f.src.startsWith("https://cdn.sanity.io/images/") && testo(f.alt))
  .map((f) => ({ src: f.src, alt: testo(f.alt), larghezza: Number(f.larghezza) || undefined, altezza: Number(f.altezza) || undefined }));
if (foto.length) cms.fotoHome = foto;

const sezione = (s) => {
  const id = slug(s.id);
  if (!testo(s.titolo) || !id) {
    avvisi.push(`sezione del menu senza titolo o indirizzo scartata: ${s.titolo ?? "?"}`);
    return null;
  }
  const piatti = (s.piatti ?? [])
    .map((p) => (testo(p.nome) ? { nome: testo(p.nome), prezzo: prezzo(p.prezzo), servizio: servizio(p.servizio), maglia: p.maglia || undefined, capitano: p.capitano || undefined } : null))
    .filter(Boolean);
  return { titolo: testo(s.titolo), id, servizio: servizio(s.servizio), nota: testo(s.nota), disegno: slug(s.disegno), piatti };
};
const sezioni = (dati.sezioni ?? []).map((s) => ({ tipo: s.tipo, s: sezione(s) })).filter((x) => x.s);
const normali = sezioni.filter((x) => !x.tipo || x.tipo === "normale").map((x) => x.s);
if (normali.length) cms.menu = normali;
const dolci = sezioni.find((x) => x.tipo === "dolci");
if (dolci) cms.dolci = dolci.s;
const pane = sezioni.find((x) => x.tipo === "pane");
if (pane) cms.pane = pane.s;

cms.cocktail = (dati.cocktail ?? []).filter((c) => testo(c.nome)).map((c) => ({ nome: testo(c.nome), ingredienti: testo(c.ingredienti), prezzo: prezzo(c.prezzo) }));
cms.eventi = (dati.eventi ?? [])
  .filter((e) => testo(e.titolo) && data(e.data))
  .map((e) => ({ titolo: testo(e.titolo), data: e.data, ora: ora(e.ora), tipo: testo(e.tipo), descrizione: testo(e.descrizione), prenotabile: !!e.prenotabile }));
cms.comunicazioni = (dati.comunicazioni ?? [])
  .filter((c) => testo(c.testo))
  .map((c) => ({ testo: testo(c.testo), dal: data(c.dal), al: data(c.al), link: typeof c.link === "string" && /^https:\/\//.test(c.link) ? c.link : undefined }));

writeFileSync(USCITA, JSON.stringify(cms, null, 2) + "\n");
for (const a of avvisi) console.warn("contenuti: " + a);
console.log(`contenuti: dal CMS ${normali.length} sezioni, ${cms.cocktail.length} cocktail, ${cms.eventi.length} serate, ${cms.comunicazioni.length} avvisi`);
