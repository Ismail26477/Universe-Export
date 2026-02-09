import { useScrollReveal } from "@/hooks/useScrollReveal";

const logos = [
  "Global Traders Inc.",
  "Atlantic Commerce",
  "Pacific Trading Co.",
  "EuroExport Ltd.",
  "Asia Connect Group",
  "MidEast Partners",
  "AfriTrade Corp.",
  "LatAm Imports",
  "Nordic Supply Chain",
  "Oceanic Ventures",
];

export default function ClientLogos() {
  const ref = useScrollReveal();

  return (
    <section className="py-14 bg-muted/40 overflow-hidden">
      <div ref={ref} className="scroll-reveal">
        <p className="text-center text-sm font-semibold text-primary uppercase tracking-widest mb-8">
          Trusted by Global Partners
        </p>
        <div className="relative">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...logos, ...logos].map((name, i) => (
              <div
                key={i}
                className="mx-8 flex-shrink-0 bg-card border border-border rounded-xl px-8 py-4 flex items-center justify-center shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
              >
                <span className="font-display text-base font-semibold text-foreground/70">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
