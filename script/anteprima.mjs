// Anteprima locale delle due versioni della direzione A, affiancate.
// Costruisce l'export statico due volte (corsivo ed emblema) in anteprima/
// e lo serve su http://localhost:3000 (porta modificabile con PORTA=...).
// Uso: npm run anteprima            costruisce e avvia
//      npm run anteprima -- --serve  avvia soltanto, senza ricostruire
//      npm run anteprima -- --build  ricostruisce soltanto
import { spawnSync } from "node:child_process";
import { createServer } from "node:http";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { extname, join, normalize, sep } from "node:path";

const RADICE = join(import.meta.dirname, "..");
const USCITA = join(RADICE, "anteprima");
const VERSIONI = ["corsivo", "emblema"];

if (!process.argv.includes("--serve")) {
  rmSync(USCITA, { recursive: true, force: true });
  mkdirSync(USCITA);
  for (const v of VERSIONI) {
    console.log(`\n· build versione ${v}`);
    // PREFISSO: percorso in cui sarà pubblicata l'anteprima (es. "/la-cantera" su GitHub Pages)
    const prefisso = (process.env.PREFISSO || "").replace(/\/$/, "");
    const env = { ...process.env, NEXT_PUBLIC_VERSIONE: v, BASE_PATH: `${prefisso}/${v}`, NEXT_TELEMETRY_DISABLED: "1" };
    const c = spawnSync("node", ["script/contenuti-cms.mjs"], { cwd: RADICE, stdio: "inherit", env });
    if (c.status !== 0) process.exit(c.status ?? 1); // CMS non leggibile: niente anteprima a metà
    const r = spawnSync("npx", ["next", "build"], { cwd: RADICE, stdio: "inherit", env, shell: true });
    if (r.status !== 0) process.exit(r.status ?? 1);
    const s = spawnSync("node", ["script/segmenti.mjs"], { cwd: RADICE, stdio: "inherit" });
    if (s.status !== 0) process.exit(s.status ?? 1);
    cpSync(join(RADICE, "out"), join(USCITA, v), { recursive: true });
  }
  // 404 alla radice (GitHub Pages e simili la servono per ogni percorso inesistente)
  cpSync(join(USCITA, "corsivo", "404.html"), join(USCITA, "404.html"));
  writeFileSync(join(USCITA, ".nojekyll"), "");
  writeFileSync(
    join(USCITA, "index.html"),
    `<!DOCTYPE html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>La Cantera · anteprima</title>
<style>body{font:16px ui-monospace,Consolas,monospace;margin:0;min-height:100svh;display:grid;place-content:center;gap:1rem;text-align:center}a{display:block;border:2px solid #000;padding:1rem 2rem;color:#000;text-decoration:none;font-weight:700}a:hover{background:#000;color:#fff}</style>
<h1 style="font-size:18px">La Cantera · anteprima del sito, non pubblico</h1>
<a href="corsivo/">versione logo corsivo</a><a href="emblema/">versione emblema (come la prima)</a></html>`,
  );
}

const TIPI = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml", ".ico": "image/x-icon",
};
// Intestazioni di sicurezza che il servizio di hosting dovrà replicare (vedi README).
const SICUREZZA = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

if (process.argv.includes("--build")) process.exit(0);
const porta = Number(process.env.PORTA || 3000);
createServer((req, res) => {
  let url;
  try {
    url = decodeURIComponent((req.url || "/").split("?")[0]);
  } catch {
    return res.writeHead(400).end();
  }
  let file = normalize(join(USCITA, url));
  if (file !== USCITA && !file.startsWith(USCITA + sep)) return res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  let stato = 200;
  if (!existsSync(file)) {
    const v = VERSIONI.find((x) => url.startsWith(`/${x}/`));
    file = join(USCITA, v ?? "corsivo", "404.html");
    stato = 404;
  }
  try {
    const corpo = readFileSync(file);
    res.writeHead(stato, { "Content-Type": TIPI[extname(file)] || "application/octet-stream", ...SICUREZZA });
    res.end(corpo);
  } catch {
    res.writeHead(503).end("anteprima in ricostruzione");
  }
}).listen(porta, () => console.log(`\nanteprima: http://localhost:${porta}/  (corsivo: /corsivo/, emblema: /emblema/)`));
