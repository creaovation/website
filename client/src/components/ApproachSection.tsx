import { AnimateIn } from "./AnimateIn";
import { Search, PenTool, Hammer, TrendingUp } from "lucide-react";

const VENTURE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663653871546/QKvaNdHpdkGyHtn8Xy9CMV/venture-building-EBUN5P6kLJTcHuKrrgcBUN.webp";

const steps = [
  {
    num: "01",
    icon: Search,
    title: "Discover",
    description: "We identify problems, market shifts, user pain points, and future opportunities across industries.",
    color: "oklch(0.55 0.22 15)",
    bgColor: "oklch(0.55 0.22 15 / 0.1)",
  },
  {
    num: "02",
    icon: PenTool,
    title: "Design",
    description: "We shape concepts into usable, credible, and differentiated product ideas that solve real needs.",
    color: "oklch(0.65 0.2 30)",
    bgColor: "oklch(0.65 0.2 30 / 0.1)",
  },
  {
    num: "03",
    icon: Hammer,
    title: "Build",
    description: "We develop prototypes, MVPs, platforms, and technology solutions ready for the real world.",
    color: "oklch(0.55 0.16 155)",
    bgColor: "oklch(0.55 0.16 155 / 0.1)",
  },
  {
    num: "04",
    icon: TrendingUp,
    title: "Scale",
    description: "We turn validated ideas into sustainable ventures, products, or strategic partnerships.",
    color: "oklch(0.72 0.14 85)",
    bgColor: "oklch(0.72 0.14 85 / 0.12)",
  },
];

export function ApproachSection() {
  return (
    <section id="approach" className="py-24 lg:py-32">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Content */}
          <div>
            <AnimateIn>
              <span
                className="inline-block font-mono text-xs uppercase tracking-[0.12em] mb-4"
                style={{ color: "oklch(0.72 0.14 85)" }}
              >
                03 — Approach
              </span>
            </AnimateIn>

            <AnimateIn delay={60}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6" style={{ color: "oklch(0.2 0.02 260)" }}>
                How Creaovation builds
              </h2>
            </AnimateIn>

            <AnimateIn delay={120}>
              <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-md">
                A disciplined process that moves from insight to impact, turning
                raw ideas into technology ventures.
              </p>
            </AnimateIn>

            <div className="space-y-4">
              {steps.map((step, i) => (
                <AnimateIn key={step.title} delay={60 * (i + 2)}>
                  <div
                    className="group flex gap-5 p-5 rounded-xl border border-gray-200 bg-white hover:shadow-md transition-all duration-300"
                    style={{ transitionTimingFunction: "var(--ease-out)" }}
                  >
                    <div className="shrink-0">
                      <span
                        className="block font-mono text-xs font-semibold mb-1"
                        style={{ color: step.color }}
                      >
                        {step.num}
                      </span>
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: step.bgColor }}
                      >
                        <step.icon size={18} style={{ color: step.color }} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-foreground mb-1">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>

          {/* Right: Visual */}
          <AnimateIn delay={200} direction="right">
            <div className="relative lg:sticky lg:top-28">
              <img
                src={VENTURE_IMG}
                alt="Venture building process — from ideas to scaled products"
                className="w-full rounded-2xl shadow-lg"
              />
              <div
                className="absolute -inset-4 rounded-3xl -z-10 blur-2xl"
                style={{ background: "linear-gradient(135deg, oklch(0.72 0.14 85 / 0.06), oklch(0.55 0.22 15 / 0.06), oklch(0.55 0.16 155 / 0.06))" }}
              />
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
