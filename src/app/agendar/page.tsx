import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { IndHeader } from "@/components/ind-header";
import { IndFooter } from "@/components/ind-footer";
import { IndMotion } from "@/components/ind-motion";
import { IndBookForm } from "@/components/ind-book-form";

export const metadata: Metadata = pageMeta({
  title: "Agendar Servicio | Multidiagnósticos AS",
  description:
    "Agenda tu cita en Multidiagnósticos AS, Sabanalarga. Diagnóstico, cambio de aceite, frenos, suspensión y más. Confirmación por WhatsApp.",
  path: "/agendar",
});

const STEPS = [
  { n: "01", t: "Llena el formulario", d: "Elige el servicio, la fecha y los datos de tu vehículo." },
  { n: "02", t: "Confirmamos por WhatsApp", d: "Te escribimos para confirmar día y hora en minutos." },
  { n: "03", t: "Llega al taller", d: "Preséntate a la hora acordada. Te atendemos sin filas." },
];

export default function AgendarPage() {
  return (
    <div className="ind">
      <IndHeader />
      <IndMotion />

      <section className="ind-book"><div className="in">
        <div>
          <h1>Tu cita, <span className="blue">sin filas.</span></h1>
          <p>Reserva tu diagnóstico o mantenimiento. Te confirmamos por WhatsApp en minutos. Desde 2021 y más de 2.000 órdenes de servicio.</p>
        </div>
        <IndBookForm />
      </div></section>

      <section className="ind-sec"><div className="wrap">
        <div style={{ marginBottom: 4 }}>
          <h2 className="ind-h2">Agendar es <span className="blue">así de fácil.</span></h2>
        </div>
        <div className="ind-promos">
          {STEPS.map((s) => (
            <div className="ind-promo" key={s.n}>
              <span className="pk">Paso {s.n}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </div></section>

      <IndFooter />
    </div>
  );
}
