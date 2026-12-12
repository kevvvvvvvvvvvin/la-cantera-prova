# Pubblicazione di prova su GitHub Pages

Serve per vedere il sito online, da qualsiasi telefono, con le due versioni affiancate: logo corsivo ed emblema. **Non è il sito definitivo.** Chiede ai motori di ricerca di non indicizzarlo: ogni pagina ha il tag noindex. Non usa il dominio del locale e non ha statistiche né CMS collegati.

Tempo: circa 10 minuti la prima volta, poi la pubblicazione è automatica.

## Prima di iniziare

- **Account GitHub.** Serve un account, possibilmente intestato al locale o a chi ne gestisce il sito: https://github.com/signup. Lo crei tu: non lo crea lo studio.
- **Repository pubblico.** Con il piano gratuito GitHub Pages funziona solo con un repository **pubblico**. Codice, foto, video e testi del sito saranno quindi visibili a chiunque apra il repository.
  - È materiale che il sito mostra comunque, ma decidi tu se va bene.
  - Per un repository privato con Pages serve un piano a pagamento di GitHub: da verificare sulla pagina dei prezzi.
- **Solo per la prova.** Le condizioni di GitHub non consentono di usare Pages come hosting gratuito per un'attività commerciale. Per il sito definitivo si userà un hosting adatto (fase 12, con tua autorizzazione).

## Passo 1 · Crea il repository

1. Su GitHub: in alto a destra **+** → **New repository**.
2. Nome: `la-cantera-prova` (consigliato). Il sito sarà su `https://<tuo-utente>.github.io/la-cantera-prova/`.
3. Visibilità: **Public**. Non aggiungere README, .gitignore o licenza.
4. **Create repository**.

## Passo 2 · Carica i file

**Strada A, dal browser** (nessun programma da installare):

GitHub accetta circa 100 file per volta dal browser, quindi si carica in **due volte**.

1. Estrai lo zip `la-cantera-github-prova.zip` e apri la cartella `la-cantera-github-prova`.
2. Su Windows, se non vedi la cartella `.github`, in Esplora file attiva **Visualizza → Elementi nascosti**.
3. **Prima volta.** Nella pagina del repository premi **uploading an existing file**. Trascina **tutto tranne la cartella `public`**: deve esserci anche `.github`. Poi **Commit changes**.
4. **Seconda volta.** **Add file → Upload files**, trascina la cartella **`public`**, poi **Commit changes**.
5. **Controllo.** Nella pagina del repository devono comparire le cartelle `.github`, `public`, `script` e `src`. Se manca `.github`, caricala da sola.

Più comodo, se preferisci: **GitHub Desktop** (https://desktop.github.com) carica tutto in una volta.

**Strada B, con Git** (se è installato):

```
cd la-cantera-github-prova
git init -b main
git add -A
git commit -m "Sito La Cantera, anteprima"
git remote add origin https://github.com/<tuo-utente>/la-cantera-prova.git
git push -u origin main
```

## Passo 3 · Attiva Pages

1. Nel repository: **Settings → Pages**.
2. **Build and deployment → Source: GitHub Actions**.

## Passo 4 · Aspetta la pubblicazione

1. Scheda **Actions**: il lavoro "Anteprima su GitHub Pages" parte da solo e dura 3–5 minuti.
2. Se era partito prima del passo 3 ed è fallito, aprilo e premi **Re-run all jobs**.
3. Quando la spunta è verde, il sito è su `https://<tuo-utente>.github.io/la-cantera-prova/`. Il link è anche in **Settings → Pages**.

## Cosa controllare

- La pagina iniziale con le due versioni, poi tutte le pagine, su telefono e computer.
- Il pulsante **prenota** apre il modulo vero di Pienissimo: per provarlo non serve completare una prenotazione.
- I video partono quando arrivano sullo schermo; "ferma il movimento" in fondo alla pagina li ferma.

## Aggiornare o togliere la prova

- **Aggiornare:** ricarica i file modificati con la strada A o B. La pubblicazione riparte da sola.
- **Togliere il sito:** **Settings → Pages → Unpublish site**, oppure cancella il repository (**Settings → Danger zone**).

## Se qualcosa non va

- Lavoro rosso in **Actions**: aprilo, copia le ultime righe dell'errore e mandale allo studio.
- Pagina senza stile o immagini: controlla che il nome del repository coincida con l'indirizzo che stai aprendo.
