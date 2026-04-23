import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Enquiry from ${form.name || "website"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`
    );
    window.location.href = `mailto:admin@heatcoolpros.co.uk?subject=${subject}&body=${body}`;
    toast({
      title: "Opening your email…",
      description: "Your message is ready to send. Thanks for getting in touch!",
    });
  };

  return (
    <>
      {/* HEADER */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full gradient-flame opacity-25 blur-3xl" />
        <div className="absolute -bottom-32 -left-10 h-96 w-96 rounded-full gradient-cool opacity-25 blur-3xl" />
        <div className="container relative py-24 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Contact</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-extrabold leading-tight md:text-6xl">
            Let's talk comfort.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-primary-foreground/80">
            Free quotes, friendly advice and fast response across Surrey and
            Greater London. Get in touch — we'll usually reply same day.
          </p>
        </div>
      </section>

      {/* MAIN */}
      <section className="container py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          {/* Contact info */}
          <aside className="space-y-6">
            <a
              href="tel:+447988506039"
              className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-card"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl gradient-flame text-accent-foreground shadow-flame">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Call us</p>
                <p className="mt-1 font-display text-xl font-bold text-primary group-hover:text-accent">
                  07988 506039
                </p>
                <p className="mt-1 text-sm text-muted-foreground">Mon–Sat, 8am–7pm</p>
              </div>
            </a>

            <a
              href="mailto:admin@heatcoolpros.co.uk"
              className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-card"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl gradient-cool text-cool-foreground shadow-cool">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</p>
                <p className="mt-1 break-all font-display text-lg font-bold text-primary group-hover:text-accent">
                  admin@heatcoolpros.co.uk
                </p>
                <p className="mt-1 text-sm text-muted-foreground">We reply within 24h</p>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl gradient-brand text-primary-foreground shadow-soft">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Based in</p>
                <p className="mt-1 font-display text-lg font-bold text-primary">
                  New Malden, Surrey
                </p>
                <p className="mt-1 text-sm text-muted-foreground">KT3 3EN · Serving Surrey & London</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border shadow-soft">
              <iframe
                title="Heat Cool Pros location — New Malden, Surrey"
                src="https://www.google.com/maps?q=KT3+3EN&output=embed"
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>

          {/* Form */}
          <div className="rounded-3xl border border-border bg-card p-8 shadow-card md:p-10">
            <h2 className="font-display text-3xl font-extrabold text-primary">Request a free quote</h2>
            <p className="mt-2 text-muted-foreground">
              Tell us a little about your project and we'll get back to you fast.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="name">Full name</Label>
                  <Input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Smith"
                    className="mt-1.5 h-11"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="07000 000000"
                    className="mt-1.5 h-11"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-1.5 h-11"
                />
              </div>

              <div>
                <Label htmlFor="message">How can we help?</Label>
                <Textarea
                  id="message"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="e.g. I'd like a quote for installing AC in two bedrooms…"
                  rows={6}
                  className="mt-1.5"
                />
              </div>

              <Button type="submit" size="lg" className="gradient-flame border-0 text-accent-foreground shadow-flame hover:opacity-95">
                <Send className="mr-2 h-4 w-4" /> Send enquiry
              </Button>

              <p className="text-xs text-muted-foreground">
                By sending, you agree to be contacted by Heat Cool Pros about
                your enquiry. We never share your details.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
