import type { NextConfig } from "next";

/**
 * Export statico: il sito è fatto di sole pagine HTML, CSS e poco JavaScript.
 * Nessun server da mantenere, nessun dato personale raccolto dal sito.
 * BASE_PATH serve solo all'anteprima locale con le due versioni affiancate.
 */
const basePath = process.env.BASE_PATH || "";

// Build per la pubblicazione (PUBBLICAZIONE=1): senza dominio vero si ferma, perché
// canonical, sitemap, robots e dati strutturati userebbero il segnaposto.
if (process.env.PUBBLICAZIONE === "1" && !process.env.NEXT_PUBLIC_SITO_URL) {
  throw new Error("Manca NEXT_PUBLIC_SITO_URL: imposta il dominio del sito prima del build di pubblicazione.");
}

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  distDir: process.env.DIST_DIR || ".next",
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
