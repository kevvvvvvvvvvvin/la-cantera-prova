import { Testa } from "@/components/Testa";
import { CartaVini } from "@/components/CartaVini";
import { metadati } from "@/lib/seo";

export const metadata = metadati(
  "La carta vini",
  "Bolle, bianchi, rossi e vini dolci della carta di La Cantera a Cesena.",
  "/bar/vini/",
);

export default function PaginaVini() {
  return (
    <>
      <Testa titolo="la canta dei vini" />
      <div className="colonna">
        <CartaVini Titolo="h2" />
      </div>
    </>
  );
}
