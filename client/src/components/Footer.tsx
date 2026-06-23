const LOGO_URL = "/manus-storage/creaovation-logo_39898be9.webp";

const columns = [
  {
    title: "Company",
    links: [
      { label: "Vision", href: "#vision" },
      { label: "Approach", href: "#approach" },
      { label: "Labs", href: "#technology" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Focus Areas",
    links: [
      { label: "AI and Automation", href: "#technology" },
      { label: "Software and SaaS", href: "#technology" },
      { label: "Digital Trust", href: "#technology" },
      { label: "Future Risk", href: "#industries" },
      { label: "Cross Industry Ventures", href: "#ventures" },
    ],
  },
  {
    title: "Build With Us",
    links: [
      { label: "Partnerships", href: "#contact" },
      { label: "Investors", href: "#contact" },
      { label: "Builders", href: "#contact" },
      { label: "Advisors", href: "#contact" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "LinkedIn", href: "#" },
      { label: "X", href: "#" },
      { label: "GitHub", href: "#" },
      { label: "Email", href: "mailto:hello@creaovation.com" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="pt-16 pb-8" style={{ backgroundColor: "oklch(0.17 0.02 260)" }}>
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-14">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <a href="#" className="flex items-center gap-2.5 mb-4">
              <img src={LOGO_URL} alt="Creaovation" className="h-9 w-9" />
              <span className="text-lg font-bold text-white">Creaovation</span>
            </a>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
              Technology driven ventures for a changing world. Building products,
              platforms, and solutions across diverse industries.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4
                className="text-xs font-mono uppercase tracking-[0.12em] mb-4"
                style={{ color: "rgba(255,255,255,0.4)" }}
              >
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors duration-200"
                      style={{ color: "rgba(255,255,255,0.6)" }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = "white"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.6)"; }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            &copy; {new Date().getFullYear()} Creaovation. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-xs transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.3)" }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.6)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.3)"; }}
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.3)" }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.6)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.3)"; }}
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
