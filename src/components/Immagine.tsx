import type { CSSProperties } from "react";
import { DIMENSIONI } from "@/contenuti/immagini";
import { asset } from "@/lib/sito";

interface Props {
  /** Percorso in public/, per esempio "/img/foto/polpo.webp". */
  src: string;
  /** Testo alternativo. Vuoto per le immagini decorative. */
  alt: string;
  className?: string;
  style?: CSSProperties;
  /** Larghezza mostrata, per scegliere il file giusto ("(max-width: 760px) 72vw, 30vw"). */
  sizes?: string;
  /** true solo per l'immagine principale visibile al caricamento. */
  prioritaria?: boolean;
  /** Dimensioni reali, per le foto che arrivano dal CMS (quelle locali le conosce già). */
  larghezza?: number;
  altezza?: number;
}

/**
 * Immagine con dimensioni reali (niente salti di impaginazione) e, per le foto,
 * una versione da 640 px per i telefoni. Le foto sono WebP già ottimizzati
 * con sharp. Export statico: niente ottimizzazione a richiesta. Tutte in caricamento differito
 * tranne la principale della home: le immagini caricate subito verrebbero anche
 * precaricate dal prefetch dei link, scaricando disegni di pagine non visitate.
 */
export function Immagine({ src, alt, className, style, sizes, prioritaria, larghezza, altezza }: Props) {
  const remota = /^https:\/\//.test(src);
  const [w, h] = remota ? [larghezza, altezza] : DIMENSIONI[src] ?? [undefined, undefined];
  const foto = remota || src.startsWith("/img/foto/");
  // Foto del CMS: il CDN di Sanity ridimensiona e converte in WebP su richiesta (parametri w, fm, q).
  const srcSet = remota
    ? `${src}?w=640&fm=webp&q=75 640w, ${src}?w=1200&fm=webp&q=75 1200w`
    : foto
      ? `${asset(src.replace(".webp", "-640.webp"))} 640w, ${asset(src)} ${w}w`
      : undefined;
  return (
    <img
      src={remota ? `${src}?w=1200&fm=webp&q=75` : asset(src)}
      srcSet={srcSet}
      sizes={foto ? sizes ?? "(max-width: 760px) 100vw, 50vw" : undefined}
      alt={alt}
      width={w}
      height={h}
      className={className}
      style={style}
      loading={prioritaria ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={prioritaria ? "high" : undefined}
      aria-hidden={alt === "" ? true : undefined}
    />
  );
}
