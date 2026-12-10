import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { IndHeader } from "@/components/ind-header";
import { IndFooter } from "@/components/ind-footer";
import { IndMotion } from "@/components/ind-motion";
import { IndCatalog } from "@/components/ind-catalog";
import { ArrowUpRight, MessageCircle, Filter, Battery, Droplets, Zap, CircuitBoard, Disc3 } from "lucide-react";

export const metadata: Metadata = pageMeta({
  title: "Autopartes y Repuestos | Multidiagnósticos AS",
  description:
    "Baterías, aceites, filtros, bujías y bobinas de las mejores marcas. Cotiza por WhatsApp y recoge en Sabanalarga o te lo enviamos.",
  path: "/autopartes",
  image: "/cats/baterias-bg.jpg",
});

const WA = "https://wa.me/573003651525?text=Hola,%20quisiera%20información%20sobre%20repuestos";
const CATS = [
  { t: "Filtros", Icon: Filter }, { t: "Baterías", Icon: Battery }, { t: "Lubricantes", Icon: Droplets },
  { t: "Bujías", Icon: Zap }, { t: "Bobinas", Icon: CircuitBoard }, { t: "Frenos", Icon: Disc3 },
];
const BRANDS = ["bosch", "castrol", "mobil", "denso", "valvoline", "acdelco", "shell", "mahle", "wd40", "gates"];
const BRAND_NAMES: Record<string, string> = { bosch: "Bosch", castrol: "Castrol", mobil: "Mobil", denso: "Denso", valvoline: "Valvoline", acdelco: "ACDelco", shell: "Shell", mahle: "MAHLE", wd40: "WD-40", gates: "Gates" };

export default function AutopartesPage() {
  return (
    <div className="ind">
      <IndHeader />
      <IndMotion />

      <section className="ind-hero">
        <div className="bg"><img src="/cats/baterias-bg.jpg" alt="Autopartes Multidiagnósticos AS" /></div>
        <div className="scrim" />
        <div className="hero-content"><div className="wrap" data-hero-content>
          <h1 className="ind-h1">Autopartes <span className="blue">originales.</span></h1>
          <p className="ind-sub">Baterías, aceites, filtros, bujías y bobinas de las mejores marcas. Cotiza por WhatsApp y recoge en el taller o te lo enviamos.</p>
          <div className="ind-actions">
            <a className="ind-btn" href="#catalogo">Ver catálogo <ArrowUpRight size={18} /></a>
            <a className="ind-btn-ghost" href={WA} target="_blank" rel="noopener"><MessageCircle size={18} /> Cotizar repuesto</a>
          </div>
        </div></div>
      </section>

      <section className="ind-sec" style={{ paddingTop: 24 }}><div className="wrap">
        <div style={{ marginBottom: 4 }}>
          <h2 className="ind-h2">Encuentra tu <span className="blue">repuesto.</span></h2>
        </div>
        <div className="ind-cats"><div className="ind-cells">
          {CATS.map((c) => (
            <a className="ind-cat" href={c.t === "Baterías" ? "/baterias" : "#catalogo"} key={c.t}>
              <c.Icon size={24} color="#2D5BFF" strokeWidth={2} />
              <span className="nm">{c.t}</span>
              <span className="go">Ver</span>
            </a>
          ))}
        </div></div>
      </div></section>

      <section className="ind-sec" id="catalogo" style={{ paddingTop: 0 }}><div className="wrap">
        <div style={{ marginBottom: 4 }}>
          <h2 className="ind-h2">Productos <span className="blue">destacados.</span></h2>
        </div>
        <IndCatalog />
      </div></section>

      <section className="ind-sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="ind-h2">Marcas que <span className="blue">vendemos.</span></h2>
        </div>
        <div className="ind-marquee">
          <div className="ind-track">
            {[...BRANDS, ...BRANDS].map((b, i) => (
              <div className="ind-bcell" key={b + i}><img src={`/brands/${b}.png`} alt={BRAND_NAMES[b]} loading="lazy" decoding="async" /></div>
            ))}
          </div>
        </div>
      </section>

      <IndFooter />
    </div>
  );
}
