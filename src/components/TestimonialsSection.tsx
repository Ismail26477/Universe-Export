import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  { name: "Ahmed Al-Rashid", company: "Dubai Imports LLC", text: "Universe Export has been our most reliable Indian supplier. Their quality consistency and on-time deliveries are exceptional.", rating: 5 },
  { name: "Sarah Mitchell", company: "Atlantic Trading Co.", text: "Professional team, competitive pricing, and excellent documentation support. Highly recommend for any import needs from India.", rating: 5 },
  { name: "Kenji Tanaka", company: "Tokyo Commerce Group", text: "We've been working with Universe Export for 5 years now. Their attention to detail and quality standards are unmatched.", rating: 5 },
  { name: "Maria Santos", company: "LatAm Distributors", text: "From sourcing to delivery, Universe Export handles everything seamlessly. A true one-stop export partner.", rating: 4 },
  { name: "Hans Mueller", company: "EuroTrade GmbH", text: "Exceptional service and communication. They understand European quality requirements perfectly.", rating: 5 },
];

export default function TestimonialsSection() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((p) => (p + 1) % reviews.length), 4000);
    return () => clearInterval(t);
  }, []);

  const r = reviews[idx];

  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Testimonials</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            What Our Clients Say
          </h2>
        </div>
        <div className="max-w-3xl mx-auto bg-card rounded-2xl p-8 md:p-12 shadow-lg border border-border relative">
          <div className="flex gap-1 mb-4 justify-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${i < r.rating ? "text-primary fill-primary" : "text-border"}`}
              />
            ))}
          </div>
          <p className="text-foreground/80 text-lg md:text-xl text-center italic leading-relaxed mb-6">
            "{r.text}"
          </p>
          <div className="text-center">
            <p className="font-display font-bold text-foreground">{r.name}</p>
            <p className="text-muted-foreground text-sm">{r.company}</p>
          </div>

          <button
            onClick={() => setIdx((p) => (p - 1 + reviews.length) % reviews.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-muted hover:bg-border rounded-full p-2 transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-foreground" />
          </button>
          <button
            onClick={() => setIdx((p) => (p + 1) % reviews.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-muted hover:bg-border rounded-full p-2 transition-colors"
          >
            <ChevronRight className="h-5 w-5 text-foreground" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${i === idx ? "bg-primary w-6" : "bg-border"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
