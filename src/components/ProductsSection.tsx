import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

type Category = "All" | "Textiles" | "Spices" | "Handicrafts" | "Agriculture" | "Industrial" | "Machinery";

const products = [
  { name: "Cotton Fabrics", category: "Textiles" as Category, img: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600&h=400&fit=crop" },
  { name: "Silk Garments", category: "Textiles" as Category, img: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&h=400&fit=crop" },
  { name: "Premium Spices", category: "Spices" as Category, img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&h=400&fit=crop" },
  { name: "Organic Herbs", category: "Spices" as Category, img: "https://images.unsplash.com/photo-1509358271058-adc59a7e43b2?w=600&h=400&fit=crop" },
  { name: "Wooden Crafts", category: "Handicrafts" as Category, img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&h=400&fit=crop" },
  { name: "Brass Artifacts", category: "Handicrafts" as Category, img: "https://images.unsplash.com/photo-1567225591450-06036b3392a6?w=600&h=400&fit=crop" },
  { name: "Basmati Rice", category: "Agriculture" as Category, img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop" },
  { name: "Organic Pulses", category: "Agriculture" as Category, img: "https://images.unsplash.com/photo-1515543904232-aa1e1f1e0c99?w=600&h=400&fit=crop" },
  { name: "Steel Components", category: "Industrial" as Category, img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop" },
  { name: "Auto Parts", category: "Machinery" as Category, img: "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&h=400&fit=crop" },
  { name: "CNC Components", category: "Machinery" as Category, img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&h=400&fit=crop" },
  { name: "Chemical Products", category: "Industrial" as Category, img: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&h=400&fit=crop" },
];

const categories: Category[] = ["All", "Textiles", "Spices", "Handicrafts", "Agriculture", "Industrial", "Machinery"];

export default function ProductsSection() {
  const ref = useScrollReveal();
  const [active, setActive] = useState<Category>("All");

  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <section id="products" className="py-20 md:py-28 bg-background">
      <div ref={ref} className="container mx-auto px-4 scroll-reveal">
        <div className="text-center mb-10">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Our Products</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            What We Export
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                active === cat
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-card border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <div
              key={`${p.name}-${i}`}
              className="group relative rounded-2xl overflow-hidden aspect-[3/2] cursor-pointer animate-scale-in"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block bg-primary/90 text-primary-foreground text-xs font-bold px-3 py-1 rounded-full mb-2">
                  {p.category}
                </span>
                <h3 className="font-display text-xl font-bold text-primary-foreground group-hover:text-primary transition-colors">
                  {p.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
