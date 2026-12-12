// Dopo `next build` (export statico): Next 16 scrive i dati di prefetch delle pagine
// in cartelle (menu/__next.menu/__PAGE__.txt) ma il browser li chiede con un nome
// piatto (menu/__next.menu.__PAGE__.txt). Qui si aggiunge la copia con il nome piatto,
// così la navigazione veloce funziona su qualsiasi hosting statico, senza riscritture.
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = process.argv[2] || join(import.meta.dirname, "..", "out");
let copie = 0;

function visita(dir) {
  for (const nome of readdirSync(dir)) {
    const p = join(dir, nome);
    if (!statSync(p).isDirectory() || nome === "_next") continue;
    if (nome.startsWith("__next.")) appiattisci(p, p);
    else visita(p);
  }
}
function appiattisci(base, dir) {
  for (const nome of readdirSync(dir)) {
    const p = join(dir, nome);
    if (statSync(p).isDirectory()) appiattisci(base, p);
    else {
      copyFileSync(p, `${base}.${relative(base, p).split(sep).join(".")}`);
      copie++;
    }
  }
}
visita(OUT);
console.log(`segmenti di prefetch con nome piatto: ${copie}`);
