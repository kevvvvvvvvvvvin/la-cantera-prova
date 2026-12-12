"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { PAGINE, stessoPercorso } from "@/lib/sito";
import { Marchio } from "./Marchio";

/**
 * Testata fissa: marchio, navigazione (desktop), prenota, sommario (mobile).
 * Il sommario è un <details>: funziona anche senza JavaScript; qui si chiude
 * da solo al cambio di pagina, con Esc e toccando fuori.
 */
export function Testata() {
  const percorso = usePathname();
  const sommario = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (sommario.current) sommario.current.open = false;
  }, [percorso]);

  useEffect(() => {
    const d = sommario.current;
    if (!d) return;
    const tasto = (e: KeyboardEvent) => {
      if (e.key === "Escape" && d.open) {
        d.open = false;
        d.querySelector("summary")?.focus();
      }
    };
    const fuori = (e: PointerEvent) => {
      if (d.open && !d.contains(e.target as Node)) d.open = false;
    };
    document.addEventListener("keydown", tasto);
    document.addEventListener("pointerdown", fuori);
    return () => {
      document.removeEventListener("keydown", tasto);
      document.removeEventListener("pointerdown", fuori);
    };
  }, []);

  /** Chiude il sommario anche toccando la pagina in cui si è già. */
  const chiudi = () => {
    if (sommario.current) sommario.current.open = false;
  };

  const corrente = (href: string) => (stessoPercorso(percorso, href) ? "page" : undefined);

  return (
    <header className="testata">
      <div className="riga">
        <Marchio />
        <nav className="nav-principale" aria-label="principale">
          <ul>
            {PAGINE.filter((p) => p.nome !== "home" && p.nome !== "prenota").map((p) => (
              <li key={p.href}>
                <Link href={p.href} aria-current={corrente(p.href)}>
                  {p.nome}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link className="btn" href="/prenota/">
          prenota un tavolo
        </Link>
        <details className="sommario" ref={sommario}>
          <summary>sommario</summary>
          <ol aria-label="sommario">
              {PAGINE.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} aria-current={corrente(p.href)} onClick={chiudi}>
                    {p.n} · {p.nome}
                  </Link>
                </li>
              ))}
            </ol>
        </details>
      </div>
    </header>
  );
}
