import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2 } from "lucide-react";

export const ANALYSIS_STAGES = [
  "Collecting account signals",
  "Analyzing profile characteristics",
  "Evaluating behavioral patterns",
  "Running model inference",
  "Generating risk assessment",
] as const;

interface AnalysisProgressProps {
  /** Index of the currently running stage (0-based). -1 = not started. */
  currentStage: number;
  visible: boolean;
}

export function AnalysisProgress({ currentStage, visible }: AnalysisProgressProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="card p-6"
        >
          <div className="eyebrow mb-4">Analysis in Progress</div>

          <div className="space-y-3">
            {ANALYSIS_STAGES.map((stage, i) => {
              const done = i < currentStage;
              const active = i === currentStage;

              return (
                <motion.div
                  key={stage}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{
                    opacity: done || active ? 1 : 0.35,
                    x: 0,
                  }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-5 h-5 shrink-0 flex items-center justify-center">
                    {done ? (
                      <Check size={14} className="text-genuine" />
                    ) : active ? (
                      <Loader2
                        size={14}
                        className="text-accent animate-spin"
                      />
                    ) : (
                      <div className="w-1.5 h-1.5 rounded-full bg-border-strong" />
                    )}
                  </div>
                  <div
                    className={`text-sm ${
                      done
                        ? "text-text-secondary line-through decoration-text-faint"
                        : active
                        ? "text-text-primary font-medium"
                        : "text-text-muted"
                    }`}
                  >
                    {stage}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}