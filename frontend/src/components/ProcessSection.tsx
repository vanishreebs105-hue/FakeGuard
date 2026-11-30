import { useState } from "react";
import { motion } from "framer-motion";

const steps = [
  { n: "01", title: "Account Data",       desc: "Measurable characteristics are provided as input." },
  { n: "02", title: "Feature Extraction", desc: "Ratios and composition features are engineered." },
  { n: "03", title: "Quantum-Inspired",   desc: "Vector is mapped to a higher-dimensional space." },
  { n: "04", title: "ML Classification",  desc: "XGBoost evaluates the encoded feature vector." },
  { n: "05", title: "Risk Evaluation",    desc: "Predicted probability maps to a risk level." },
  { n: "06", title: "Explainable Result", desc: "SHAP reveals which features drove the decision." },
];

export function ProcessSection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="bg-bg-base border-y border-border">
      <div className="container-content py-20 md:py-28">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mb-14"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="text-2xs font-semibold uppercase tracking-[0.16em] text-coral">
              How it Works
            </span>
            <span className="w-8 h-px bg-coral/40" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-text-primary mb-5 text-balance">
            From signal to decision in six stages.
          </h2>
          <p className="text-[16px] text-text-secondary leading-relaxed max-w-xl">
            Every prediction follows the same deterministic pipeline. Hover any
            stage to see what happens inside.
          </p>
        </motion.div>

        {/* Light panel containing the pipeline */}
        <div className="rounded-2xl border border-border bg-bg-muted p-6 md:p-10">
          {/* Connector line behind nodes */}
          <div className="relative">
            <div className="absolute left-0 right-0 top-[34px] h-px bg-border-strong/40 hidden lg:block" />

            {/* Animated colored fill */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{
                width:
                  active === null ? "0%" : `${(active / (steps.length - 1)) * 100}%`,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-[34px] h-px hidden lg:block"
              style={{
                background:
                  "linear-gradient(90deg, #f97316, #ec4899, #8b5cf6, #0ea5e9, #10b981, #fbbf24)",
              }}
            />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-4">
              {steps.map((s, i) => {
                const isActive = active === i;
                const isPast = active !== null && i < active;

                // Each step gets its own pastel color
                const colors = [
                  "#f97316", // orange
                  "#ec4899", // pink
                  "#8b5cf6", // violet
                  "#0ea5e9", // sky
                  "#10b981", // emerald
                  "#f59e0b", // amber
                ];
                const color = colors[i];

                return (
                  <motion.button
                    key={s.n}
                    onMouseEnter={() => setActive(i)}
                    onMouseLeave={() => setActive(null)}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07, duration: 0.45 }}
                    animate={{ y: isActive ? -4 : 0 }}
                    className="text-left relative group"
                  >
                    {/* Node circle */}
                    <motion.div
                      animate={{
                        scale: isActive ? 1.12 : 1,
                        backgroundColor:
                          isActive || isPast ? color : "#ffffff",
                        borderColor: isActive || isPast ? color : "#d4cebb",
                        boxShadow: isActive
                          ? `0 0 0 6px ${color}22, 0 8px 20px -8px ${color}80`
                          : "0 1px 3px rgba(20,22,26,0.06)",
                      }}
                      transition={{ duration: 0.25 }}
                      className="relative w-16 h-16 rounded-full flex items-center justify-center mb-5 border-2"
                    >
                      <span
                        className="font-mono text-[13px] font-bold transition-colors"
                        style={{
                          color: isActive || isPast ? "#ffffff" : "#767a83",
                        }}
                      >
                        {s.n}
                      </span>
                    </motion.div>

                    <div className="text-[14px] font-semibold text-text-primary mb-1.5 leading-tight">
                      {s.title}
                    </div>
                    <div className="text-[12px] leading-relaxed text-text-secondary">
                      {s.desc}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}