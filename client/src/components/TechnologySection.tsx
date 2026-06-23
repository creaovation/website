import { AnimateIn } from "./AnimateIn";
import { Bot, Code2, ShieldCheck, BarChart3 } from "lucide-react";

const TECH_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663653871546/QKvaNdHpdkGyHtn8Xy9CMV/tech-abstract-NnP9N4R6LTmppzkJYcvgya.webp";

const pillars = [
  {
    icon: Bot,
    title: "AI and Automation",
    description: "Intelligent systems that learn, adapt, and automate complex workflows at scale.",
  },
  {
    icon: Code2,
    title: "Software and SaaS",
    description: "Cloud-native platforms built for reliability, performance, and rapid iteration.",
  },
  {
    icon: ShieldCheck,
    title: "Digital Trust and Security",
    description: "Secure-by-design architectures that protect data and build user confidence.",
  },
  {
    icon: BarChart3,
    title: "Data and Intelligence",
    description: "Turning raw information into actionable insights that drive better decisions.",
  },
];

export function TechnologySection() {
  return (
    <section
      id="technology"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ backgroundColor: "#0F1219" }}
    >
      {/* Background image */}
      <div className="absolute inset-0 opacity-30">
        <img src={TECH_IMG} alt="" className="w-full h-full object-cover" />
      </div>
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F1219]/80 via-[#0F1219]/60 to-[#0F1219]/90" />

      <div className="container relative z-10">
        <AnimateIn>
          <span
            className="inline-block font-mono text-xs uppercase tracking-[0.12em] mb-4"
            style={{ color: "oklch(0.72 0.14 85)" }}
          >
            04 — Technology
          </span>
        </AnimateIn>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 mb-16">
          <AnimateIn delay={60}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-white">
              Technology is{" "}
              <span style={{ color: "oklch(0.72 0.14 85)" }}>the leverage.</span>
            </h2>
          </AnimateIn>
          <AnimateIn delay={120}>
            <p className="text-lg leading-relaxed lg:pt-3" style={{ color: "rgba(255,255,255,0.6)" }}>
              Across every industry, Creaovation uses technology as the force
              multiplier. Our work can include AI systems, SaaS platforms,
              automation tools, secure digital products, data driven decision
              systems, and future ready infrastructure.
            </p>
          </AnimateIn>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {pillars.map((pillar, i) => (
            <AnimateIn key={pillar.title} delay={60 * (i + 1)}>
              <div
                className="group p-7 rounded-xl transition-all duration-300"
                style={{
                  border: "1px solid rgba(255,255,255,0.1)",
                  backgroundColor: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(8px)",
                  transitionTimingFunction: "var(--ease-out)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.03)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                }}
              >
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center mb-5"
                  style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                >
                  <pillar.icon size={22} style={{ color: "oklch(0.72 0.14 85)" }} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-[15px] leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                  {pillar.description}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
