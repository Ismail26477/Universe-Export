import { Target, ShieldCheck, Users } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const cards = [
  { icon: Target, title: "Our Mission", desc: "To provide world-class export solutions that connect Indian businesses with global markets efficiently and reliably." },
  { icon: ShieldCheck, title: "Quality First", desc: "Every product undergoes stringent quality checks ensuring international standards are met before shipment." },
  { icon: Users, title: "Client-Centric", desc: "We build lasting relationships with personalized service, transparent communication, and timely deliveries." },
];

export default function AboutSection() {
  const ref = useScrollReveal();

  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div ref={ref} className="container mx-auto px-4 scroll-reveal">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">About Us</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Your Trusted Export Partner
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Universe Export is a leading export company based in Nagpur, Maharashtra, specializing in connecting Indian manufacturers with global markets.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((c, i) => (
            <div
              key={i}
              className="group bg-card rounded-2xl p-8 shadow-sm border border-border hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <c.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">{c.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
