import { Testa } from "@/components/Testa";

export const metadata = { title: "Privacy", description: "Informativa privacy del sito di La Cantera, Cesena.", robots: { index: false } };

export default function Privacy() {
  return (
    <>
      <Testa titolo="privacy" />
      <section className="colonna">
        <p className="manca">
          informativa da redigere con un consulente: titolare del trattamento, dati raccolti (nessuno dal sito, la prenotazione
          avviene sul modulo di pienissimo), cookie e strumenti di misura, solo dopo il consenso, diritti dell&apos;interessato,
          contatti.
        </p>
      </section>
    </>
  );
}
