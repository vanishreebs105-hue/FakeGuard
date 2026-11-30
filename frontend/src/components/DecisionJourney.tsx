import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Camera, Activity, Layers, Atom, Brain, ShieldCheck } from "lucide-react";

const steps = [
  { icon: Camera, title: "Account profile", detail: "The system receives the account's measurable characteristics — profile presence, follower patterns, username structure, and activity signals." },
  { icon: Activity, title: "Behavioural & profile characteristics", detail: "Values are normalized and enriched with domain-motivated ratios that capture behavioral patterns characteristic of fake accounts." },
  { icon: Layers, title: "Feature representation", detail: "The enriched feature vector is assembled into a structured, machine-readable representation ready for modeling." },
  { icon: Atom, title: "Quantum-inspired encoding", detail: "A quantum-inspired transformation maps the feature vector into a higher-dimensional space, increasing separability between genuine and suspicious patterns." },
  { icon: Brain, title: "XGBoost", detail: "The trained classifier evaluates the encoded representation and estimates the probability the account belongs to the suspicious class." },
  { icon: ShieldCheck, title: "FakeGuard decision", detail: "The model outputs a classification, confidence score, and per-feature SHAP explanation — making the decision transparent and auditable." },
];

export function DecisionJourney() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="relative">
      {/* Vertical line */}
      <div
        className="absolute left-[22px] top-3 bottom-3 w-px"
        style={{
          background:
            "linear-gradient(180deg, rgba(64,93,230,0.35), rgba(129,52,175,0.35), rgba(15,58,63,0.35))",
        }}
      />

      <div className="space-y-1">
        {steps.map((s, i) => {
          const Icon = s.icon;
          const open = openIdx === i;
          const isPast = openIdx !== null && i < openIdx;

          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
            >
              <button
                onClick={() => setOpenIdx(open ? null : i)}
                className="relative w-full text-left flex items-start gap-4 py-3 group"
              >
                {/* Node */}
                <motion.div
                  animate={{
                    scale: open ? 1.08 : 1,
                    borderColor: open || isPast ? "#405de6" : "#e8e4d9",
                    backgroundColor: open ? "#405de6" : "#ffffff",
                  }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 w-11 h-11 rounded-full border-2 flex items-center justify-center shrink-0"
                >
                  <Icon
                    size={16}
                    strokeWidth={2}
                    className={open ? "text-white" : "text-text-muted"}
                  />
                </motion.div>

                {/* Label + chevron */}
                <div className="flex-1 min-w-0 pt-2">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-[14px] font-semibold tracking-tight transition-colors ${
                        open ? "text-text-primary" : "text-text-secondary group-hover:text-text-primary"
                      }`}
                    >
                      {s.title}
                    </span>
                    <motion.span
                      animate={{ rotate: open ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-text-faint shrink-0"
                    >
                      <ChevronRight size={16} />
                    </motion.span>
                  </div>
                </div>
              </button>

              {/* Expanding detail */}
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="ml-[60px] pb-4 pr-4">
                      <p className="text-[13.5px] text-text-secondary leading-relaxed">
                        {s.detail}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}