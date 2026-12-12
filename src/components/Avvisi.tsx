"use client";

import { useEffect, useState } from "react";
import type { Comunicazione } from "@/contenuti/tipi";
import { nelPeriodo, oggiACesena } from "@/lib/date";

/**
 * Comunicazioni della proprietà (chiusure, ferie, serate speciali) in cima a ogni pagina.
 * Il build le include se valide quel giorno; nel browser si ricontrolla la data di Cesena,
 * così un avviso scaduto sparisce anche se il sito non è stato ricostruito.
 */
export function Avvisi({ voci, oggiAlBuild }: { voci: Comunicazione[]; oggiAlBuild: string }) {
  const [oggi, setOggi] = useState(oggiAlBuild);
  useEffect(() => setOggi(oggiACesena()), []);
  const visibili = voci.filter((v) => nelPeriodo(oggi, v.dal, v.al));
  if (!visibili.length) return null;
  return (
    <div className="avvisi" role="region" aria-label="comunicazioni">
      {visibili.map((v) => (
        <p key={v.testo}>{v.link ? <a href={v.link}>{v.testo}</a> : v.testo}</p>
      ))}
    </div>
  );
}
