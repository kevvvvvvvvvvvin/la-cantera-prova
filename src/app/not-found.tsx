import Link from "next/link";
import { Poltrona } from "@/components/Sequenza";

export const metadata = { title: "Pagina non trovata", robots: { index: false } };

export default function NonTrovata() {
  return (
    <section className="colonna testa">
      <Poltrona etichetta="Un omino in poltrona, accanto alla lampada, che si è fatto tardi" style={{ width: "min(16rem, 70%)", margin: "0 auto var(--s6)" }} />
      <h1 className="tit pagina">questa pagina non c&apos;è</h1>
      <p>forse si è fatto tardi anche per lei.</p>
      <p className="azioni" style={{ marginTop: "var(--s6)" }}>
        <Link className="btn" href="/">torna alla home</Link>
        <Link className="btn vuoto" href="/menu/">il menu</Link>
        <Link className="btn vuoto" href="/prenota/">prenota</Link>
      </p>
    </section>
  );
}
