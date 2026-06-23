import { AnimateIn } from "./AnimateIn";
import { ArrowRight, ChevronDown } from "lucide-react";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663653871546/QKvaNdHpdkGyHtn8Xy9CMV/hero-ecosystem-fTkKe6pNTJndRSk7xYSBnN.webp";
const CRIMSON = "oklch(0.55 0.22 15)";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 lg:pt-0 overflow-hidden">
      {/* Subtle dot grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, #1A1A2E 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Content */}
          <div className="max-w-xl">
            <AnimateIn delay={0}>
              <span
                className="inline-block px-4 py-1.5 text-xs font-mono font-medium uppercase tracking-[0.12em] rounded-full mb-6"
                style={{
                  backgroundColor: "oklch(0.55 0.16 155 / 0.1)",
                  color: "oklch(0.55 0.16 155)",
                }}
              >
                Technology Venture Builder
              </span>
            </AnimateIn>

            <AnimateIn delay={80}>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-extrabold leading-[1.08] tracking-tight mb-6" style={{ color: "oklch(0.2 0.02 260)" }}>
                Building technology{" "}
                <span style={{ color: CRIMSON }}>driven ventures</span>{" "}
                for a changing world.
              </h1>
            </AnimateIn>

            <AnimateIn delay={160}>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-8 max-w-md">
                Creaovation is a venture company that applies creative innovation
                and modern technology to build products, platforms, and solutions
                across diverse industries.
              </p>
            </AnimateIn>

            <AnimateIn delay={240}>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#vision"
                  className="inline-flex items-center gap-2 px-6 py-3 text-white text-sm font-mono font-medium uppercase tracking-[0.08em] rounded-full hover:opacity-90 active:scale-[0.97] transition-all duration-200"
                  style={{
                    backgroundColor: CRIMSON,
                    transitionTimingFunction: "var(--ease-out)",
                  }}
                >
                  Explore Our Vision
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-gray-200 text-foreground text-sm font-mono font-medium uppercase tracking-[0.08em] rounded-full hover:bg-gray-50 active:scale-[0.97] transition-all duration-200"
                  style={{ transitionTimingFunction: "var(--ease-out)" }}
                >
                  Partner With Us
                </a>
              </div>
            </AnimateIn>
          </div>

          {/* Right: Hero Visual */}
          <AnimateIn delay={200} direction="right">
            <div className="relative">
              <img
                src={HERO_IMG}
                alt="Creaovation ecosystem — interconnected industries and ventures"
                className="w-full rounded-2xl"
              />
              {/* Subtle glow behind image */}
              <div
                className="absolute -inset-4 rounded-3xl -z-10 blur-2xl"
                style={{ background: "linear-gradient(135deg, oklch(0.55 0.22 15 / 0.05), oklch(0.55 0.16 155 / 0.05), oklch(0.72 0.14 85 / 0.05))" }}
              />
            </div>
          </AnimateIn>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce" style={{ color: "rgba(0,0,0,0.2)" }}>
        <ChevronDown size={20} />
      </div>
    </section>
  );
}
