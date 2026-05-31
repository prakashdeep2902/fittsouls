import { Link } from "wouter";
import { Instagram, Facebook, Dumbbell } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl tracking-tighter mb-4">
              <Dumbbell className="w-6 h-6" />
              <span className="text-foreground uppercase italic">fittsouls</span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm">
              A high-energy fitness hub built for people who treat movement as a lifestyle. Bold, kinetic, and trustworthy.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://instagram.com/akash.fittsouls" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://facebook.com/search/top?q=fittsouls" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://wa.me/1234567890" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-foreground mb-4 uppercase tracking-wider text-sm">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">Home</Link>
              </li>
              <li>
                <Link href="/exercises" className="text-muted-foreground hover:text-primary transition-colors text-sm">Exercise Library</Link>
              </li>
              <li>
                <Link href="/personal-training" className="text-muted-foreground hover:text-primary transition-colors text-sm">Personal Training</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-foreground mb-4 uppercase tracking-wider text-sm">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Terms of Service</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} Fittsouls. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs flex items-center gap-1">
            Built for performance.
          </p>
        </div>
      </div>
    </footer>
  );
}
