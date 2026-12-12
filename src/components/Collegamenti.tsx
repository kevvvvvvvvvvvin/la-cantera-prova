import type { ReactNode } from "react";
import { locale } from "@/contenuti";

/** Link esterno: nuova scheda (annunciata ai lettori di schermo), senza passare il riferimento della pagina. */
export function Esterno({ href, className, children, avviso = " (si apre in una nuova scheda)" }: { href: string; className?: string; children: ReactNode; avviso?: string }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      {avviso && <span className="vh">{avviso}</span>}
    </a>
  );
}

/** Apre il modulo ufficiale di prenotazione Pienissimo. */
export function LinkPrenota({ className = "btn", children = "apri la prenotazione" }: { className?: string; children?: ReactNode }) {
  return (
    <Esterno href={locale.prenota} className={className} avviso=" (si apre il modulo di prenotazione in una nuova scheda)">
      {children}
    </Esterno>
  );
}

export function LinkTelefono({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <a href={`tel:${locale.telefono}`} className={className}>
      {children ?? locale.telefonoTesto}
    </a>
  );
}

export function LinkMappa({ children = "indicazioni" }: { children?: ReactNode }) {
  return <Esterno href={locale.maps}>{children}</Esterno>;
}
