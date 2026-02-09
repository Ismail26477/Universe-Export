import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const faqs = [
  { q: "What products does Universe Export deal in?", a: "We export a wide range of products including textiles, spices, handicrafts, agricultural products, industrial goods, and machinery parts from India to global markets." },
  { q: "Which countries do you export to?", a: "We export to over 50 countries across Asia, Europe, Middle East, Africa, North America, and Latin America." },
  { q: "What are your payment terms?", a: "We accept various payment methods including L/C, T/T, and D/P. Specific terms are discussed based on order value and client relationship." },
  { q: "How do you ensure product quality?", a: "We have a multi-stage quality control process including factory inspection, pre-shipment inspection, and third-party verification when required." },
  { q: "What is the typical delivery timeline?", a: "Depending on the destination, sea freight typically takes 15-45 days. Air freight is available for urgent orders with 3-7 day delivery." },
  { q: "Do you handle customs documentation?", a: "Yes, we provide complete export documentation including commercial invoice, packing list, bill of lading, certificate of origin, and all required customs paperwork." },
];

export default function FAQSection() {
  const ref = useScrollReveal();

  return (
    <section className="py-20 md:py-28 bg-background">
      <div ref={ref} className="container mx-auto px-4 max-w-3xl scroll-reveal">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">FAQ</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Frequently Asked Questions
          </h2>
        </div>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-card border border-border rounded-xl px-6 overflow-hidden"
            >
              <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:text-primary py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
