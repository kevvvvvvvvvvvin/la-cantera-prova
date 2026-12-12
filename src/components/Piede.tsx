"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locale } from "@/contenuti";
import { PAGINE, VERSIONE, asset, stessoPercorso } from "@/lib/sito";
import { Esterno, LinkTelefono } from "./Collegamenti";
import { Folio } from "./Folio";
import { OggiAperti } from "./Stato";
import { FermaDisegni, useDopoIlPrimo } from "./Movimento";
import { PreferenzeCookie } from "./Consenso";

/** Piè di pagina con il folio numerato della pagina, dati pratici e note legali. */
export function Piede() {
  const percorso = usePathname();
  const dopo = useDopoIlPrimo();
  const n = PAGINE.find((p) => stessoPercorso(percorso, p.href))?.n ?? "·";
  return (
    <>
      <footer className="piede">
        <Folio n={n} timbro={dopo} />
        <div className="colonna piede-g">
          {VERSIONE === "emblema" ? (
            <img className="omino" src={asset("/img/disegni/omino.png")} alt="" width={121} height={142} />
          ) : (
            <img src={asset("/img/logo-completo.svg")} alt="" width={2400} height={852} />
          )}
          <div>
            <p>
              {locale.indirizzo.via.toLowerCase()}, {locale.indirizzo.citta.toLowerCase()}
              <br />
              tra il teatro bonci e il teatro verdi
            </p>
            <p>
              <OggiAperti />
            </p>
            <p>
              <LinkTelefono /> · <Esterno href={locale.instagram}>instagram</Esterno>
            </p>
          </div>
          <div>
            <p>
              <Link href="/privacy/">privacy</Link> · <Link href="/cookie/">cookie</Link>
            </p>
            <p className="piccolo">p. iva {locale.partitaIva}</p>
            <p><FermaDisegni /> <PreferenzeCookie /></p>
          </div>
        </div>
      </footer>
      <div className="barra-prenota">
        <Link className="btn" href="/prenota/">
          prenota un tavolo
        </Link>
        <LinkTelefono className="btn vuoto">chiama</LinkTelefono>
      </div>
    </>
  );
}
