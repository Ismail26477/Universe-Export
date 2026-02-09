import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import hero4 from "@/assets/hero-4.jpg";

const slides = [
  { img: hero1, title: "Global Export Solutions", subtitle: "Delivering excellence across 50+ countries worldwide" },
  { img: hero2, title: "Quality Assurance", subtitle: "Rigorous quality checks at every stage of the supply chain" },
  { img: hero3, title: "Worldwide Logistics", subtitle: "Seamless shipping and logistics infrastructure" },
  { img: hero4, title: "Trusted Trade Network", subtitle: "Building lasting partnerships across continents" },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback(
    (idx: number, dir: "left" | "right") => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setCurrent(idx);
        setTimeout(() => setAnimating(false), 600);
      }, 50);
    },
    [animating]
  );

  const next = useCallback(() => goTo((current + 1) % slides.length, "right"), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length, "left"), [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-transform duration-700 ease-in-out"
          style={{
            transform:
              i === current
                ? "translateX(0)"
                : i < current || (current === 0 && i === slides.length - 1 && direction === "left")
                ? "translateX(-100%)"
                : "translateX(100%)",
            zIndex: i === current ? 10 : 1,
          }}
        >
          <img
            src={slide.img}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-navy/60" />
          <div
            className={`absolute inset-0 flex flex-col items-center justify-center text-center px-4 transition-all duration-700 ${
              i === current ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: i === current ? "300ms" : "0ms" }}
          >
            <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-primary-foreground mb-4 leading-tight">
              {slide.title}
            </h1>
            <p className="text-lg sm:text-xl text-primary-foreground/80 max-w-2xl mb-8">
              {slide.subtitle}
            </p>
            <div className="flex gap-4">
              <a
                href="#contact"
                className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
              >
                Get Started
              </a>
              <a
                href="#about"
                className="border-2 border-primary-foreground/50 text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary-foreground/10 transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-card/30 backdrop-blur-sm hover:bg-card/60 rounded-full p-3 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6 text-primary-foreground" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-card/30 backdrop-blur-sm hover:bg-card/60 rounded-full p-3 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6 text-primary-foreground" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i, i > current ? "right" : "left")}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === current ? "bg-primary w-8" : "bg-primary-foreground/50 hover:bg-primary-foreground/80"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
