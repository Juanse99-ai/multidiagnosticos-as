import type { Metadata } from "next";

// El panel no debe salir en Google. Para que Google lea esta orden, /admin no puede
// estar bloqueado en robots.txt.
export const metadata: Metadata = {
  title: "Administración | Multidiagnósticos AS",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
