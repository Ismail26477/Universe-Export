import { Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Globe className="h-7 w-7 text-primary" />
              <span className="font-display text-lg font-bold">Universe Export</span>
            </div>
            <p className="text-secondary-foreground/60 text-sm leading-relaxed">
              Your trusted partner for international trade, connecting Indian quality with global markets since 2009.
            </p>
          </div>
          <div>
            <h4 className="font-display font-bold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {["Home", "About", "Services", "Process", "Products", "Contact"].map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} className="text-secondary-foreground/60 hover:text-primary text-sm transition-colors">
                  {l}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display font-bold mb-4">Contact</h4>
            <p className="text-secondary-foreground/60 text-sm">18-G, Gurukrupa Apartment</p>
            <p className="text-secondary-foreground/60 text-sm">Somalwada Square, Nagpur</p>
            <p className="text-secondary-foreground/60 text-sm">Maharashtra - 440025</p>
            <p className="text-secondary-foreground/60 text-sm mt-2">+91 9011551393</p>
          </div>
        </div>
        <div className="border-t border-secondary-foreground/10 pt-6 text-center">
          <p className="text-secondary-foreground/50 text-sm">
            © {new Date().getFullYear()} Universe Export. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
