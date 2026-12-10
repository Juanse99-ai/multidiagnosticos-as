import type { Metadata } from "next";

export const SITE_URL = "https://www.multidiagnosticosas.com";
export const SITE_NAME = "Multidiagnósticos AS";

type PageMeta = {
  title: string;
  description: string;
  /** Ruta de la página, empezando por "/". Es la URL canónica y la og:url. */
  path: string;
  image?: string;
  /** Texto de la tarjeta al compartir el enlace, si debe ser distinto del título/descripción. */
  social?: { title: string; description: string };
};

/**
 * Metadatos de una página con SU PROPIA URL canónica y su propia tarjeta social.
 *
 * Next mezcla los metadatos del layout y de la página de forma superficial: lo que
 * la página no define lo hereda del layout. Por eso la canónica NUNCA va en el
 * layout raíz: todas las páginas que no la redefinan quedarían apuntando a la de
 * inicio y Google las trataría como duplicados de la home.
 */
export function pageMeta({ title, description, path, image = "/hero/banner.jpg", social }: PageMeta): Metadata {
  const card = social ?? { title, description };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "es_CO",
      title: card.title,
      description: card.description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: card.title,
      description: card.description,
      images: [image],
    },
  };
}
