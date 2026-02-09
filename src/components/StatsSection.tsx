import { useCountUp } from "@/hooks/useCountUp";

const stats = [
  { value: 50, suffix: "+", label: "Countries Served" },
  { value: 5000, suffix: "+", label: "Shipments Delivered" },
  { value: 500, suffix: "+", label: "Happy Clients" },
  { value: 15, suffix: "+", label: "Years Experience" },
];

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(value);
  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl md:text-5xl font-bold text-primary">
        {count}{suffix}
      </p>
      <p className="text-muted-foreground mt-2 font-medium">{label}</p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((s, i) => (
            <StatItem key={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
