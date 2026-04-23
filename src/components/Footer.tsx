import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/heat-cool-pros-logo.png";

const Footer = () => (
  <footer className="mt-24 border-t border-border bg-primary text-primary-foreground">
    <div className="container grid gap-10 py-14 md:grid-cols-4">
      <div className="md:col-span-2">
        <div className="inline-flex rounded-xl bg-background p-3">
          <img src={logo} alt="Heat Cool Pros logo" className="h-12 w-auto" width={120} height={48} />
        </div>
        <p className="mt-5 max-w-md text-sm text-primary-foreground/75">
          Surrey's trusted HVAC specialists. Heating, cooling and ventilation
          installations, servicing and repair — done right, first time.
        </p>
      </div>

      <div>
        <h4 className="font-display text-sm font-bold uppercase tracking-wider text-primary-foreground/60">
          Explore
        </h4>
        <ul className="mt-4 space-y-2 text-sm">
          <li><Link to="/" className="hover:text-accent transition-smooth">Home</Link></li>
          <li><Link to="/services" className="hover:text-accent transition-smooth">Services</Link></li>
          <li><Link to="/contact" className="hover:text-accent transition-smooth">Contact</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="font-display text-sm font-bold uppercase tracking-wider text-primary-foreground/60">
          Get in touch
        </h4>
        <ul className="mt-4 space-y-3 text-sm">
          <li>
            <a href="tel:+447988506039" className="flex items-center gap-2 hover:text-accent transition-smooth">
              <Phone className="h-4 w-4 text-accent" /> 07988 506039
            </a>
          </li>
          <li>
            <a href="mailto:admin@heatcoolpros.co.uk" className="flex items-center gap-2 hover:text-accent transition-smooth">
              <Mail className="h-4 w-4 text-accent" /> admin@heatcoolpros.co.uk
            </a>
          </li>
          <li className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>New Malden, Surrey<br />KT3 3EN</span>
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-primary-foreground/10">
      <div className="container flex flex-col items-center justify-between gap-2 py-5 text-xs text-primary-foreground/60 md:flex-row">
        <p>© {new Date().getFullYear()} Heat Cool Pros. All rights reserved.</p>
        <p>Heating · Cooling · Ventilation — Surrey & Greater London</p>
      </div>
    </div>
  </footer>
);

export default Footer;
