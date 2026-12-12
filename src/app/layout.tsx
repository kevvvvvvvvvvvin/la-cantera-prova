import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Martian_Mono } from "next/font/google";
import { Testata } from "@/components/Testata";
import { Piede } from "@/components/Piede";
import { comunicazioni, URL_SITO } from "@/contenuti";
import { Avvisi } from "@/components/Avvisi";
import { Consenso } from "@/components/Consenso";
import { GSC_VERIFICA, SITO_DI_PROVA } from "@/lib/misure";
import { oggiACesena } from "@/lib/date";
import { datiStrutturati } from "@/lib/seo";
import { SCRIPT_STATO } from "@/lib/script-stato";
import "@/stili/cantera.css";
import "@/stili/pagine.css";
import "@/stili/movimento.css";
import { DisegniVisibili, Transizione } from "@/components/Movimento";

/**
 * Martian Mono (SIL OFL 1.1), sostituto gratuito di ABC Walter Neue Mono (DECISIONS n. 25).
 * next/font scarica il file al build e lo serve dal sito: nessuna richiesta a Google
 * dal browser del visitatore. Assi: peso e larghezza (wdth), usati dal design system.
 */
const martian = Martian_Mono({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-martian",
});

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITO),
  title: { default: "La Cantera · bistrot e cocktail bar a Cesena", template: "%s · La Cantera, Cesena" },
  description:
    "Bistrot e cocktail bar in piazza Mario Guidazzi a Cesena, tra il teatro Bonci e il teatro Verdi. Pranzo, aperitivo, cena e dopo teatro.",
  formatDetection: { telephone: false },
  // sito di prova: fuori dai motori di ricerca
  ...(SITO_DI_PROVA ? { robots: { index: false, follow: false } } : {}),
  // verifica di Google Search Console con meta tag (solo se configurata)
  ...(GSC_VERIFICA ? { verification: { google: GSC_VERIFICA } } : {}),
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="it" className={martian.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_STATO }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(datiStrutturati()).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <a className="vh salta" href="#contenuto">
          vai al contenuto
        </a>
        <Testata />
        <Avvisi voci={comunicazioni} oggiAlBuild={oggiACesena()} />
        <main id="contenuto">
          <Transizione>{children}</Transizione>
        </main>
        <DisegniVisibili />
        <Consenso />
        <Piede />
      </body>
    </html>
  );
}
