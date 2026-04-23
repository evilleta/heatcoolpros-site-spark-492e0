import { Link, NavLink } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/heat-cool-pros-logo.png";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3" aria-label="Heat Cool Pros home">
          <img src={logo} alt="Heat Cool Pros logo" className="h-12 w-auto" width={120} height={48} />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `rounded-md px-4 py-2 text-sm font-medium transition-smooth hover:text-accent ${
                  isActive ? "text-accent" : "text-foreground/80"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild variant="default" className="gradient-flame border-0 text-accent-foreground shadow-flame hover:opacity-95">
            <a href="tel:+447988506039">
              <Phone className="mr-2 h-4 w-4" /> 07988 506039
            </a>
          </Button>
        </div>

        <button
          className="rounded-md p-2 text-foreground md:hidden"
          onClick={() => setOpen((s) => !s)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="container flex flex-col py-4" aria-label="Mobile">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-base font-medium ${
                    isActive ? "text-accent" : "text-foreground/80"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Button asChild className="mt-3 gradient-flame border-0 text-accent-foreground">
              <a href="tel:+447988506039">
                <Phone className="mr-2 h-4 w-4" /> Call 07988 506039
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
