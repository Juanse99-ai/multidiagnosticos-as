import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/posts";
import { LEGAL_DOCS } from "@/lib/legal";

const BASE = "https://www.multidiagnosticosas.com";

// Fecha del último cambio real de cada página. Actualízala al cambiar su contenido:
// Google la usa para decidir qué volver a leer y deja de creerle si no es cierta.
const UPDATED = {
  home: "2026-12-23",
  taller: "2026-12-23",
  autopartes: "2026-12-23",
  agendar: "2026-12-23",
  baterias: "2026-10-13",
  pqrs: "2026-10-03",
  legal: "2026-10-03",
  cookies: "2026-12-10",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = POSTS.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: p.dateISO,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  const legal = LEGAL_DOCS.map((d) => ({
    url: `${BASE}/legal/${d.slug}`,
    lastModified: d.slug === "cookies" ? UPDATED.cookies : UPDATED.legal,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  // La lista del blog cambia cuando sale un artículo: usa la fecha del más reciente.
  const blogUpdated = POSTS.map((p) => p.dateISO).sort().at(-1);

  return [
    { url: `${BASE}/`, lastModified: UPDATED.home, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/taller`, lastModified: UPDATED.taller, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/baterias`, lastModified: UPDATED.baterias, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/autopartes`, lastModified: UPDATED.autopartes, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/agendar`, lastModified: UPDATED.agendar, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/blog`, lastModified: blogUpdated, changeFrequency: "weekly", priority: 0.7 },
    ...posts,
    { url: `${BASE}/pqrs`, lastModified: UPDATED.pqrs, changeFrequency: "yearly", priority: 0.4 },
    ...legal,
  ];
}
