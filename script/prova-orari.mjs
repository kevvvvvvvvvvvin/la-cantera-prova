// Prova lo script di stato orario del sito costruito, con istanti fissi (ora di Cesena).
// Uso: node script/prova-orari.mjs [cartella dell'export, predefinita out]
import { readFileSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";

const html = readFileSync(join(process.argv[2] || "out", "index.html"), "utf8");
const script = html.match(/<script>(\(function\(\)\{var r=document\.documentElement[\s\S]*?)<\/script>/)[1];

// ora locale di Cesena -> istante UTC (dicembre: UTC+1)
const casi = [
  ["2026-12-13T12:00", "domenica 12:00", { ora: "prima", servizio: "c", fascia: "2" }],
  ["2026-12-13T18:00", "domenica 18:00", { ora: "aperto", servizio: "c", fascia: "2" }],
  ["2026-12-14T00:30", "lunedì 00:30 (domenica chiude alle 24)", { ora: "prima", fascia: "0" }],
  ["2026-12-14T02:00", "lunedì 02:00", { ora: "prima", fascia: "0" }],
  ["2026-12-14T12:30", "lunedì 12:30", { ora: "aperto", servizio: "p", fascia: "0" }],
  ["2026-12-15T01:00", "martedì 01:00 (lunedì aperto fino 01:30)", { ora: "aperto", servizio: "c", fascia: "0" }],
  ["2026-12-15T01:45", "martedì 01:45", { ora: "prima", fascia: "0" }],
  ["2026-12-19T02:00", "sabato 02:00 (venerdì fino 02:30)", { ora: "aperto", fascia: "1" }],
  ["2026-12-19T02:45", "sabato 02:45", { ora: "prima", fascia: "1" }],
  ["2026-12-19T17:00", "sabato 17:00", { ora: "aperto", servizio: "c", fascia: "1" }],
  ["2026-12-20T02:00", "domenica 02:00 (sabato fino 02:30)", { ora: "aperto", fascia: "1" }],
  ["2026-12-20T03:00", "domenica 03:00", { ora: "prima", fascia: "2" }],
];
let errori = 0;
for (const [locale, nome, atteso] of casi) {
  const istante = new Date(locale + ":00+01:00").getTime();
  const r = { dataset: {}, classList: { add() {} } };
  class D extends Date { constructor(...a) { super(...(a.length ? a : [istante])); } }
  const memoria = { getItem: () => null, setItem() {} };
  vm.runInNewContext(script, { document: { documentElement: r, addEventListener() {} }, Date: D, Intl, localStorage: memoria, sessionStorage: memoria, setTimeout() {} });
  const ok = Object.entries(atteso).every(([k, v]) => r.dataset[k] === v);
  if (!ok) errori++;
  console.log(`${ok ? "ok " : "NO "} ${nome}: ${JSON.stringify(r.dataset)}`);
}
process.exit(errori ? 1 : 0);
