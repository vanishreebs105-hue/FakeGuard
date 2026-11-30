import { motion, AnimatePresence } from "framer-motion";

interface AnalyzeOverlayProps {
  visible: boolean;
  stage: number;      // 0..4, or -1
  stageLabels: readonly string[];
}

export function AnalyzeOverlay({
  visible,
  stage,
  stageLabels,
}: AnalyzeOverlayProps) {
  const activeLabel =
    stage >= 0 && stage < stageLabels.length
      ? stageLabels[stage]
      : "Preparing analysis…";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{
            backdropFilter: "blur(14px) saturate(0.8)",
            WebkitBackdropFilter: "blur(14px) saturate(0.8)",
            background:
              "linear-gradient(135deg, rgba(255, 255, 255, 0.88) 0%, rgba(253, 245, 235, 0.92) 50%, rgba(252, 240, 244, 0.88) 100%)",
          }}
        >
          {/* Soft radial glows in corners */}
          <div
            aria-hidden
            className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full blur-3xl opacity-[0.35] pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(245, 133, 41, 0.35) 0%, transparent 70%)",
            }}
          />
          <div
            aria-hidden
            className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full blur-3xl opacity-[0.35] pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(129, 52, 175, 0.30) 0%, transparent 70%)",
            }}
          />

          {/* Center content */}
          <div className="relative flex flex-col items-center">
            {/* Big rotating gradient ring */}
            <div className="relative w-32 h-32 mb-8">
              {/* Outer glow ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, #f58529 0%, #feda77 25%, #dd2a7b 55%, #8134af 85%, #f58529 100%)",
                  padding: "4px",
                  WebkitMask:
                    "radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 6px))",
                  mask: "radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 6px))",
                }}
              />

              {/* Middle faint ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-4 rounded-full border-2 border-dashed"
                style={{ borderColor: "rgba(221, 42, 123, 0.28)" }}
              />

              {/* Inner pulsing dot */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.9, 1, 0.9],
                  }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
                  style={{
                    background:
                      "linear-gradient(135deg, #f58529 0%, #dd2a7b 55%, #8134af 100%)",
                  }}
                >
                  <motion.span
                    key={stage}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="text-white font-bold text-[18px] metric"
                  >
                    {stage >= 0 ? String(stage + 1).padStart(2, "0") : "00"}
                  </motion.span>
                </motion.div>
              </div>
            </div>

            {/* Stage label */}
            <motion.div
              key={activeLabel}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="text-center max-w-md px-6"
            >
              <div
                className="text-2xl sm:text-3xl font-semibold tracking-tight mb-3"
                style={{
                  background:
                    "linear-gradient(135deg, #f58529 0%, #dd2a7b 55%, #8134af 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {activeLabel}
              </div>
              <div className="text-[13px] text-text-muted">
                Please wait while FakeGuard evaluates the account.
              </div>
            </motion.div>

            {/* Stage progress dots */}
            <div className="flex items-center gap-1.5 mt-6">
              {stageLabels.map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    width: i === stage ? 22 : 6,
                    opacity: i <= stage ? 1 : 0.35,
                    backgroundColor:
                      i < stage
                        ? "#10b981"
                        : i === stage
                        ? "#dd2a7b"
                        : "#d4c9b5",
                  }}
                  transition={{ duration: 0.3 }}
                  className="h-1.5 rounded-full"
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}