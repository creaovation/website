import { AnimateIn } from "./AnimateIn";
import {
  Shield,
  Brain,
  GraduationCap,
  Briefcase,
  HeartPulse,
  TrendingUp,
  AlertTriangle,
  Server,
  Smartphone,
  Building2,
} from "lucide-react";

const industries = [
  { icon: Shield, name: "Cybersecurity", desc: "Protecting digital assets and building trust in an increasingly connected world." },
  { icon: Brain, name: "Artificial Intelligence", desc: "Applying intelligent systems to automate decisions and unlock new capabilities." },
  { icon: GraduationCap, name: "Education", desc: "Transforming how people learn through adaptive and accessible technology." },
  { icon: Briefcase, name: "Business Operations", desc: "Streamlining workflows and enabling smarter organizational decision making." },
  { icon: HeartPulse, name: "Healthcare", desc: "Improving patient outcomes through data driven diagnostics and digital tools." },
  { icon: TrendingUp, name: "Financial Technology", desc: "Modernizing financial services with secure, scalable digital infrastructure." },
  { icon: AlertTriangle, name: "Future Risk", desc: "Anticipating and mitigating emerging threats through predictive technology." },
  { icon: Server, name: "Digital Infrastructure", desc: "Building the foundational systems that power modern digital experiences." },
  { icon: Smartphone, name: "Consumer Technology", desc: "Creating products that simplify and enrich everyday digital interactions." },
  { icon: Building2, name: "Enterprise Software", desc: "Developing robust platforms that scale with organizational complexity." },
];

export function IndustriesSection() {
  return (
    <section id="industries" className="py-24 lg:py-32 relative overflow-hidden" style={{ backgroundColor: "#f7f5f2" }}>
      {/* Subtle geometric pattern instead of image */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: "radial-gradient(circle, #1A1A2E 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="container relative z-10">
        <AnimateIn>
          <span
            className="inline-block font-mono text-xs uppercase tracking-[0.12em] mb-4"
            style={{ color: "oklch(0.55 0.16 155)" }}
          >
            02 — Industries
          </span>
        </AnimateIn>

        <AnimateIn delay={60}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4 max-w-2xl">
            <span style={{ color: "oklch(0.2 0.02 260)" }}>Built for diverse industries.</span>{" "}
            <span className="text-muted-foreground">Connected by technology.</span>
          </h2>
        </AnimateIn>

        <AnimateIn delay={120}>
          <p className="text-lg text-muted-foreground mb-14 max-w-xl">
            We identify opportunities across sectors where technology can create
            meaningful, lasting value.
          </p>
        </AnimateIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {industries.map((ind, i) => (
            <AnimateIn key={ind.name} delay={40 * (i + 1)}>
              <div
                className="group p-5 bg-white rounded-xl border border-gray-200 hover:shadow-md transition-all duration-300 cursor-default"
                style={{ transitionTimingFunction: "var(--ease-out)" }}
              >
                <ind.icon
                  size={20}
                  className="mb-3 transition-colors duration-300"
                  style={{ color: "#888" }}
                  onMouseEnter={() => {}}
                />
                <h3 className="text-sm font-bold text-foreground mb-1.5">
                  {ind.name}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {ind.desc}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
