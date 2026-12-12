import type { CSSProperties } from "react";
import { asset } from "@/lib/sito";

/**
 * L'omino in poltrona: quattro pose estratte dall'animazione del locale (video v3),
 * riprodotte in stop motion con i tempi originali (stili/movimento.css).
 */
export function Poltrona({ etichetta, style }: { etichetta: string; style?: CSSProperties }) {
  return (
    <span
      className="sequenza"
      role="img"
      aria-label={etichetta}
      style={{ backgroundImage: `url(${asset("/img/disegni/poltrona-sequenza.png")})`, ...style }}
    />
  );
}
