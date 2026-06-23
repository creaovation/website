import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const LOGO_URL = "/manus-storage/creaovation-logo_39898be9.webp";
const CRIMSON = "oklch(0.55 0.22 15)";

const navLinks = [
  { label: "Vision", href: "#vision" },
  { label: "Industries", href: "#industries" },
  { label: "Approach", href: "#approach" },
  { label: "Ventures", href: "#ventures" },
  { label: "Labs", href: "#technology" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(255,255,255,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 1px 0 0 rgba(0,0,0,0.06)" : "none",
        transitionTimingFunction: "var(--ease-out)",
      }}
    >
      <div className="container flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <img
            src={LOGO_URL}
            alt="Creaovation"
            className="h-9 w-9 lg:h-10 lg:w-10 transition-transform duration-200 group-hover:scale-105"
            style={{ transitionTimingFunction: "var(--ease-out)" }}
          />
          <span className="text-lg lg:text-xl font-bold tracking-tight" style={{ color: "oklch(0.2 0.02 260)" }}>
            Creaovation
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3.5 py-2 text-[13px] font-mono font-medium uppercase tracking-[0.08em] text-muted-foreground hover:text-foreground transition-colors duration-200"
              style={{ transitionTimingFunction: "var(--ease-out)" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-4 px-5 py-2.5 text-white text-[13px] font-mono font-medium uppercase tracking-[0.08em] rounded-full hover:opacity-90 active:scale-[0.97] transition-all duration-200"
            style={{
              backgroundColor: CRIMSON,
              transitionTimingFunction: "var(--ease-out)",
            }}
          >
            Start a Conversation
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-foreground"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className="lg:hidden fixed inset-0 top-16 bg-white z-40 transition-all duration-300"
        style={{
          opacity: mobileOpen ? 1 : 0,
          transform: mobileOpen ? "translateY(0)" : "translateY(-16px)",
          pointerEvents: mobileOpen ? "auto" : "none",
          transitionTimingFunction: "var(--ease-out)",
        }}
      >
        <nav className="flex flex-col p-6 gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 px-2 text-sm font-mono font-medium uppercase tracking-[0.08em] text-muted-foreground hover:text-foreground border-b border-gray-100 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 px-5 py-3 text-white text-sm font-mono font-medium uppercase tracking-[0.08em] rounded-full text-center hover:opacity-90 transition-all duration-200"
            style={{ backgroundColor: CRIMSON }}
          >
            Start a Conversation
          </a>
        </nav>
      </div>
    </header>
  );
}
