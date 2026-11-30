import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Layers,
  Atom,
  Brain,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

interface Stage {
  n: string;
  label: string;      // uppercase mono label
  stat: string;       // big number or word
  sub: string;        // small sub-label
  detail: string;     // shown on hover
  icon: React.ComponentType<{
    size?: number;
    className?: string;
    strokeWidth?: number;
    style?: React.CSSProperties;
  }>;
  color: string;
  tint: string;
}

const stages: Stage[] = [
  {
    n: "01",
    label: "Raw Input",
    stat: "11",
    sub: "account signals",
    detail:
      "Profile picture presence, follower and following counts, username composition, bio activity, and account privacy — collected as structured signal values.",
    icon: Camera,
    color: "#f97316",
    tint: "rgba(249, 115, 22, 0.08)",
  },
  {
    n: "02",
    label: "Feature Map",
    stat: "15",
    sub: "engineered features",
    detail:
      "Raw values are normalized and enriched with domain-motivated features: follower-to-following ratio, posts per follower, and structural composition metrics.",
    icon: Layers,
    color: "#ec4899",
    tint: "rgba(236, 72, 153, 0.08)",
  },
  {
    n: "03",
    label: "Quantum Layer",
    stat: "51-D",
    sub: "encoded vector",
    detail:
      "Features pass through angle encoding and interaction-inspired terms — the mathematical idea behind quantum feature maps, applied on classical hardware.",
    icon: Atom,
    color: "#8b5cf6",
    tint: "rgba(139, 92, 246, 0.08)",
  },
  {
    n: "04",
    label: "Classifier",
    stat: "XGB",
    sub: "gradient-boosted trees",
    detail:
      "The encoded representation is evaluated by the trained XGBoost classifier, which identifies patterns commonly associated with suspicious accounts.",
    icon: Brain,
    color: "#0ea5e9",
    tint: "rgba(14, 165, 233, 0.08)",
  },
  {
    n: "05",
    label: "Decision",
    stat: "Real/Fake",
    sub: "with confidence",
    detail:
      "FakeGuard produces a final classification with a confidence estimate and per-feature SHAP contribution for full transparency.",
    icon: ShieldCheck,
    color: "#10b981",
    tint: "rgba(16, 185, 129, 0.08)",
  },
];

/* ─────────────────────────────────────────────
   Animated flowing dots across the connecting line
   ───────────────────────────────────────────── */
function FlowDots() {
  const dotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dotsRef.current;
    if (!el) return;
    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      const dots = el.querySelectorAll<HTMLDivElement>("[data-dot]");
      dots.forEach((dot, i) => {
        const offset = (i * 0.25) % 1;
        const t = ((elapsed * 0.35 + offset) % 1);
        dot.style.left = `${t * 100}%`;
        dot.style.opacity = String(
          0.35 + 0.65 * Math.sin(t * Math.PI)
        );
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={dotsRef}
      className="absolute inset-0 pointer-events-none hidden md:block"
    >
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          data-dot
          className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
          style={{
            background:
              "linear-gradient(90deg, #f97316, #ec4899, #8b5cf6, #0ea5e9, #10b981)",
            boxShadow: "0 0 8px rgba(139, 92, 246, 0.5)",
          }}
        />
      ))}
    </div>
  );
}

