import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#why", label: "Why Us" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[var(--ink)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--ink)]/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="font-display text-2xl font-bold tracking-tight text-white">
          mow<span className="text-brand">’</span>d<span className="text-brand">.</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-white/70 transition hover:text-white">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-brand-foreground transition hover:opacity-90">
            Book Now
          </a>
          <Link
            to="/admin"
            aria-label="Admin"
            className="ml-1 h-2 w-2 rounded-full bg-white/20 transition hover:bg-brand"
          />
        </nav>
        <div className="flex items-center gap-3 md:hidden">
          <Link
            to="/admin"
            aria-label="Admin"
            className="h-2 w-2 rounded-full bg-white/20 transition hover:bg-brand"
          />
          <button onClick={() => setOpen(!open)} className="text-white" aria-label="Menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-[var(--ink)] md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-medium text-white/80 hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-brand px-5 py-3 text-center text-base font-semibold text-brand-foreground"
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
