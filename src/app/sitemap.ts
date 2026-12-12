import type { MetadataRoute } from "next";
import { URL_SITO } from "@/contenuti";
import { PAGINE } from "@/lib/sito";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGINE.map((p) => ({ url: `${URL_SITO}${p.href}`, changeFrequency: "weekly", priority: p.n === 1 ? 1 : 0.7 }));
}
