import carta from "@/contenuti/vini.json";

export function CartaVini({ Titolo = "h3" }: { Titolo?: "h2" | "h3" }) {
  return (
    <details className="archivio-mostre" id="canta-dei-vini">
      <summary className="btn vuoto">
        <span className="apri">canta dei vini</span>
        <span className="chiudi">nascondi la canta dei vini</span>
      </summary>
      <nav className="comandi" style={{ marginTop: "var(--s5)" }} aria-label="sezioni della carta vini">
        <ul className="indice">
          {carta.map(({ id }) => (
            <li key={id}><a href={`#vini-${id}`}>{id}</a></li>
          ))}
        </ul>
      </nav>

      {carta.map(({ id, vini }) => (
        <section className="blocco" id={`vini-${id}`} key={id} aria-labelledby={`h-vini-${id}`}>
          <Titolo className="tit" id={`h-vini-${id}`}>{id}</Titolo>
          <ul className="piatti">
            {vini.map(({ nome, dettagli, prezzo }) => (
              <li key={nome}>
                <p>{nome}</p>
                <p className="ingredienti">{dettagli}</p>
                <p className="prezzo"><span className="vh">euro </span>{prezzo}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </details>
  );
}
