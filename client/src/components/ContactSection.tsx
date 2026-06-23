import { useState } from "react";
import { AnimateIn } from "./AnimateIn";
import { ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";

const interests = [
  "Partnership",
  "Investment",
  "Product Collaboration",
  "Technology Project",
  "Early Access",
  "Other",
];

const CRIMSON = "oklch(0.55 0.22 15)";

export function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    organization: "",
    interest: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email";
    if (!form.interest) errs.interest = "Please select an interest";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitted(true);
    toast.success("Message sent! We'll be in touch soon.");
  };

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  if (submitted) {
    return (
      <section id="contact" className="py-24 lg:py-32">
        <div className="container">
          <AnimateIn>
            <div className="max-w-lg mx-auto text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ backgroundColor: "oklch(0.55 0.16 155 / 0.1)" }}
              >
                <Check size={28} style={{ color: "oklch(0.55 0.16 155)" }} />
              </div>
              <h2 className="text-3xl font-extrabold mb-4" style={{ color: "oklch(0.2 0.02 260)" }}>
                Thank you for reaching out.
              </h2>
              <p className="text-lg text-muted-foreground">
                We've received your message and will get back to you soon. In the
                meantime, explore our vision and approach above.
              </p>
            </div>
          </AnimateIn>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Copy */}
          <div>
            <AnimateIn>
              <span
                className="inline-block font-mono text-xs uppercase tracking-[0.12em] mb-4"
                style={{ color: "oklch(0.55 0.16 155)" }}
              >
                07 — Contact
              </span>
            </AnimateIn>

            <AnimateIn delay={60}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6">
                <span style={{ color: "oklch(0.2 0.02 260)" }}>Build with</span>{" "}
                <span style={{ color: CRIMSON }}>Creaovation.</span>
              </h2>
            </AnimateIn>

            <AnimateIn delay={120}>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-md">
                We are open to conversations with collaborators, partners, early
                customers, investors, builders, and organizations exploring
                technology driven opportunities.
              </p>
            </AnimateIn>

            <AnimateIn delay={180}>
              <div className="flex flex-wrap gap-2">
                {["Partnerships", "Investment", "Technology", "Advisory"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 text-xs font-mono uppercase tracking-[0.08em] text-muted-foreground rounded-full"
                      style={{ backgroundColor: "rgba(0,0,0,0.04)" }}
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </AnimateIn>
          </div>

          {/* Right: Form */}
          <AnimateIn delay={200} direction="right">
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-gray-200 rounded-xl p-7 lg:p-8 space-y-5"
            >
              {/* Name */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-[0.08em] text-muted-foreground mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className="w-full px-4 py-3 border rounded-lg text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 transition-all duration-200"
                  style={{
                    backgroundColor: "rgba(0,0,0,0.02)",
                    borderColor: errors.name ? "#ef4444" : "#e5e5e5",
                    ...(errors.name ? {} : {}),
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = CRIMSON;
                    e.currentTarget.style.boxShadow = `0 0 0 3px oklch(0.55 0.22 15 / 0.1)`;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = errors.name ? "#ef4444" : "#e5e5e5";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-[0.08em] text-muted-foreground mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className="w-full px-4 py-3 border rounded-lg text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 transition-all duration-200"
                  style={{
                    backgroundColor: "rgba(0,0,0,0.02)",
                    borderColor: errors.email ? "#ef4444" : "#e5e5e5",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = CRIMSON;
                    e.currentTarget.style.boxShadow = `0 0 0 3px oklch(0.55 0.22 15 / 0.1)`;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = errors.email ? "#ef4444" : "#e5e5e5";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                  placeholder="you@company.com"
                />
                {errors.email && (
                  <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors.email}</p>
                )}
              </div>

              {/* Organization */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-[0.08em] text-muted-foreground mb-2">
                  Organization
                </label>
                <input
                  type="text"
                  value={form.organization}
                  onChange={(e) => update("organization", e.target.value)}
                  className="w-full px-4 py-3 border rounded-lg text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 transition-all duration-200"
                  style={{
                    backgroundColor: "rgba(0,0,0,0.02)",
                    borderColor: "#e5e5e5",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = CRIMSON;
                    e.currentTarget.style.boxShadow = `0 0 0 3px oklch(0.55 0.22 15 / 0.1)`;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#e5e5e5";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                  placeholder="Your company or organization"
                />
              </div>

              {/* Interest */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-[0.08em] text-muted-foreground mb-2">
                  I am interested in *
                </label>
                <div className="flex flex-wrap gap-2">
                  {interests.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => update("interest", opt)}
                      className="px-4 py-2 text-xs font-mono uppercase tracking-[0.06em] rounded-full border transition-all duration-200"
                      style={{
                        backgroundColor: form.interest === opt ? CRIMSON : "transparent",
                        color: form.interest === opt ? "white" : "oklch(0.5 0.02 260)",
                        borderColor: form.interest === opt ? CRIMSON : "#e5e5e5",
                        transitionTimingFunction: "var(--ease-out)",
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {errors.interest && (
                  <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors.interest}</p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-white text-sm font-mono font-medium uppercase tracking-[0.08em] rounded-full hover:opacity-90 active:scale-[0.97] transition-all duration-200"
                style={{
                  backgroundColor: CRIMSON,
                  transitionTimingFunction: "var(--ease-out)",
                }}
              >
                Start a Conversation
                <ArrowRight size={16} />
              </button>
            </form>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
