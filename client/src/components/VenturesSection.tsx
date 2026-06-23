import { useState } from "react";
import { AnimateIn } from "./AnimateIn";
import { Lightbulb, FlaskConical, Package, Building, Handshake } from "lucide-react";

const tabs = [
  {
    id: "ideas",
    label: "Ideas",
    icon: Lightbulb,
    title: "Where it starts",
    description:
      "Every venture begins with a question worth answering. We explore emerging problems, unmet needs, and technology-enabled possibilities across industries. Ideas are captured, evaluated, and refined before they move forward.",
    items: ["Problem identification", "Market signal analysis", "Concept validation", "Opportunity mapping"],
  },
  {
    id: "experiments",
    label: "Experiments",
    icon: FlaskConical,
    title: "Testing assumptions",
    description:
      "Before committing resources, we run focused experiments. Rapid prototypes, user interviews, and technical feasibility studies help us separate signal from noise and validate core hypotheses.",
    items: ["Rapid prototyping", "User research", "Technical feasibility", "Market testing"],
  },
  {
    id: "products",
    label: "Products",
    icon: Package,
    title: "Building solutions",
    description:
      "Validated ideas become real products. We design, develop, and ship technology solutions that solve specific problems — from MVPs to production-ready platforms built for scale.",
    items: ["Product design", "Engineering sprints", "MVP development", "Launch strategy"],
  },
  {
    id: "ventures",
    label: "Ventures",
    icon: Building,
    title: "Scaling impact",
    description:
      "Products that demonstrate traction can become standalone ventures. We provide the operational backbone, strategic direction, and capital allocation to help new companies grow.",
    items: ["Business formation", "Growth strategy", "Team building", "Capital planning"],
  },
  {
    id: "partnerships",
    label: "Partnerships",
    icon: Handshake,
    title: "Building together",
    description:
      "Some of our best work happens in collaboration. We partner with organizations, investors, and builders who share our vision of using technology to create meaningful value.",
    items: ["Strategic alliances", "Joint ventures", "Investment partnerships", "Advisory relationships"],
  },
];

export function VenturesSection() {
  const [active, setActive] = useState("ideas");
  const activeTab = tabs.find((t) => t.id === active)!;

  return (
    <section id="ventures" className="py-24 lg:py-32">
      <div className="container">
        <AnimateIn>
          <span
            className="inline-block font-mono text-xs uppercase tracking-[0.12em] mb-4"
            style={{ color: "oklch(0.65 0.2 30)" }}
          >
            05 — Venture Studio
          </span>
        </AnimateIn>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 mb-12">
          <AnimateIn delay={60}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              <span style={{ color: "oklch(0.2 0.02 260)" }}>A home for</span>{" "}
              <span className="text-muted-foreground">many ideas.</span>
            </h2>
          </AnimateIn>
          <AnimateIn delay={120}>
            <p className="text-lg text-muted-foreground leading-relaxed lg:pt-3">
              Creaovation is designed to hold multiple ventures over time. Some
              ideas may become products. Some may become platforms. Some may become
              companies. The mission stays the same: use creative innovation and
              technology to build what the future needs next.
            </p>
          </AnimateIn>
        </div>

        <AnimateIn delay={180}>
          {/* Tab triggers */}
          <div className="flex flex-wrap gap-1 mb-0">
            {tabs.map((tab) => {
              const isActive = active === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActive(tab.id)}
                  className="flex items-center gap-2 px-5 py-3 text-sm font-mono font-medium uppercase tracking-[0.06em] rounded-t-xl transition-all duration-200"
                  style={{
                    backgroundColor: isActive ? "white" : "rgba(0,0,0,0.03)",
                    color: isActive ? "oklch(0.2 0.02 260)" : "oklch(0.5 0.02 260)",
                    border: isActive ? "1px solid #e5e5e5" : "1px solid transparent",
                    borderBottom: isActive ? "1px solid white" : "1px solid transparent",
                    transitionTimingFunction: "var(--ease-out)",
                  }}
                >
                  <tab.icon size={16} />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab content */}
          <div className="bg-white border border-gray-200 rounded-b-xl rounded-tr-xl p-8 lg:p-10">
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  {activeTab.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {activeTab.description}
                </p>
              </div>
              <div>
                <span className="block font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground mb-4">
                  Key Activities
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {activeTab.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm text-foreground"
                      style={{ backgroundColor: "rgba(0,0,0,0.03)" }}
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: "oklch(0.55 0.22 15)" }}
                      />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
