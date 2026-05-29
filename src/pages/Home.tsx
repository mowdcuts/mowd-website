import { Nav } from "@/components/Nav";
import { BookingForm } from "@/components/BookingForm";
import { useEffect } from "react";
import { Check, MapPin, Phone, Mail, Instagram, Star, Scissors, Sprout, Wrench } from "lucide-react";

export default function Home() {
  useEffect(() => {
    document.title = "mow'd — Lawn care, done right. | Houlton & Rugby";
  }, []);

  return (
    <div id="top" className="min-h-screen bg-background">
      <Nav />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[var(--ink)] text-white">
        <div className="absolute inset-0 hero-grid" />
        <div className="absolute -top-32 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-brand/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-28 sm:px-6 sm:py-36 lg:py-44">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Now booking in Houlton & Rugby
            </div>
            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Lawn care,<br />done right<span className="text-brand">.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/70 sm:text-xl">
              Sharp edges. Clear paths. A finish you'll actually notice — every single visit.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-full bg-brand px-7 py-4 text-base font-semibold text-brand-foreground transition hover:opacity-90">
                Book Now
              </a>
              <a href="#services" className="rounded-full border border-white/20 px-7 py-4 text-base font-semibold text-white transition hover:bg-white/5">
                See pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="why" className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-14 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">Why mow'd</p>
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">A local crew that turns up — and gives a damn.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { icon: MapPin, title: "Local", body: "We know Houlton soil and grass types — so your lawn gets cut the way it should be." },
              { icon: Scissors, title: "Reliable", body: "Weekly or fortnightly visits available. We turn up when we say we will." },
              { icon: Sprout, title: "Professional Finish", body: "Sharp edges and clear paths every single visit. No corners cut — except the grass." },
            ].map((p) => (
              <div key={p.title} className="rounded-2xl border border-border bg-card p-8 transition hover:border-brand/40">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <p.icon size={24} />
                </div>
                <h3 className="font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-secondary/40 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-14 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">Services & Pricing</p>
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Straightforward tiers. Honest prices.</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { n: 1, name: "Small / Front Cut", price: "£20", desc: "Compact front lawns and small gardens." },
              { n: 2, name: "Standard Semi", price: "£28", desc: "Most semi-detached gardens.", popular: true },
              { n: 3, name: "Large Detached", price: "£35–45", desc: "Larger detached lawns." },
              { n: 4, name: "Premium / Acreage", price: "£60+", desc: "Big plots, paddocks, acreage." },
            ].map((t) => (
              <div
                key={t.n}
                className={`relative flex flex-col rounded-2xl border bg-card p-7 transition ${
                  t.popular ? "border-brand shadow-xl shadow-brand/10 ring-2 ring-brand/30" : "border-border"
                }`}
              >
                {t.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-foreground">
                    <Star size={12} className="-mt-0.5 mr-1 inline" /> Most Popular
                  </div>
                )}
                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Tier {t.n}</div>
                <div className="mt-2 font-display text-lg font-bold">{t.name}</div>
                <div className="mt-4 font-display text-4xl font-bold">{t.price}</div>
                <p className="mt-3 flex-1 text-sm text-muted-foreground">{t.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-8">
              <h3 className="font-display text-xl font-bold">Optional add-ons</h3>
              <p className="mt-1 text-sm text-muted-foreground">Pick one — or bundle them all.</p>
              <ul className="mt-5 space-y-3">
                {[
                  { name: "Edge clean-up", price: "+£3" },
                  { name: "Weed removal", price: "+£3" },
                  { name: "Lawn feeding", price: "+£4" },
                ].map((a) => (
                  <li key={a.name} className="flex items-center justify-between border-b border-border pb-3 last:border-0">
                    <span className="flex items-center gap-3"><Wrench size={16} className="text-brand" /> {a.name}</span>
                    <span className="font-semibold">{a.price}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-2xl border-2 border-brand bg-[var(--ink)] p-8 text-white">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/30 blur-3xl" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-foreground">
                  Best value
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold">Full Works Bundle</h3>
                <div className="mt-3 font-display text-4xl font-bold">+£7<span className="text-base font-normal text-white/60"> on any tier</span></div>
                <ul className="mt-5 space-y-2 text-sm text-white/80">
                  {["Edge clean-up", "Weed removal", "Lawn feeding"].map((i) => (
                    <li key={i} className="flex items-center gap-2"><Check size={16} className="text-brand" /> {i}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-14 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">Contact & Booking</p>
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Book your first visit.</h2>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div className="space-y-5">
              <a href="tel:07395222688" className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition hover:border-brand/40">
                <Phone className="mt-0.5 text-brand" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Phone</div>
                  <div className="font-display text-lg font-bold">07395 222688</div>
                </div>
              </a>
              <a href="mailto:mowdcuts@gmail.com" className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition hover:border-brand/40">
                <Mail className="mt-0.5 text-brand" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Email</div>
                  <div className="font-display text-lg font-bold break-all">mowdcuts@gmail.com</div>
                </div>
              </a>
              <a href="https://instagram.com/mow.dcuts" target="_blank" rel="noreferrer" className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition hover:border-brand/40">
                <Instagram className="mt-0.5 text-brand" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Instagram</div>
                  <div className="font-display text-lg font-bold">@mow.dcuts</div>
                </div>
              </a>
              <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
                <MapPin className="mt-0.5 text-brand" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Service area</div>
                  <div className="font-display text-lg font-bold">Houlton & Rugby</div>
                  <p className="mt-1 text-sm text-muted-foreground">A small travel fee applies outside Houlton.</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[var(--ink)] py-12 text-white/70">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <div className="font-display text-2xl font-bold text-white">
              mow<span className="text-brand">’</span>d<span className="text-brand">.</span>
            </div>
            <p className="mt-1 text-sm">Lawn care, done right. Houlton & Rugby.</p>
          </div>
          <div className="text-sm">© {new Date().getFullYear()} mow'd. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