export function DecisionPipeline() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div>
      {/* ═══════════════════════════════════════
          Unified pipeline diagram container
         ═══════════════════════════════════════ */}
      <div
        className="rounded-2xl border border-border overflow-hidden relative"
        style={{
          background:
            "linear-gradient(180deg, #fdfbf6 0%, #ffffff 100%)",
          boxShadow: "0 20px 50px -30px rgba(180,83,9,0.15)",
        }}
      >
        {/* Top label strip */}
        <div className="px-6 py-4 border-b border-border bg-bg-muted/40 flex items-center gap-2.5">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#ec4899]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6]" />
          </div>
          <span className="text-[10.5px] font-mono font-semibold uppercase tracking-widest text-text-muted">
            Investigation Engine · Deterministic Pipeline
          </span>
          <span className="ml-auto text-[10px] font-mono text-text-faint uppercase tracking-widest hidden sm:inline">
            v1.0
          </span>
        </div>

        {/* The 5 columns */}
        <div className="relative p-6 md:p-8">
          {/* Connecting line behind columns */}
          <div className="absolute left-[10%] right-[10%] top-[58px] h-px bg-border hidden md:block" />

          {/* Flowing dots on the line */}
          <div className="absolute left-[10%] right-[10%] top-[57px] h-1.5 hidden md:block">
            <FlowDots />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-3 relative">
            {stages.map((s, i) => {
              const Icon = s.icon;
              const isHovered = hovered === i;

              return (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.45 }}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  animate={{ y: isHovered ? -6 : 0 }}
                  className="relative group cursor-pointer"
                >
                  {/* Icon badge — centered above the line */}
                  <div className="flex justify-center mb-3">
                    <motion.div
                      animate={{
                        scale: isHovered ? 1.1 : 1,
                        boxShadow: isHovered
                          ? `0 0 0 6px ${s.color}22, 0 10px 20px -8px ${s.color}66`
                          : `0 0 0 4px ${s.color}15, 0 4px 10px -4px ${s.color}33`,
                      }}
                      transition={{ duration: 0.25 }}
                      className="w-14 h-14 rounded-2xl flex items-center justify-center relative"
                      style={{
                        background: s.color,
                        border: "3px solid #ffffff",
                      }}
                    >
                      <Icon
                        size={20}
                        className="text-white"
                        strokeWidth={2}
                      />
                    </motion.div>
                  </div>

                  {/* Column content */}
                  <div className="text-center px-1">
                    <div
                      className="text-[10px] font-mono font-bold uppercase tracking-[0.14em] mb-1.5"
                      style={{ color: s.color }}
                    >
                      {s.label}
                    </div>
                    <div
                      className="text-[22px] md:text-[24px] font-bold tracking-tight metric leading-none mb-1 transition-colors"
                      style={{ color: isHovered ? s.color : "#14161a" }}
                    >
                      {s.stat}
                    </div>
                    <div className="text-[10.5px] text-text-muted leading-tight">
                      {s.sub}
                    </div>
                  </div>

                  {/* Arrow to next column */}
                  {i < stages.length - 1 && (
                    <div className="hidden md:flex absolute top-[50px] -right-2.5 items-center justify-center z-10">
                      <div className="w-5 h-5 rounded-full bg-bg-surface border border-border flex items-center justify-center">
                        <ArrowRight
                          size={10}
                          className="text-text-muted"
                          strokeWidth={2.4}
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Decision indicator row (only under the last column on desktop) */}
          <div className="hidden md:grid md:grid-cols-5 gap-3 mt-4">
            <div />
            <div />
            <div />
            <div />
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#1f5c3d]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                  Genuine
                </span>
                <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#8a2c1c]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e11d48]" />
                  Fake
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          Hover detail card (below the diagram)
         ═══════════════════════════════════════ */}
      <div className="mt-6 min-h-[100px]">
        <AnimatePresence mode="wait">
          {hovered === null ? (
            <motion.div
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-center py-6 text-[12.5px] text-text-muted"
            >
              Hover any stage above to see what happens inside.
            </motion.div>
          ) : (
            <motion.div
              key={hovered}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-xl border overflow-hidden"
              style={{
                borderColor: `${stages[hovered].color}33`,
                background: `linear-gradient(135deg, ${stages[hovered].tint} 0%, #ffffff 70%)`,
              }}
            >
              <div className="p-5 md:p-6 flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: stages[hovered].color }}
                >
                  {(() => {
                    const Icon = stages[hovered].icon;
                    return (
                      <Icon size={17} className="text-white" strokeWidth={2} />
                    );
                  })()}
                </div>
                <div className="min-w-0">
                  <div
                    className="text-[10px] font-mono font-bold uppercase tracking-widest mb-1"
                    style={{ color: stages[hovered].color }}
                  >
                    Stage {stages[hovered].n} · {stages[hovered].label}
                  </div>
                  <p className="text-[13.5px] text-text-secondary leading-relaxed max-w-2xl">
                    {stages[hovered].detail}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}