import type { Metadata } from "next";
import { locale, URL_SITO } from "@/contenuti";
import type { Evento, Piatto, SezioneMenu } from "@/contenuti/tipi";
import { scostamentoCesena } from "@/lib/date";

/** Metadati comuni di una pagina: titolo, descrizione, URL canonico, anteprima social. */
export function metadati(titolo: string, descrizione: string, percorso: string): Metadata {
  return {
    title: titolo,
    description: descrizione,
    alternates: { canonical: percorso },
    openGraph: {
      title: titolo.includes("La Cantera") ? titolo : `${titolo} · La Cantera, Cesena`,
      description: descrizione,
      url: percorso,
      siteName: locale.nome,
      locale: "it_IT",
      type: "website",
      images: [{ url: "/img/condivisione.jpg", width: 1200, height: 630, alt: "La Cantera, Cesena" }],
    },
  };
}

/** Una serata come schema.org Event, nel locale. */
export function datiEvento(e: Evento) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.titolo,
    startDate: e.ora ? `${e.data}T${e.ora}:00${scostamentoCesena(e.data)}` : e.data,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    description: e.descrizione,
    location: {
      "@type": "Place",
      name: locale.nome,
      address: {
        "@type": "PostalAddress",
        streetAddress: locale.indirizzo.via,
        postalCode: locale.indirizzo.cap,
        addressLocality: locale.indirizzo.citta,
        addressCountry: locale.indirizzo.paese,
      },
    },
    organizer: { "@type": "Organization", name: locale.nome, url: URL_SITO },
  };
}

/** Dati strutturati schema.org Restaurant: solo dati verificati (PROJECT.md). */
export function datiStrutturati() {
  const giorni = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "BarOrPub"],
    name: locale.nome,
    url: URL_SITO,
    telephone: locale.telefono,
    vatID: `IT${locale.partitaIva}`,
    image: `${URL_SITO}/img/foto/insegna.webp`,
    acceptsReservations: locale.prenota,
    hasMenu: `${URL_SITO}/menu/`,
    hasMap: locale.maps,
    sameAs: [locale.instagram],
    address: {
      "@type": "PostalAddress",
      streetAddress: locale.indirizzo.via,
      postalCode: locale.indirizzo.cap,
      addressLocality: locale.indirizzo.citta,
      addressRegion: locale.indirizzo.provincia,
      addressCountry: locale.indirizzo.paese,
    },
    // Chiusura dopo mezzanotte: schema.org accetta closes < opens (passa al giorno dopo).
    openingHoursSpecification: locale.orari.filter((f) => f.orario !== "chiuso").map((f) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: f.numeri.map((n) => giorni[n]),
      opens: f.orario.slice(0, 5),
      closes: f.chiude === "24:00" ? "23:59" : f.chiude,
    })),
  };
}

/** Il menu come schema.org Menu: sezioni, piatti e prezzi in euro (dagli stessi dati della pagina). */
export function datiMenu(sezioni: SezioneMenu[]) {
  const voce = (p: Piatto) => ({
    "@type": "MenuItem",
    name: p.nome,
    ...(p.prezzo ? { offers: { "@type": "Offer", price: p.prezzo, priceCurrency: "EUR" } } : {}),
  });
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `Menu di ${locale.nome}`,
    url: `${URL_SITO}/menu/`,
    inLanguage: "it",
    hasMenuSection: sezioni.map((s) => ({
      "@type": "MenuSection",
      name: s.titolo,
      ...(s.servizio ? { description: s.servizio === "p" ? "solo a pranzo" : "solo a cena" } : {}),
      hasMenuItem: s.piatti.map(voce),
    })),
  };
}
