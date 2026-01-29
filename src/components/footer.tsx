import { Link } from "react-router-dom";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link
              to="/"
              className="text-foreground font-serif text-2xl tracking-tight"
            >
              Waterfall
            </Link>
            <p className="mt-4 text-muted-foreground text-sm leading-relaxed max-w-md">
              Crafting immersive experiences through atmosphere, storytelling,
              and meticulous design. Every detail matters.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-foreground text-xs uppercase tracking-widest mb-4">
              Explore
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/catalogue"
                  className="text-muted-foreground text-sm hover:text-foreground transition-colors duration-300"
                >
                  Catalogue
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-muted-foreground text-sm hover:text-foreground transition-colors duration-300"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-muted-foreground text-sm hover:text-foreground transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-foreground text-xs uppercase tracking-widest mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/terms"
                  className="text-muted-foreground text-sm hover:text-foreground transition-colors duration-300"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="/terms#privacy"
                  className="text-muted-foreground text-sm hover:text-foreground transition-colors duration-300"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs">
            {currentYear} Waterfall. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs">
            Crafted with intention
          </p>
        </div>
      </div>
    </footer>
  );
}
