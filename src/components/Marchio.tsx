import Link from "next/link";
import { VERSIONE, asset } from "@/lib/sito";

/** Marchio in testata: logo corsivo o, nella versione emblema, il nome in testo. */
export function Marchio() {
  if (VERSIONE === "emblema") {
    return (
      <Link className="marchio-testo" href="/">
        la cantera<span className="vh">, home</span>
      </Link>
    );
  }
  return (
    <Link className="logo" href="/">
      <img src={asset("/img/logo-corsivo.svg")} alt="La Cantera, home" width={2400} height={700} />
    </Link>
  );
}
