import type { MetadataRoute } from "next";
import { URL_SITO } from "@/contenuti";
import { SITO_DI_PROVA } from "@/lib/misure";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (SITO_DI_PROVA) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${URL_SITO}/sitemap.xml` };
}
