"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/sito";

/**
 * Clip del locale in riproduzione automatica: muta, in loop, in linea (anche su iPhone).
 * - Non scarica nulla finché non è vicina allo schermo (preload="none" + osservatore).
 * - Parte quando è visibile e si ferma quando esce: niente lavoro inutile.
 * - Resta ferma sulla copertina con "riduci movimento" o se chi visita ha premuto
 *   "ferma i disegni" (classe .fermo su <html>, WCAG 2.2.2).
 * In bianco e nero come le foto del sito (filtro grayscale, sul processore grafico).
 */
export function VideoLoop({ nome, etichetta, className }: { nome: string; etichetta: string; className?: string }) {
  const rif = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = rif.current;
    if (!v) return;
    const ridotto = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fermo = () => ridotto.matches || document.documentElement.classList.contains("fermo");
    let visibile = false;
    const aggiorna = () => {
      if (visibile && !fermo()) v.play().catch(() => {});
      else v.pause();
    };
    const osservatore = new IntersectionObserver(
      ([voce]) => {
        visibile = voce.isIntersecting;
        if (visibile && v.preload === "none") v.preload = "auto";
        aggiorna();
      },
      { rootMargin: "200px 0px" },
    );
    osservatore.observe(v);
    // "ferma i disegni" cambia la classe di <html>: si segue anche quella
    const classe = new MutationObserver(aggiorna);
    classe.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    ridotto.addEventListener("change", aggiorna);
    return () => {
      osservatore.disconnect();
      classe.disconnect();
      ridotto.removeEventListener("change", aggiorna);
    };
  }, []);

  return (
    <video
      ref={rif}
      className={`video-loop ${className ?? ""}`}
      src={asset(`/video/${nome}.mp4`)}
      poster={asset(`/video/${nome}-copertina.webp`)}
      muted
      loop
      playsInline
      preload="none"
      aria-label={etichetta}
      disablePictureInPicture
    />
  );
}
