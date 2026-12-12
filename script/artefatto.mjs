// Copia statica dell'anteprima, da pubblicare come anteprima privata su claude.ai.
// Parte da anteprima/ (npm run anteprima -- --build) e produce artefatto/:
// pagine HTML piatte con percorsi relativi, senza il JavaScript di Next
// (l'anteprima di claude.ai non lo farebbe girare con percorsi assoluti).
// Restano lo script di stato in <head>, i dati strutturati e un piccolo script
// (anteprima.js) per i comandi del menu, il sommario e "ferma i disegni".
// Uso: node script/artefatto.mjs
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RADICE = join(import.meta.dirname, "..");
const SORGENTE = join(RADICE, "anteprima");
const USCITA = join(RADICE, "artefatto");
const VERSIONI = ["corsivo", "emblema"];
const PAGINE = { "": "index", "menu/": "menu", "bar/": "bar", "serate/": "serate", "noi/": "noi", "prenota/": "prenota", "dove/": "dove", "privacy/": "privacy", "cookie/": "cookie" };

if (!existsSync(join(SORGENTE, "corsivo"))) {
  console.error("manca anteprima/: esegui prima npm run anteprima -- --build");
  process.exit(1);
}
rmSync(USCITA, { recursive: true, force: true });
mkdirSync(USCITA);
cpSync(join(SORGENTE, "corsivo", "img"), join(USCITA, "img"), { recursive: true });
cpSync(join(SORGENTE, "corsivo", "video"), join(USCITA, "video"), { recursive: true });
cpSync(join(SORGENTE, "corsivo", "icon.png"), join(USCITA, "icon.png"));

for (const v of VERSIONI) {
  const dir = join(USCITA, v);
  mkdirSync(join(dir, "static"), { recursive: true });
  for (const sotto of ["chunks", "media"]) {
    const da = join(SORGENTE, v, "_next", "static", sotto);
    mkdirSync(join(dir, "static", sotto), { recursive: true });
    for (const f of readdirSync(da).filter((f) => /\.(css|woff2)$/.test(f))) cpSync(join(da, f), join(dir, "static", sotto, f));
  }
  const file = { ...Object.fromEntries(Object.entries(PAGINE).map(([p, n]) => [join(p, "index.html"), n])), "404.html": "404" };
  for (const [sorgente, nome] of Object.entries(file)) {
    let h = readFileSync(join(SORGENTE, v, sorgente), "utf8");
    const b = `/${v}/`;
    // script: si tengono solo lo stato in <head> e i dati strutturati
    h = h.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, (s) =>
      !s.includes("__next_f") && (s.includes('type="application/ld+json"') || s.includes("var r=document.documentElement")) ? s : "",
    );
    h = h.replace(/<link[^>]+rel="(?:preload|modulepreload)"[^>]+as="script"[^>]*>/g, "");
    h = h.replace(/<link[^>]+as="script"[^>]+rel="(?:preload|modulepreload)"[^>]*>/g, "");
    // percorsi
    h = h.split(`${b}_next/static/`).join("static/");
    h = h.split(`${b}img/`).join("../img/");
    h = h.split(`${b}video/`).join("../video/");
    h = h.replace(new RegExp(`${b}(?:apple-)?icon\\.png\\?[^"]*`, "g"), "../icon.png");
    for (const [p, n] of Object.entries(PAGINE)) h = h.split(`href="${b}${p}"`).join(`href="${n}.html"`);
    h = h.replace("</body>", '<script src="../anteprima.js"></script></body>');
    writeFileSync(join(dir, `${nome}.html`), h);
  }
}

writeFileSync(
  join(USCITA, "anteprima.js"),
  `// Comandi dell'anteprima statica (sul sito vero li gestisce React).
(function(){
  var r=document.documentElement;
  var rid=matchMedia('(prefers-reduced-motion: reduce)').matches,vd=[].slice.call(document.querySelectorAll('video.video-loop'));
  function agg(v){if(v._vis&&!rid&&!r.classList.contains('fermo')){v.play().catch(function(){})}else v.pause()}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;v._vis=e.isIntersecting;if(v._vis&&v.preload==='none')v.preload='auto';agg(v)})},{rootMargin:'200px 0px'});vd.forEach(function(v){io.observe(v)})}
  function gruppo(nome,fn){var g=document.querySelector('[role=group][aria-label="'+nome+'"]');if(!g)return;var b=g.querySelectorAll('button');
    function segna(i){b.forEach(function(x,j){x.setAttribute('aria-pressed',String(i===j))})}
    b.forEach(function(x,i){x.addEventListener('click',function(){fn(i);segna(i)})});return segna}
  var s=gruppo('servizio',function(i){r.dataset.servizio=i?'c':'p'});if(s)s(r.dataset.servizio==='p'?0:1);
  var v=gruppo('vista del menu',function(i){if(i)r.dataset.vista='elenco';else delete r.dataset.vista});if(v)v(r.dataset.vista==='elenco'?1:0);
  var f=document.querySelector('.ferma');if(f){f.setAttribute('aria-pressed',String(r.classList.contains('fermo')));f.addEventListener('click',function(){var on=!r.classList.contains('fermo');r.classList.toggle('fermo',on);f.setAttribute('aria-pressed',String(on));vd.forEach(agg)})}
  var d=document.querySelector('.sommario');if(d){document.addEventListener('keydown',function(e){if(e.key==='Escape')d.open=false})}
})();
`,
);

writeFileSync(
  join(USCITA, "index.html"),
  `<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>La Cantera · il sito</title>
<meta name="claude:search" content="Anteprima del sito di un bistrot e cocktail bar di Cesena, in bianco e nero come il menu cartaceo, in due versioni del marchio: logo corsivo ed emblema. Si sceglie una versione e si naviga tra home, menu, bar, serate, chi siamo, prenotazione e contatti.">
<style>body{font:16px/1.5 ui-monospace,Consolas,monospace;margin:0;min-height:100svh;display:grid;place-content:center;gap:1rem;padding:2rem;text-align:center;background:#fff;color:#000}h1{font-size:18px;margin:0 0 .5rem}p{margin:0 0 1rem;font-size:13px;max-width:34rem}a{display:block;border:2px solid #000;padding:1rem 2rem;color:#000;text-decoration:none;font-weight:700}a:hover{background:#000;color:#fff}</style></head>
<body><h1>La Cantera · il sito (fase 09 in corso)</h1>
<p>copia statica del sito in sviluppo: le pagine e le animazioni sono quelle vere, la navigazione ricarica la pagina.</p>
<a href="corsivo/index.html">versione logo corsivo</a><a href="emblema/index.html">versione emblema (come la prima)</a></body></html>
`,
);
console.log("artefatto pronto in", USCITA);
