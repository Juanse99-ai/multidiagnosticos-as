import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { MetaPixel } from "@/components/meta-pixel";

// La fuente va en el proyecto: descargarla de Google Fonts hacía fallar el build en
// Vercel. Un solo archivo variable, declarado solo en los grosores que usa el diseño.
const archivo = localFont({
  variable: "--f-archivo",
  display: "swap",
  src: [
    { path: "../fonts/archivo-latin.woff2", weight: "400", style: "normal" },
    { path: "../fonts/archivo-latin.woff2", weight: "700", style: "normal" },
    { path: "../fonts/archivo-latin.woff2", weight: "800", style: "normal" },
    { path: "../fonts/archivo-latin.woff2", weight: "900", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "Multidiagnósticos AS | Taller automotriz y Autopartes en Sabanalarga",
  description:
    "Taller automotriz en Sabanalarga: diagnóstico computarizado con escáner, mantenimiento, frenos, suspensión y autopartes originales. Desde 2021. Agenda por WhatsApp.",
  metadataBase: new URL("https://www.multidiagnosticosas.com"),
  // Sin canonical aquí: las páginas lo heredarían y Google las tomaría como copias
  // del inicio. Cada página define el suyo.
  openGraph: {
    type: "website",
    siteName: "Multidiagnósticos AS",
    locale: "es_CO",
    title: "Taller automotriz y Autopartes | Multidiagnósticos AS",
    description:
      "Diagnóstico computarizado, mantenimiento y autopartes en Sabanalarga. Desde 2021, +2.000 órdenes de servicio.",
    // "./" se resuelve con la ruta de cada página, así ninguna hereda la del inicio.
    url: "./",
    images: ["/hero/banner.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Taller automotriz y Autopartes | Multidiagnósticos AS",
    description: "Diagnóstico computarizado, mantenimiento y autopartes en Sabanalarga.",
    images: ["/hero/banner.jpg"],
  },
  other: {
    "theme-color": "#FAFAF7",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${archivo.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["AutoRepair", "Store"],
              name: "Multidiagnósticos AS",
              image: "https://www.multidiagnosticosas.com/hero/banner.jpg",
              url: "https://www.multidiagnosticosas.com/",
              telephone: "+57 302 319 1749",
              contactPoint: [
                { "@type": "ContactPoint", telephone: "+57 302 319 1749", contactType: "reservations", areaServed: "CO", availableLanguage: "es" },
                { "@type": "ContactPoint", telephone: "+57 300 365 1525", contactType: "customer service", areaServed: "CO", availableLanguage: "es" },
              ],
              email: "contacto@multidiagnosticosas.com",
              priceRange: "$$",
              currenciesAccepted: "COP",
              paymentAccepted: "Efectivo, Tarjeta, Transferencia",
              areaServed: { "@type": "City", name: "Sabanalarga, Atlántico" },
              address: {
                "@type": "PostalAddress",
                streetAddress: "Cra. 27 #13-05",
                addressLocality: "Sabanalarga",
                addressRegion: "Atlántico",
                addressCountry: "CO",
              },
              geo: { "@type": "GeoCoordinates", latitude: 10.63582, longitude: -74.9145827 },
              hasMap: "https://www.google.com/maps/search/?api=1&query=Multidiagnosticos+AS+Sabanalarga",
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "08:00",
                  closes: "17:30",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Saturday"],
                  opens: "08:30",
                  closes: "16:00",
                },
              ],
              sameAs: [
                "https://www.facebook.com/multidiagnosticosas",
                "https://www.instagram.com/multidiagnosticosas",
                "https://www.tiktok.com/@multidiagnosticosas",
              ],
            }),
          }}
        />
      </head>
      <body>
        {children}
        <MetaPixel />
      </body>
    </html>
  );
}
