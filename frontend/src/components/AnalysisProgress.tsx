import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2 } from "lucide-react";

export const ANALYSIS_STAGES = [
  "Collecting account features",
  "Extracting characteristics",
  "Running detection model",
  "Evaluating risk",
  "Generating explanation",
] as const;

interface AnalysisProgressProps {
  currentStage: number;
  visible: boolean;
}

export function AnalysisProgress({
  currentStage,
  visible,
}: AnalysisProgressProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="card overflow-hidden"
        >
          {/* Top edge accent */}
          <div className="h-0.5 bg-ig-ring" />

          <div className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <Loader2 size={14} className="text-coral animate-spin" />
              <span className="text-[13px] font-medium text-text-primary">
                Analysis in progress
              </span>
            </div>

            <div className="space-y-3">
              {ANALYSIS_STAGES.map((stage, i) => {
                const done = i < currentStage;
                const active = i === currentStage;

                return (
                  <motion.div
                    key={stage}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: done || active ? 1 : 0.4, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 flex items-center justify-center shrink-0">
                      {done ? (
                        <Check size={13} className="text-genuine" strokeWidth={2.5} />
                      ) : active ? (
                        <Loader2 size={13} className="text-coral animate-spin" />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-border-strong" />
                      )}
                    </div>
                    <span
                      className={
                        done
                          ? "text-[13px] text-text-muted line-through decoration-text-faint"
                          : active
                          ? "text-[13px] text-text-primary font-medium"
                          : "text-[13px] text-text-faint"
                      }
                    >
                      {stage}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Progress bar */}
            <div className="mt-6 h-1 bg-bg-muted rounded-full overflow-hidden">
              <motion.div
                animate={{
                  width: `${((currentStage + 1) / ANALYSIS_STAGES.length) * 100}%`,
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-gradient-to-r from-coral via-ig-pink to-ig-purple"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}