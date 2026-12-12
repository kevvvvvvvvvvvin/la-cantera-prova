// Prepara il pacchetto per la pubblicazione di prova su GitHub Pages:
// copia il codice del sito (niente build, dipendenze o documenti interni del progetto)
// in ../consegna/la-cantera-github-prova/. Lo zip lo crea PowerShell (vedi README).
// Uso: node script/pacchetto-github.mjs
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const SITO = join(import.meta.dirname, "..");
const USCITA = join(SITO, "..", "consegna", "la-cantera-github-prova");
const ESCLUSI = new Set(["node_modules", ".next", "out", "anteprima", "artefatto", "next-env.d.ts", "tsconfig.tsbuildinfo", ".env", ".env.local"]);

rmSync(USCITA, { recursive: true, force: true });
mkdirSync(USCITA, { recursive: true });
cpSync(SITO, USCITA, {
  recursive: true,
  filter: (sorgente) => {
    const rel = sorgente.slice(SITO.length).replace(/^[\\/]/, "");
    const primo = rel.split(/[\\/]/)[0];
    return !ESCLUSI.has(primo);
  },
});
for (const f of ["package.json", "package-lock.json", ".github/workflows/anteprima-github-pages.yml", "PUBBLICAZIONE_DI_PROVA.md", "src/contenuti/cms.json"]) {
  if (!existsSync(join(USCITA, f))) {
    console.error("manca " + f);
    process.exit(1);
  }
}
console.log("pacchetto pronto in", USCITA);
