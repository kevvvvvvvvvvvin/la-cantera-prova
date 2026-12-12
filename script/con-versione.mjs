// Avvia un comando con la versione del marchio impostata.
// Uso: node script/con-versione.mjs <corsivo|emblema> <comando...>
import { spawnSync } from "node:child_process";
const [versione, ...comando] = process.argv.slice(2);
if (!["corsivo", "emblema"].includes(versione)) {
  console.error("versione non valida: usa corsivo o emblema");
  process.exit(1);
}
const env = { ...process.env, NEXT_PUBLIC_VERSIONE: versione };
const r = spawnSync(comando.join(" "), { stdio: "inherit", env, shell: true });
process.exit(r.status ?? 1);
