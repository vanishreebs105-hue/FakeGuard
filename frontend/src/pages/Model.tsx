import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Atom,
  Brain,
  Eye,
  Sparkles,
  ScanSearch,
} from "lucide-react";

import { Reveal } from "../components/Reveal";
import { DecisionPipeline } from "../components/DecisionPipeline";
import { CompactMetrics } from "../components/CompactMetrics";
import { DecisionJourney } from "../components/DecisionJourney";

function PopCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Decorative abstract signal dots for the hero */
function HeroSignalVisual() {
  const dots = [
    { x: "8%",  y: "20%", size: 6,  color: "#405de6", delay: 0 },
    { x: "18%", y: "60%", size: 4,  color: "#5851db", delay: 0.4 },
    { x: "28%", y: "35%", size: 8,  color: "#8134af", delay: 0.8 },
    { x: "40%", y: "70%", size: 5,  color: "#0f3a3f", delay: 1.2 },
    { x: "52%", y: "25%", size: 7,  color: "#405de6", delay: 1.6 },
    { x: "64%", y: "55%", size: 4,  color: "#5851db", delay: 2.0 },
    { x: "76%", y: "40%", size: 9,  color: "#8134af", delay: 2.4 },
    { x: "88%", y: "65%", size: 5,  color: "#0f3a3f", delay: 2.8 },
    { x: "95%", y: "30%", size: 6,  color: "#405de6", delay: 3.2 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Connecting curves */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.15]" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path
          d="M 8 20 Q 25 55, 40 70 T 76 40 T 95 30"
          fill="none"
          stroke="#8134af"
          strokeWidth="0.3"
        />
      </svg>

      {dots.map((d, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: d.x,
            top: d.y,
            width: d.size,
            height: d.size,
            background: d.color,
            opacity: 0.55,
          }}
          animate={{
            opacity: [0.35, 0.7, 0.35],
            scale: [1, 1.25, 1],
          }}
          transition={{
            duration: 3 + (i % 3),
            repeat: Infinity,
            delay: d.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export function Model() {
  return (
    <div>
      {/* ── HERO ──────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* Base gradient — subtle blue/indigo depth (different from Technology's coral) */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#eef1f9] via-[#f4f1f9] to-[#f0f4f9]" />

        {/* Faint node grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(64,93,230,0.8) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Abstract signal visual */}
        <HeroSignalVisual />

        <div className="container-content relative pt-16 pb-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xs font-semibold uppercase tracking-[0.14em] text-[#405de6]">
                Detection Intelligence
              </span>
              <Sparkles size={12} className="text-[#8134af]" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.05] text-text-primary mb-5 text-balance">
              How FakeGuard makes a decision.
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed max-w-xl text-pretty">
              A quantum-inspired feature representation works with machine
              learning to identify patterns associated with suspicious
              Instagram accounts.
            </p>
          </div>
        </div>
      </section>

      {/* ── PIPELINE ──────────────────────────────── */}
      <section className="bg-bg-base border-y border-border">
        <div className="container-content py-16 md:py-20">
          <Reveal>
            <div className="mb-12 max-w-2xl">
              <div className="eyebrow mb-3">From profile to decision</div>
              <h2 className="heading-2 mb-3 text-balance">
                A five-stage intelligence flow.
              </h2>
              <p className="body">
                Each Instagram account travels through the same deterministic
                pipeline — from raw signal to a fully explainable decision.
                Click any stage to see what happens inside.
              </p>
            </div>
          </Reveal>

          <DecisionPipeline />
        </div>
      </section>

      {/* ── WHY THIS APPROACH ──────────────────────── */}
      <section className="bg-bg-muted border-b border-border">
        <div className="container-content py-16 md:py-20">
          <Reveal>
            <div className="mb-12 max-w-2xl">
              <div className="eyebrow mb-3">Design rationale</div>
              <h2 className="heading-2 mb-3 text-balance">
                Why this approach?
              </h2>
              <p className="body">
                Three architectural decisions shape how FakeGuard evaluates an
                account.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Atom,
                title: "Quantum-Inspired Representation",
                description:
                  "Transforms account characteristics into a richer representation before classification, improving separability between patterns.",
                color: "#8134af",
                tint: "rgba(129, 52, 175, 0.08)",
              },
              {
                icon: Brain,
                title: "Machine Learning Classification",
                description:
                  "XGBoost evaluates the encoded characteristics and identifies patterns commonly associated with fake accounts.",
                color: "#405de6",
                tint: "rgba(64, 93, 230, 0.08)",
              },
              {
                icon: Eye,
                title: "Interpretable Decision",
                description:
                  "The system converts the model's output into an understandable account-level result with per-feature contribution.",
                color: "#0f3a3f",
                tint: "rgba(15, 58, 63, 0.08)",
              },
            ].map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.title} delay={i * 0.08}>
                  <PopCard className="h-full">
                    <div
                      className="card p-7 h-full relative overflow-hidden"
                      style={{
                        background: `linear-gradient(135deg, ${c.tint} 0%, transparent 60%)`,
                      }}
                    >
                      <div
                        className="w-11 h-11 rounded-lg flex items-center justify-center mb-5"
                        style={{ background: c.color }}
                      >
                        <Icon size={19} className="text-white" strokeWidth={1.9} />
                      </div>
                      <h3 className="text-[15px] font-semibold text-text-primary tracking-tight mb-3">
                        {c.title}
                      </h3>
                      <p className="text-[13.5px] text-text-secondary leading-relaxed">
                        {c.description}
                      </p>
                    </div>
                  </PopCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── MODEL VALIDATION ───────────────────────── */}
      <section className="bg-bg-base border-b border-border">
        <div className="container-content py-16 md:py-20">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <div className="eyebrow mb-3">Model validation</div>
              <h2 className="heading-2 mb-3 text-balance">
                Quality indicators.
              </h2>
              <p className="body">
                Performance indicators are calculated from the model evaluation
                pipeline and reflect its ability to distinguish between account
                classes.
              </p>
            </div>
          </Reveal>

          <div className="card p-8 md:p-10">
            <CompactMetrics />
          </div>
        </div>
      </section>

      {/* ── DECISION JOURNEY ───────────────────────── */}
      <section className="relative overflow-hidden bg-bg-muted border-b border-border">
        {/* Subtle background shape */}
        <div
          className="absolute -right-40 -top-40 w-[500px] h-[500px] rounded-full opacity-[0.06] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, #405de6 0%, transparent 70%)",
          }}
        />

        <div className="container-content py-16 md:py-20 relative">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-12 items-start">
            <Reveal>
              <div className="lg:sticky lg:top-24">
                <div className="eyebrow mb-3">From signals to insight</div>
                <h2 className="heading-2 mb-4 text-balance">
                  The complete decision journey.
                </h2>
                <p className="body mb-6 max-w-lg text-pretty">
                  Every FakeGuard prediction follows the same transparent path.
                  Click any stage to understand what happens at each step.
                </p>
                <Link to="/analyze" className="btn btn-primary group">
                  <ScanSearch size={15} />
                  Try it on an account
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card p-6 md:p-8">
                <DecisionJourney />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────── */}
      <section className="bg-bg-base">
        <div className="container-content py-20 md:py-24 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="eyebrow mb-3">Next Step</div>
            <h2 className="heading-2 mb-4 text-balance">
              Ready to inspect an account?
            </h2>
            <p className="lede mb-8 text-pretty">
              Let FakeGuard evaluate the profile characteristics and generate
              an intelligent classification.
            </p>
            <Link to="/analyze" className="btn btn-primary btn-lg group">
              Analyze an Account
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}