import { Link } from "react-router-dom";
import { ArrowRight, Check, Flame, Snowflake, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import heating from "@/assets/heating.jpg";
import cooling from "@/assets/cooling.jpg";
import ventilation from "@/assets/ventilation.jpg";

const services = [
  {
    id: "heating",
    icon: Flame,
    title: "Heating",
    image: heating,
    accent: "gradient-flame",
    intro:
      "Whether you need a new high-efficiency boiler, a fresh radiator setup or a same-day repair, our Gas Safe engineers have you covered.",
    items: [
      "Combi, system & regular boiler installation",
      "Annual boiler servicing & landlord certificates",
      "Boiler repair & breakdown response",
      "Smart thermostats & zoning controls",
      "Underfloor heating & radiator upgrades",
      "Power flushing & system optimisation",
    ],
  },
  {
    id: "cooling",
    icon: Snowflake,
    title: "Air Conditioning",
    image: cooling,
    accent: "gradient-cool",
    intro:
      "Quiet, efficient cooling tailored to your space — from a single bedroom split to a multi-zone office VRF system, professionally installed and certified.",
    items: [
      "Split & multi-split AC installation",
      "VRF/VRV systems for offices & retail",
      "Air-to-air & air-to-water heat pumps",
      "F-Gas regulated servicing & repairs",
      "Filter replacement & deep cleaning",
      "Free design surveys & noise assessments",
    ],
  },
  {
    id: "ventilation",
    icon: Wind,
    title: "Ventilation",
    image: ventilation,
    accent: "gradient-brand",
    intro:
      "Healthy indoor air, reduced condensation and better comfort with mechanical ventilation systems designed and commissioned to UK Building Regs.",
    items: [
      "MVHR (heat recovery) systems",
      "Extract & supply ventilation",
      "Kitchen & bathroom extract upgrades",
      "Commercial ductwork design & install",
      "Indoor air quality testing",
      "Filter & duct cleaning programmes",
    ],
  },
];

const Services = () => {
  return (
    <>
      {/* HEADER */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full gradient-flame opacity-25 blur-3xl" />
        <div className="absolute -bottom-32 -left-10 h-96 w-96 rounded-full gradient-cool opacity-25 blur-3xl" />
        <div className="container relative py-24 md:py-32">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Our services</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-extrabold leading-tight md:text-6xl">
            Heating, cooling & ventilation — under one expert roof.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-primary-foreground/80">
            Fully accredited installation, servicing and repair across Surrey
            and Greater London. Whatever the season, we keep your space
            comfortable.
          </p>
        </div>
      </section>

      {/* SERVICE BLOCKS */}
      <div className="container space-y-24 py-20 md:py-28">
        {services.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            className={`grid items-center gap-12 md:grid-cols-2 ${
              i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-3xl gradient-brand opacity-15 blur-2xl" />
              <div className="overflow-hidden rounded-2xl shadow-card">
                <img
                  src={s.image}
                  alt={`${s.title} services by Heat Cool Pros`}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div>
              <div className={`inline-flex h-14 w-14 items-center justify-center rounded-xl ${s.accent} text-white shadow-soft`}>
                <s.icon className="h-7 w-7" />
              </div>
              <h2 className="mt-5 font-display text-4xl font-extrabold text-primary md:text-5xl">
                {s.title}
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">{s.intro}</p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {s.items.map((it) => (
                  <li key={it} className="flex items-start gap-2 text-sm">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-foreground/90">{it}</span>
                  </li>
                ))}
              </ul>

              <Button asChild className="mt-8 gradient-flame border-0 text-accent-foreground shadow-flame hover:opacity-95">
                <Link to="/contact">
                  Request a quote <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </section>
        ))}
      </div>

      {/* PROCESS */}
      <section className="bg-secondary/60 py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">How it works</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-primary md:text-5xl">
              Simple, transparent process
            </h2>
          </div>

          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {[
              { n: "01", t: "Get in touch", d: "Call or message us with what you need." },
              { n: "02", t: "Free survey", d: "We assess your space and recommend the best system." },
              { n: "03", t: "Clear quote", d: "Fixed pricing with no hidden extras." },
              { n: "04", t: "Clean install", d: "Tidy, on-time installation and full handover." },
            ].map((step) => (
              <li key={step.n} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <span className="font-display text-3xl font-extrabold text-gradient-brand">{step.n}</span>
                <h3 className="mt-3 font-semibold text-primary">{step.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
};

export default Services;
