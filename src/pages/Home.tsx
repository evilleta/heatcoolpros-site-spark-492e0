import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Clock, Phone, ShieldCheck, Snowflake, Flame, Wind, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/hero-hvac.jpg";

const services = [
  {
    icon: Flame,
    title: "Heating",
    desc: "Boiler installs, servicing, repairs & smart controls.",
    accent: "gradient-flame",
  },
  {
    icon: Snowflake,
    title: "Air Conditioning",
    desc: "Split, multi-split & VRF systems for home & office.",
    accent: "gradient-cool",
  },
  {
    icon: Wind,
    title: "Ventilation",
    desc: "MVHR, extract systems & indoor air quality solutions.",
    accent: "gradient-brand",
  },
];

const stats = [
  { value: "15+", label: "Years experience" },
  { value: "1,200+", label: "Homes served" },
  { value: "24/7", label: "Emergency callout" },
  { value: "5.0★", label: "Customer rating" },
];

const Home = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={hero}
            alt="HVAC engineer installing air conditioning in a UK home"
            className="h-full w-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        </div>

        <div className="container relative z-10 flex min-h-[640px] flex-col justify-center py-24 text-primary-foreground">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-background/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider backdrop-blur">
              <BadgeCheck className="h-4 w-4 text-accent" />
              Gas Safe & F-Gas registered · Surrey
            </span>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] md:text-6xl lg:text-7xl">
              Heating & cooling <br />
              <span className="text-gradient-brand">done right.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-primary-foreground/85 md:text-xl">
              Heat Cool Pros installs, services and repairs HVAC systems across
              New Malden, Surrey and Greater London. Comfortable spaces, all
              year round.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="gradient-flame border-0 px-7 text-base text-accent-foreground shadow-flame hover:opacity-95">
                <Link to="/contact">
                  Get a free quote <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/40 bg-background/10 px-7 text-base text-primary-foreground backdrop-blur hover:bg-background/20 hover:text-primary-foreground">
                <a href="tel:+447988506039">
                  <Phone className="mr-2 h-5 w-5" /> 07988 506039
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-border bg-background">
        <div className="container grid grid-cols-2 gap-6 py-12 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-extrabold text-primary md:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="container py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">What we do</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold text-primary md:text-5xl">
            Complete HVAC, one trusted team
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From a quick boiler service to a full multi-room AC install — we
            handle it end to end with clean, careful workmanship.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-card"
            >
              <div className={`inline-flex h-14 w-14 items-center justify-center rounded-xl ${s.accent} text-white shadow-soft`}>
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold text-primary">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.desc}</p>
              <Link
                to="/services"
                className="mt-6 inline-flex items-center text-sm font-semibold text-accent transition-smooth group-hover:gap-2"
              >
                Learn more <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* TRUST */}
      <section className="bg-secondary/60 py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Why Heat Cool Pros</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-primary md:text-5xl">
              Skilled engineers. Honest pricing.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We're a local Surrey team obsessed with getting the details
              right — quiet installs, neat pipework and systems that just work.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                { icon: ShieldCheck, t: "Fully accredited", d: "Gas Safe registered & F-Gas certified engineers." },
                { icon: Clock, t: "On time, every time", d: "Punctual appointments with clear communication." },
                { icon: Star, t: "5-star service", d: "Trusted by hundreds of homes & businesses in Surrey." },
              ].map((i) => (
                <li key={i.t} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-background text-accent shadow-soft">
                    <i.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary">{i.t}</h4>
                    <p className="text-sm text-muted-foreground">{i.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-3xl gradient-brand opacity-20 blur-2xl" />
            <div className="overflow-hidden rounded-2xl shadow-card">
              <img
                src={hero}
                alt="Engineer servicing HVAC system"
                loading="lazy"
                width={1024}
                height={768}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20">
        <div className="relative overflow-hidden rounded-3xl bg-primary p-10 text-primary-foreground md:p-16">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full gradient-flame opacity-30 blur-3xl" />
          <div className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full gradient-cool opacity-25 blur-3xl" />

          <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <h2 className="font-display text-3xl font-extrabold md:text-4xl">
                Ready for year-round comfort?
              </h2>
              <p className="mt-3 max-w-xl text-primary-foreground/80">
                Free, no-obligation quotes across Surrey and Greater London.
                Speak to an engineer today.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="gradient-flame border-0 text-accent-foreground shadow-flame hover:opacity-95">
                <Link to="/contact">Book a quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-background/10 hover:text-primary-foreground">
                <a href="tel:+447988506039"><Phone className="mr-2 h-4 w-4" /> Call us</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
