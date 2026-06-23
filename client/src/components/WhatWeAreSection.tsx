import { AnimateIn } from "./AnimateIn";
import { Rocket, Cpu, Globe } from "lucide-react";

const cards = [
  {
    icon: Rocket,
    title: "Venture Building",
    description: "We develop ideas into products, platforms, and companies — from concept to launch.",
    iconColor: "oklch(0.55 0.22 15)",
    bgColor: "oklch(0.55 0.22 15 / 0.1)",
    accentColor: "oklch(0.55 0.22 15)",
  },
  {
    icon: Cpu,
    title: "Technology Leverage",
    description: "We use software, AI, automation, data, and digital infrastructure to solve real problems at scale.",
    iconColor: "oklch(0.55 0.16 155)",
    bgColor: "oklch(0.55 0.16 155 / 0.1)",
    accentColor: "oklch(0.55 0.16 155)",
  },
  {
    icon: Globe,
    title: "Cross Industry Innovation",
    description: "We are not limited to one sector. We build wherever technology can unlock meaningful value.",
    iconColor: "oklch(0.72 0.14 85)",
    bgColor: "oklch(0.72 0.14 85 / 0.12)",
    accentColor: "oklch(0.72 0.14 85)",
  },
];

export function WhatWeAreSection() {
  return (
    <section id="vision" className="py-24 lg:py-32">
      <div className="container">
        <AnimateIn>
          <span
            className="inline-block font-mono text-xs uppercase tracking-[0.12em] mb-4"
            style={{ color: "oklch(0.55 0.22 15)" }}
          >
            01 — What We Are
          </span>
        </AnimateIn>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 mb-16">
          <AnimateIn delay={60}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              <span style={{ color: "oklch(0.2 0.02 260)" }}>Not one product.</span>{" "}
              <span className="text-muted-foreground">A platform for building.</span>
            </h2>
          </AnimateIn>
          <AnimateIn delay={120}>
            <p className="text-lg text-muted-foreground leading-relaxed lg:pt-3">
              Creaovation exists to explore problems, design solutions, and launch
              technology powered ventures across industries. Our work may touch
              cybersecurity, AI, education, business operations, healthcare, finance,
              future risk, digital infrastructure, and other markets where technology
              can create meaningful value.
            </p>
          </AnimateIn>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((card, i) => (
            <AnimateIn key={card.title} delay={60 * (i + 1)}>
              <div
                className="group relative p-7 bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300"
                style={{ transitionTimingFunction: "var(--ease-out)" }}
              >
                {/* Accent top bar */}
                <div
                  className="absolute top-0 left-6 right-6 h-[2px] rounded-b opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: card.accentColor }}
                />
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center mb-5"
                  style={{ backgroundColor: card.bgColor }}
                >
                  <card.icon size={22} style={{ color: card.iconColor }} />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {card.title}
                </h3>
                <p className="text-muted-foreground text-[15px] leading-relaxed">
                  {card.description}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
