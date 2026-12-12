// Prova di script/contenuti-cms.mjs con una risposta di Sanity simulata (nessuna rete).
// Uso: node script/prove/prova-cms.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const FILE = join(import.meta.dirname, "..", "..", "src", "contenuti", "cms.json");
const prima = readFileSync(FILE, "utf8");
process.env.SANITY_PROJECT_ID = "prova123";
const risposta = { result: {
  impostazioni: {
    fasce: [
      { etichetta: "martedì – giovedì", giorni: [2, 3, 4], apre: "11:00", chiude: "01:30" },
      { etichetta: "venerdì – sabato", giorni: [5, 6], apre: "11:00", chiude: "02:30" },
      { etichetta: "domenica", giorni: [0], apre: "17:00", chiude: "24:00" },
      { etichetta: "", giorni: [1], apre: "x", chiude: "y" },
    ],
    copertoPranzo: "2", copertoCena: 2.5, laSera: ["cibo", " ", "cocktail"],
    fotoHome: [{ alt: "Polpo", src: "https://cdn.sanity.io/images/prova123/production/abc-1200x800.jpg", larghezza: 1200, altezza: 800 }, { alt: "", src: "https://x" }],
  },
  sezioni: [
    { titolo: "le paste", id: "le-paste", tipo: "normale", piatti: [{ nome: "tagliatelle", prezzo: "11,5" }, { nome: "", prezzo: 3 }, { nome: "brodo", prezzo: 11, servizio: "pranzo" }] },
    { titolo: "senza indirizzo", id: "Non Valido!", piatti: [] },
    { titolo: "i dolci", id: "i-dolci", tipo: "dolci", nota: "6,00 ciascuno", piatti: [{ nome: "crema catalana", prezzo: 6, maglia: 10, capitano: true }] },
  ],
  cocktail: [{ nome: "negroni", ingredienti: "gin, bitter, vermut", prezzo: 9 }, { nome: "" }],
  eventi: [{ titolo: "dj set", data: "2027-01-10", ora: "22:00", prenotabile: true }, { titolo: "senza data", data: "domani" }, { titolo: "data impossibile", data: "2026-13-45", ora: "24:59" }],
  comunicazioni: [{ testo: "chiusi il 25 dicembre", dal: "2026-12-20", al: "2026-12-25", link: "javascript:alert(1)" }],
} };
globalThis.fetch = async (url) => { if (!String(url).startsWith("https://prova123.apicdn.sanity.io/")) throw new Error("url inattesa " + url); return { ok: true, json: async () => risposta }; };
await import("../contenuti-cms.mjs");
const cms = JSON.parse(readFileSync(FILE, "utf8"));
writeFileSync(FILE, prima);
const attesi = [
  ["3 fasce valide più il lunedì chiuso", cms.orari?.length === 4 && cms.orari[3].orario === "chiuso" && cms.orari[3].numeri.join() === "1"],
  ["ora 24:59 e data 2026-13-45 rifiutate", !cms.eventi.some((e) => e.data === "2026-13-45")],
  ["coperto 2,00 / 2,50", cms.coperto?.p === "2,00" && cms.coperto?.c === "2,50"],
  ["la sera senza voci vuote", JSON.stringify(cms.laSera) === '["cibo","cocktail"]'],
  ["foto senza alt scartata", cms.fotoHome?.length === 1],
  ["prezzo 11,5 -> 11.50", cms.menu?.[0]?.piatti?.[0]?.prezzo === "11.50"],
  ["piatto senza nome scartato", cms.menu?.[0]?.piatti?.length === 2],
  ["servizio pranzo -> p", cms.menu?.[0]?.piatti?.[1]?.servizio === "p"],
  ["sezione con indirizzo non valido scartata", cms.menu?.length === 1],
  ["dolci separati con maglia e capitano", cms.dolci?.piatti?.[0]?.maglia === 10 && cms.dolci.piatti[0].capitano === true],
  ["cocktail senza nome scartato", cms.cocktail?.length === 1 && cms.cocktail[0].prezzo === "9.00"],
  ["serata senza data valida scartata", cms.eventi?.length === 1],
  ["link non https tolto", cms.comunicazioni?.[0] && !cms.comunicazioni[0].link],
];
let ko = 0;
for (const [nome, ok] of attesi) { if (!ok) ko++; console.log(`${ok ? "ok " : "NO "} ${nome}`); }
process.exit(ko ? 1 : 0);
