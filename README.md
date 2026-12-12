# La Cantera · sito

Il sito ufficiale di La Cantera, bistrot e cocktail bar in piazza Mario Guidazzi 5 a Cesena. È la fase 07 (sviluppo), costruita sulla direzione A "il menu" approvata, in due versioni del marchio.

## Avvio

Serve Node 20.9 o superiore.

```
npm install
npm run dev            # sviluppo, versione logo corsivo, http://localhost:3000
npm run dev:emblema    # sviluppo, versione emblema, http://localhost:3001
npm run anteprima      # costruisce le due versioni e le serve affiancate su http://localhost:3000
npm run controlla      # controllo dei tipi TypeScript
```

`npm run build` produce il sito statico in `out/`, pronto per qualsiasi hosting statico. La versione si sceglie con `npm run build:corsivo` o `npm run build:emblema`.

## Le due versioni

| Versione | Testata | Copertina della home | Piè di pagina |
|---|---|---|---|
| `corsivo` (predefinita) | logo corsivo con la stella | logo completo grande, poi "da pranzare / da cenare" | logo completo |
| `emblema` | "la cantera" in testo | "la cantera" · emblema · "da pranzare / da cenare", come la copertina del menu | omino |

La scelta passa dalla variabile `NEXT_PUBLIC_VERSIONE` al momento del build (`src/lib/sito.ts`). Le differenze stanno in tre componenti: `Marchio`, `Copertina` e `Piede`. Tutto il resto è comune. Quando la proprietà sceglie la versione definitiva, si toglie l'altra da questi tre file.

## Struttura

```
src/
  app/            pagine (App Router): home, menu, bar, serate, noi, prenota, dove, privacy, cookie, 404
                  più robots.txt, sitemap.xml e icone
  components/     componenti riutilizzabili (testata, piè di pagina, copertina, immagini, stato orario)
  contenuti/      contenuti tipizzati: dati del locale, menu, dimensioni delle immagini
                  (la forma dei futuri documenti del CMS, fase 09)
  lib/            impostazioni, SEO e dati strutturati, script dello stato orario
  stili/          cantera.css (design system, fonte unica) e pagine.css (composizioni)
public/img/       disegni (PNG neri su trasparente) e foto (WebP, più una versione da 640 px)
script/           anteprima locale, cambio versione, file di precaricamento
```

## Scelte tecniche

- **Next.js 16, React 19, TypeScript, export statico.** Le pagine sono HTML già pronto: niente server da mantenere e da proteggere, risposta veloce da qualsiasi CDN. Le versioni sono bloccate e pubblicate da almeno due settimane, come da regola del progetto.
- **Niente Tailwind.** Il design system approvato è già un file CSS di token e componenti (`cantera.css`): con Tailwind i token andrebbero duplicati in due posti. È una dipendenza in meno (principio 15).
- **GSAP, Motion e Lenis non sono installati.** Il movimento è il lavoro della fase 08. Oggi ci sono solo il tremolio dei disegni in CSS e la dissolvenza tra le pagine, ed entrambi si spengono con "riduci movimento".
- **Font.** Martian Mono (SIL OFL) arriva da `next/font`: viene scaricato al build e servito dal sito, con gli assi di peso e larghezza. Il browser del visitatore non fa nessuna richiesta a Google. Se la proprietà acquista ABC Walter Neue Mono, basta il file: il token `--font` lo mette già al primo posto.
- **Stato orario senza salti.** "Da pranzare / da cenare", "oggi aperti fino alle…" e la giornata di oggi negli orari dipendono dall'ora di chi visita. Uno script di poche righe in `<head>` (`src/lib/script-stato.ts`) imposta degli attributi su `<html>` prima che la pagina venga disegnata. Il CSS mostra la variante giusta, che è già nell'HTML. Senza JavaScript valgono la cena e la vista a pagine, e la frase sull'orario di chiusura non compare.
- **Immagini.** Le dimensioni reali sono in `contenuti/immagini.ts`, così l'impaginazione non salta. Le foto hanno anche una versione da 640 px per i telefoni (`srcset`) e si caricano in differita, tranne quella principale.
- **Prenotazioni.** Solo con il link al modulo ufficiale Pienissimo, in una nuova scheda (`LinkPrenota`).
- **Dati strutturati** schema.org `Restaurant`, con soli dati verificati.

## Da fare per la pubblicazione (fase 12, con autorizzazione)

- Il dominio è da confermare. Va impostato `NEXT_PUBLIC_SITO_URL`, che oggi vale un segnaposto, per i link canonici, la sitemap e i dati strutturati. Il build di pubblicazione si lancia con `PUBBLICAZIONE=1`: senza dominio si ferma con un errore.
- Intestazioni di sicurezza sull'hosting: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy`, HSTS e una Content-Security-Policy. La CSP va progettata e collaudata sull'hosting: Next.js inserisce in ogni pagina altri script inline oltre a quello di stato, quindi non basta l'hash di uno solo. La proposta è in tests/fase-09/revisione/REVISIONE.md. L'anteprima locale le applica già, tranne CSP e HSTS.
- Il 404: l'hosting deve servire `404.html` per le pagine che non esistono.

## Contenuti da confermare

I contenuti marcati "da confermare" nelle pagine sono lacune reali e non vanno riempite con contenuti inventati: carta del bar, calendario delle serate, email, ragione sociale e partita IVA, allergeni, carta dei dolci attuale, testo "perché cantera". L'elenco completo è in `PROJECT.md`.
