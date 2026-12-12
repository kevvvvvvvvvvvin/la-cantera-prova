"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Evento } from "@/contenuti/tipi";
import { dataEstesa, oggiACesena } from "@/lib/date";

/**
 * Prossime serate, dal CMS. Come per gli avvisi, il browser toglie quelle passate
 * anche senza un nuovo build. Senza serate in calendario mostra un rimando a Instagram.
 */
export function Eventi({ voci, oggiAlBuild, instagram }: { voci: Evento[]; oggiAlBuild: string; instagram: string }) {
  const [oggi, setOggi] = useState(oggiAlBuild);
  useEffect(() => setOggi(oggiACesena()), []);
  const prossimi = voci.filter((e) => e.data >= oggi).sort((a, b) => (a.data + (a.ora ?? "")).localeCompare(b.data + (b.ora ?? "")));
  if (!prossimi.length) {
    return (
      <p className="nota" style={{ textAlign: "left" }}>
        il calendario delle prossime serate esce su{" "}
        <a href={instagram} target="_blank" rel="noopener noreferrer">
          instagram<span className="vh"> (si apre in una nuova scheda)</span>
        </a>
        .
      </p>
    );
  }
  return (
    <ul className="eventi">
      {prossimi.map((e) => (
        <li key={e.data + e.titolo}>
          <p className="quando">
            <time dateTime={e.ora ? `${e.data}T${e.ora}` : e.data}>
              {dataEstesa(e.data)}
              {e.ora && `, ${e.ora}`}
            </time>
            {e.tipo && <span> · {e.tipo}</span>}
          </p>
          <h3>{e.titolo}</h3>
          {e.descrizione && <p>{e.descrizione}</p>}
          {e.prenotabile && (
            <Link className="btn vuoto" href="/prenota/" data-traccia="clic_prenota" data-punto="evento">
              prenota per questa sera
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
