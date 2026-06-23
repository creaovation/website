import { useEffect, useRef, useState, type ReactNode } from "react";

interface AnimateInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
}

export function AnimateIn({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: AnimateInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Fallback: if IntersectionObserver doesn't fire within 2s, show anyway
    const fallbackTimer = setTimeout(() => setVisible(true), 2000 + delay);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
          clearTimeout(fallbackTimer);
        }
      },
      { threshold: 0.01, rootMargin: "50px 0px 50px 0px" }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, [delay]);

  const getTransform = () => {
    if (!visible) {
      switch (direction) {
        case "up": return "translateY(20px)";
        case "left": return "translateX(-20px)";
        case "right": return "translateX(20px)";
        case "none": return "none";
      }
    }
    return "none";
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: getTransform(),
        transition: `opacity 500ms cubic-bezier(0.23, 1, 0.32, 1) ${delay}ms, transform 500ms cubic-bezier(0.23, 1, 0.32, 1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}
