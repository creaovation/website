import { AnimateIn } from "./AnimateIn";

const MISSION_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663653871546/QKvaNdHpdkGyHtn8Xy9CMV/mission-visual-PmohAsHErowgPxxsXZ2rZM.webp";

const stats = [
  { value: "10+", label: "Industry Verticals" },
  { value: "∞", label: "Ideas in Pipeline" },
  { value: "4", label: "Stage Process" },
  { value: "1", label: "Unified Mission" },
];

export function MissionSection() {
  return (
    <section className="py-24 lg:py-32" style={{ backgroundColor: "#f7f5f2" }}>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Visual */}
          <AnimateIn direction="left">
            <div className="relative">
              <img
                src={MISSION_IMG}
                alt="Creative innovation transforming into real ventures"
                className="w-full rounded-2xl shadow-lg"
              />
              <div
                className="absolute -inset-4 rounded-3xl -z-10 blur-2xl"
                style={{ background: "linear-gradient(135deg, oklch(0.55 0.22 15 / 0.06), oklch(0.72 0.14 85 / 0.06), oklch(0.55 0.16 155 / 0.06))" }}
              />
            </div>
          </AnimateIn>

          {/* Right: Content */}
          <div>
            <AnimateIn>
              <span
                className="inline-block font-mono text-xs uppercase tracking-[0.12em] mb-4"
                style={{ color: "oklch(0.55 0.22 15)" }}
              >
                06 — Mission
              </span>
            </AnimateIn>

            <AnimateIn delay={60}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6">
                <span style={{ color: "oklch(0.2 0.02 260)" }}>Creative innovation,</span>{" "}
                <span className="text-muted-foreground">built into real ventures.</span>
              </h2>
            </AnimateIn>

            <AnimateIn delay={120}>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Creaovation turns imagination into execution. We combine creative
                thinking, technology strategy, product design, and venture building
                to create practical solutions for emerging markets and future
                challenges.
              </p>
            </AnimateIn>

            <AnimateIn delay={180}>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="p-4 bg-white rounded-xl border border-gray-200">
                    <div
                      className="text-2xl font-extrabold mb-1"
                      style={{ color: "oklch(0.55 0.22 15)" }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs font-mono uppercase tracking-[0.08em] text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </div>
      </div>
    </section>
  );
}
