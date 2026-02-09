import { MessageSquare, Calculator, ShoppingCart, ClipboardCheck, Ship, PackageCheck } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  { icon: MessageSquare, title: "Inquiry", desc: "Client submits product requirements and specifications" },
  { icon: Calculator, title: "Quotation", desc: "We prepare competitive pricing with detailed breakdown" },
  { icon: ShoppingCart, title: "Order", desc: "Order confirmation and advance payment processing" },
  { icon: ClipboardCheck, title: "Quality Check", desc: "Rigorous inspection at factory and before shipment" },
  { icon: Ship, title: "Shipping", desc: "Goods dispatched via optimal sea/air freight routes" },
  { icon: PackageCheck, title: "Delivery", desc: "Safe delivery with complete documentation to client" },
];

export default function ProcessSection() {
  const ref = useScrollReveal();

  return (
    <section id="process" className="py-20 md:py-28 bg-secondary text-secondary-foreground">
      <div ref={ref} className="container mx-auto px-4 scroll-reveal">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Our Process</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            How We Work
          </h2>
          <p className="text-secondary-foreground/70 max-w-xl mx-auto">
            A streamlined 6-step export workflow designed for transparency and efficiency
          </p>
        </div>

        {/* Desktop timeline */}
        <div className="hidden md:block relative">
          {/* Connector line */}
          <div className="absolute top-16 left-0 right-0 h-0.5 bg-primary/30" />

          <div className="grid grid-cols-6 gap-4">
            {steps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center group">
                {/* Dot */}
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center z-10 timeline-dot group-hover:scale-110 transition-transform">
                  <step.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                {/* Step number */}
                <span className="mt-4 text-xs font-bold text-primary">STEP {i + 1}</span>
                <h4 className="font-display text-base font-bold mt-1">{step.title}</h4>
                <p className="text-secondary-foreground/60 text-sm mt-1">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="md:hidden relative pl-8">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-primary/30" />
          <div className="flex flex-col gap-10">
            {steps.map((step, i) => (
              <div key={i} className="relative flex items-start gap-4">
                <div className="absolute left-[-20px] w-10 h-10 rounded-full bg-primary flex items-center justify-center z-10 timeline-dot">
                  <step.icon className="h-4 w-4 text-primary-foreground" />
                </div>
                <div className="ml-4">
                  <span className="text-xs font-bold text-primary">STEP {i + 1}</span>
                  <h4 className="font-display text-lg font-bold">{step.title}</h4>
                  <p className="text-secondary-foreground/60 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
