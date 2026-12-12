import { locale } from "@/contenuti";

/**
 * Script eseguito in <head> prima del disegno della pagina.
 * Calcola lo stato del locale sull'ora di Cesena (Europe/Rome), non su quella del
 * visitatore, e lo scrive come attributi di <html>; il CSS mostra la variante giusta,
 * già presente nell'HTML (niente salti di impaginazione, niente differenze di idratazione).
 *
 * - data-fascia: riga degli orari del giorno di servizio. Dopo mezzanotte, finché il
 *   locale del giorno prima è ancora aperto, vale il giorno prima (DECISIONS n. 28).
 * - data-ora: "aperto" (si mostra "oggi aperti fino alle…"), "prima" (non ancora
 *   aperto: "oggi apriamo alle…"), "chiuso" (la frase non compare).
 * - data-servizio: "p" se il giorno di servizio ha il pranzo ed è prima delle 16:00,
 *   altrimenti "c". La domenica (apertura alle 17:00) è sempre cena.
 * - data-vista: vista del menu scelta in precedenza (pagine o elenco).
 * - classe "js": i comandi che richiedono JavaScript si mostrano solo con questa.
 * - classe "prima-visita": solo alla prima pagina della sessione, tolta a fine firma
 *   (o dopo 10 s se la pagina non è la home);
 *   attiva la firma scritta a penna (stili/movimento.css).
 * - classe "fermo": chi visita ha fermato i disegni (scelta ricordata).
 * - classe "caricata" sulle immagini, all'evento load o error: la firma aspetta
 *   l'immagine di copertina e i disegni in caricamento differito sfumano.
 */

const minuti = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Per ogni giorno (0 = domenica): [fascia, apertura, chiusura] in minuti; chiusura oltre 1440 = dopo mezzanotte. */
export const GIORNI = Array.from({ length: 7 }, (_, g) => {
  const f = locale.orari.findIndex((o) => (o.numeri as readonly number[]).includes(g));
  // giorno di chiusura (dal CMS): apertura e chiusura a 0, lo stato risulta "chiuso"
  if (locale.orari[f].orario === "chiuso") return [f, 0, 0] as const;
  const [apre, chiude] = locale.orari[f].orario.split(" – ").map(minuti);
  return [f, apre, chiude <= apre ? chiude + 1440 : chiude] as const;
});

/** Pranzo fino alle 16:00, solo nei giorni che aprono entro le 12:00. */
export const FINE_PRANZO = 16 * 60;

/**
 * Logica dello stato, scritta una volta sola come testo JavaScript: la usa lo script
 * in <head> e la usa la funzione stato() qui sotto (test). G = GIORNI, P = FINE_PRANZO.
 * g = giorno della settimana (0 domenica), m = minuti dell'ora di Cesena.
 */
const LOGICA = `function(g,m){
  var ieri=G[(g+6)%7];
  if(m+1440<ieri[2])return{fascia:ieri[0],ora:"aperto",servizio:"c"};
  var oggi=G[g];
  var servizio=oggi[1]<=720&&m>=300&&m<P?"p":"c";
  var ora=m<oggi[1]?"prima":m<oggi[2]?"aperto":"chiuso";
  return{fascia:oggi[0],ora:ora,servizio:servizio};
}`;

export type Stato = { fascia: number; ora: "aperto" | "prima" | "chiuso"; servizio: "p" | "c" };

/** Stessa logica dello script, per i test. */
export const stato = new Function("G", "P", "return " + LOGICA)(GIORNI, FINE_PRANZO) as (g: number, m: number) => Stato;

export const SCRIPT_STATO = `(function(){var r=document.documentElement;r.classList.add("js");var c=function(e){var t=e.target;if(t&&t.tagName==="IMG")t.classList.add("caricata")};document.addEventListener("load",c,true);document.addEventListener("error",c,true);try{if(!sessionStorage.getItem("cantera-visita")){sessionStorage.setItem("cantera-visita","1");r.classList.add("prima-visita");var fine=function(){r.classList.remove("prima-visita")};document.addEventListener("animationend",function(e){if(e.animationName==="scrivi")setTimeout(function(){var a=document.getAnimations?document.getAnimations():[];for(var i=0;i<a.length;i++)if(a[i].animationName==="scrivi"&&a[i].playState!=="finished")return;fine()},50)});setTimeout(fine,10000)}if(localStorage.getItem("cantera-disegni")==="fermi")r.classList.add("fermo")}catch(e){}try{var G=${JSON.stringify(GIORNI)},P=${FINE_PRANZO},s=${LOGICA.replace(/\s*\n\s*/g, "")},f=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Rome",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()),v={};f.forEach(function(x){v[x.type]=x.value});var y=s(["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(v.weekday),(+v.hour)*60+(+v.minute));r.dataset.fascia=String(y.fascia);r.dataset.ora=y.ora;r.dataset.servizio=y.servizio;if(localStorage.getItem("cantera-vista")==="elenco")r.dataset.vista="elenco"}catch(e){}})();`;
