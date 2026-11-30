import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { Reveal } from "./Reveal";

type Band = "cream" | "surface" | "sage" | "olive" | "dark";

interface SectionProps {
  id?: string;
  band?: Band;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  align?: "left" | "center";
  className?: string;
}

const bandClass: Record<Band, string> = {
  cream: "bg-bg-base",
  surface: "bg-bg-surface",
  sage: "bg-bg-sage",
  olive: "bg-bg-olive",
  dark: "bg-accent text-white",
};

export function Section({
  id,
  band = "cream",
  eyebrow,
  title,
  description,
  children,
  align = "left",
  className,
}: SectionProps) {
  const isDark = band === "dark";

  return (
    <section
      id={id}
      className={cn("py-20 md:py-28", bandClass[band], className)}
    >
      <div className="container-content">
        {(eyebrow || title || description) && (
          <Reveal>
            <div
              className={cn(
                "mb-12 max-w-3xl",
                align === "center" && "mx-auto text-center"
              )}
            >
              {eyebrow && (
                <div
                  className={cn(
                    "eyebrow mb-3",
                    isDark && "text-white/70"
                  )}
                >
                  {eyebrow}
                </div>
              )}
              {title && (
                <h2
                  className={cn(
                    "heading-2 mb-4 text-balance",
                    isDark && "text-white"
                  )}
                >
                  {title}
                </h2>
              )}
              {description && (
                <p
                  className={cn(
                    "lede text-pretty",
                    isDark && "text-white/80"
                  )}
                >
                  {description}
                </p>
              )}
            </div>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}