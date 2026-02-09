import { Package, Ship, FileText, BarChart3, Truck, Headphones } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  { icon: Package, title: "Product Sourcing", desc: "We source high-quality products from verified Indian manufacturers." },
  { icon: Ship, title: "Sea Freight", desc: "Cost-effective ocean shipping to ports across the globe." },
  { icon: FileText, title: "Documentation", desc: "Complete export documentation and customs clearance support." },
  { icon: BarChart3, title: "Market Research", desc: "In-depth analysis to identify the best international markets." },
  { icon: Truck, title: "Door-to-Door", desc: "End-to-end logistics from factory floor to client doorstep." },
  { icon: Headphones, title: "24/7 Support", desc: "Round-the-clock assistance for all your export queries." },
];

export default function ServicesSection() {
  const ref = useScrollReveal();

  return (
    <section id="services" className="py-20 md:py-28 bg-muted/50">
      <div ref={ref} className="container mx-auto px-4 scroll-reveal">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Our Services</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Comprehensive Export Services
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div
              key={i}
              className="group relative bg-card rounded-2xl p-8 border border-border overflow-hidden hover:border-primary/40 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
              <s.icon className="h-10 w-10 text-primary mb-6 relative z-10" />
              <h3 className="font-display text-lg font-bold text-foreground mb-2 relative z-10">{s.title}</h3>
              <p className="text-muted-foreground relative z-10">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
