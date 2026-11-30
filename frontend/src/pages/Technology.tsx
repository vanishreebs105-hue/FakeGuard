import { Link } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Database,
  Cpu,
  Atom,
  Brain,
  Eye,
  Server,
  Layers,
  Sparkles,
  Camera,
  BarChart3,
  GitBranch,
} from "lucide-react";

import { Reveal } from "../components/Reveal";

const pipeline = [
  { n: "01", title: "Account Data", description: "Measurable characteristics of an Instagram account are provided as input.", icon: Camera, accent: "from-[#f5a483] to-[#eb8b6c]" },
  { n: "02", title: "Feature Extraction", description: "Raw inputs are augmented with engineered ratios and composition features.", icon: Layers, accent: "from-[#eb8b6c] to-[#e4829c]" },
  { n: "03", title: "Quantum-Inspired Encoding", description: "Features are mapped into a higher-dimensional space via angle and interaction encoding.", icon: Atom, accent: "from-[#e4829c] to-[#b078c4]" },
  { n: "04", title: "ML Analysis", description: "An XGBoost classifier evaluates the encoded feature vector to estimate the probability of fraud.", icon: Brain, accent: "from-[#b078c4] to-[#0f3a3f]" },
  { n: "05", title: "Explainable Result", description: "SHAP values reveal exactly which features drove the model's decision.", icon: Eye, accent: "from-[#0f3a3f] to-[#0a2c30]" },
];

const stack = [
  { icon: Cpu, title: "XGBoost", category: "Machine Learning", description: "Gradient-boosted decision trees trained on the quantum-inspired feature space. Chosen for its interpretability and performance on tabular data." },
  { icon: Atom, title: "Quantum-Inspired Encoding", category: "Feature Engineering", description: "Angle encoding and pairwise interaction terms augment 15 base features into a 51-dimensional representation for improved separability." },
  { icon: Eye, title: "SHAP", category: "Explainability", description: "SHapley Additive exPlanations compute the contribution of each feature to every prediction — giving per-account transparency." },
  { icon: Server, title: "FastAPI", category: "Backend", description: "Async Python web framework serving REST endpoints with automatic OpenAPI documentation and Pydantic validation." },
  { icon: Layers, title: "React + TypeScript", category: "Frontend", description: "Component-based SPA with type-safe API communication and a modular design system." },
  { icon: BarChart3, title: "Three.js / R3F", category: "Visualization", description: "Real-time WebGL rendering for the interactive shield visualization on the home page." },
];

const dataProcessingPoints = [
  "Column normalization and cleaning of raw feature values",
  "Domain-motivated feature engineering (follower/following ratio, posts per follower)",
  "Log transformation to handle heavy skew in count features",
  "Robust scaling before quantum-inspired encoding",
];

const quantumPoints = [
  "Angle encoding: features scaled to [0, π] then expressed as sin/cos pairs",
  "Entanglement-inspired interactions: pairwise products of the top features",
  "Feature space grows from 15 → 51 dimensions",
  "Improves class separability while remaining classically computable",
];

const TECH_COLORS = [
  "#f97316",
  "#ec4899",
  "#8b5cf6",
  "#0ea5e9",
  "#10b981",
  "#f59e0b",
];

function TechTile({
  icon: Icon,
  title,
  category,
  description,
  color,
}: {
  icon: React.ComponentType<{
    size?: number;
    className?: string;
    strokeWidth?: number;
  }>;
  title: string;
  category: string;
  description: string;
  color: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{ y: hovered ? -6 : 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="relative rounded-xl border overflow-hidden h-full cursor-default"
      style={{
        borderColor: hovered ? `${color}44` : "#e8e4d9",
        background: hovered
          ? `linear-gradient(180deg, ${color}10 0%, #ffffff 65%)`
          : "#ffffff",
        boxShadow: hovered
          ? `0 14px 34px -14px ${color}55`
          : "0 1px 2px rgba(20,22,26,0.04)",
        transition: "background 0.3s, border-color 0.3s, box-shadow 0.3s",
      }}
    >
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 right-0 h-[3px] origin-left"
        style={{ background: color }}
      />
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <motion.div
            animate={{
              scale: hovered ? 1.08 : 1,
              boxShadow: hovered
                ? `0 0 0 5px ${color}20, 0 6px 16px -6px ${color}66`
                : `0 0 0 3px ${color}12`,
            }}
            transition={{ duration: 0.25 }}
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{ background: color }}
          >
            <Icon size={18} className="text-white" strokeWidth={1.9} />
          </motion.div>
          <span
            className="text-[10px] font-mono font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full"
            style={{ color, background: `${color}12` }}
          >
            {category}
          </span>
        </div>
        <h3
          className="text-[16px] font-semibold tracking-tight mb-3 transition-colors"
          style={{ color: hovered ? color : "#14161a" }}
        >
          {title}
        </h3>
        <AnimatePresence initial={false}>
          {hovered ? (
            <motion.p
              key="desc"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="text-[13px] text-text-secondary leading-relaxed overflow-hidden"
            >
              {description}
            </motion.p>
          ) : (
            <motion.div
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-1.5 text-[11px] text-text-faint"
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: color }}
              />
              Hover to learn more
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function Technology() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[#e4ead4]">
        <div
          aria-hidden
          className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full blur-3xl opacity-50"
          style={{
            background:
              "radial-gradient(circle, rgba(223, 228, 201, 0.60) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full blur-3xl opacity-40"
          style={{
            background:
              "radial-gradient(circle, rgba(250, 235, 200, 0.55) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,58,63,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(15,58,63,0.6) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="container-content relative pt-16 pb-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xs font-semibold uppercase tracking-[0.16em] text-accent">
                Technology
              </span>
              <span className="w-8 h-px bg-accent/40" />
              <Sparkles size={12} className="text-coral" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-[52px] font-semibold tracking-tight leading-[1.05] text-text-primary mb-5 text-balance">
              How FakeGuard detects fake accounts.
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed max-w-xl text-pretty">
              A five-stage pipeline that transforms account characteristics
              into a machine-learning prediction — with a quantum-inspired
              encoding step in the middle and full explainability at the end.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-bg-base">
        <div className="container-content py-16 md:py-20">
          <Reveal>
            <div className="mb-12 max-w-2xl">
              <div className="eyebrow mb-3">The Pipeline</div>
              <h2 className="heading-2 mb-3 text-balance">
                Five stages from input to explanation.
              </h2>
              <p className="body">
                Every prediction passes through the same deterministic pipeline.
                No hidden steps, no black boxes.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {pipeline.map((stage, i) => {
              const Icon = stage.icon;
              return (
                <Reveal key={stage.n} delay={i * 0.08}>
                  <motion.div whileHover={{ y: -6, scale: 1.015 }} transition={{ type: "spring", stiffness: 300, damping: 22 }} className="relative h-full">
                    <div className="card p-5 h-full flex flex-col hover:border-border-strong transition-colors">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stage.accent} flex items-center justify-center mb-4 shadow-sm`}>
                        <Icon size={17} className="text-white" strokeWidth={2} />
                      </div>
                      <div className="step-num mb-2">{stage.n}</div>
                      <h3 className="text-[14px] font-semibold text-text-primary tracking-tight mb-2 leading-snug">
                        {stage.title}
                      </h3>
                      <p className="text-[12px] text-text-secondary leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                    {i < pipeline.length - 1 && (
                      <div className="hidden md:flex absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-bg-surface border border-border items-center justify-center z-10 -translate-y-1/2">
                        <ArrowRight size={11} className="text-text-muted" strokeWidth={2.4} />
                      </div>
                    )}
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-bg-muted">
        <div className="container-content py-16 md:py-20">
          <Reveal>
            <div className="mb-12 max-w-2xl">
              <div className="eyebrow mb-3">Core Technologies</div>
              <h2 className="heading-2 mb-3 text-balance">
                Built on a modern, explainable stack.
              </h2>
              <p className="body">
                Every component is chosen for a specific reason — accuracy,
                interpretability, or developer experience.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {stack.map((tech, i) => {
              const Icon = tech.icon;
              const color = TECH_COLORS[i % TECH_COLORS.length];
              return (
                <Reveal key={tech.title} delay={i * 0.05}>
                  <TechTile
                    icon={Icon}
                    title={tech.title}
                    category={tech.category}
                    description={tech.description}
                    color={color}
                  />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-bg-base">
        <div className="container-content py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Reveal>
              <div className="card p-7 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-lg bg-olive-100 flex items-center justify-center">
                    <Database size={16} className="text-olive-700" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="eyebrow mb-0.5">Stage 01 · 02</div>
                    <h3 className="text-[16px] font-semibold text-text-primary tracking-tight">
                      Data Processing
                    </h3>
                  </div>
                </div>
                <p className="text-[13px] text-text-secondary leading-relaxed mb-5">
                  Raw account values are normalized and enriched with
                  domain-motivated features before entering the model.
                </p>
                <ul className="space-y-3">
                  {dataProcessingPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[13px] text-text-secondary leading-relaxed">
                      <span className="w-1 h-1 rounded-full bg-olive-500 mt-2 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card p-7 h-full relative overflow-hidden">
                <div
                  className="absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-20 pointer-events-none"
                  style={{ background: "radial-gradient(circle, #b078c4 0%, transparent 70%)" }}
                />
                <div className="relative flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#e4829c] to-[#b078c4] flex items-center justify-center">
                    <Atom size={16} className="text-white" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="eyebrow mb-0.5">Stage 03</div>
                    <h3 className="text-[16px] font-semibold text-text-primary tracking-tight">
                      Quantum-Inspired Encoding
                    </h3>
                  </div>
                </div>
                <p className="relative text-[13px] text-text-secondary leading-relaxed mb-5">
                  Classical features are mapped into a quantum-inspired
                  higher-dimensional space to improve separability — without
                  requiring quantum hardware.
                </p>
                <ul className="relative space-y-3">
                  {quantumPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[13px] text-text-secondary leading-relaxed">
                      <span className="w-1 h-1 rounded-full bg-[#b078c4] mt-2 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-bg-muted border-y border-border">
        <div className="container-content py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <Reveal>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-md bg-accent-subtle flex items-center justify-center">
                    <Eye size={14} className="text-accent" strokeWidth={2} />
                  </div>
                  <span className="eyebrow !mb-0">Stage 05</span>
                </div>
                <h2 className="heading-2 mb-4 text-balance">
                  Every prediction is explainable.
                </h2>
                <p className="body mb-4 max-w-lg text-pretty">
                  FakeGuard doesn't just output a verdict — it shows{" "}
                  <strong className="text-text-primary">
                    which features pushed the model in which direction
                  </strong>{" "}
                  and by how much.
                </p>
                <p className="body mb-6 max-w-lg text-pretty">
                  SHAP values provide this at the individual prediction level.
                  Researchers, auditors, and end users can all inspect the
                  reasoning behind any classification.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link to="/analyze" className="btn btn-primary">
                    Try it live <ArrowRight size={15} />
                  </Link>
                  <Link to="/model" className="btn btn-secondary">
                    View model metrics
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card p-6">
                <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
                  <GitBranch size={13} className="text-text-muted" />
                  <span className="text-[12px] font-semibold text-text-primary uppercase tracking-wider">
                    Sample Contributions
                  </span>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Profile picture present", value: 0.281, dir: "left" },
                    { label: "Follower / following ratio", value: 0.164, dir: "right" },
                    { label: "Post count", value: 0.098, dir: "right" },
                    { label: "Digit ratio in username", value: 0.045, dir: "right" },
                    { label: "External URL present", value: 0.031, dir: "left" },
                  ].map((item, i) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="text-[12px] text-text-secondary w-40 shrink-0 truncate">
                        {item.label}
                      </div>
                      <div className="relative flex-1 h-2 rounded-full bg-bg-muted overflow-hidden">
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border-strong/50" />
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${Math.min(item.value * 220, 62)}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + i * 0.1, duration: 0.7 }}
                          className={`absolute top-0 bottom-0 rounded-full ${
                            item.dir === "right" ? "left-1/2 bg-[#a83214]" : "right-1/2 bg-[#1f6b45]"
                          }`}
                        />
                      </div>
                      <div className={`text-[11px] font-mono w-14 text-right ${item.dir === "right" ? "text-[#8a2c1c]" : "text-[#1f5c3d]"}`}>
                        {item.dir === "right" ? "+" : ""}
                        {item.value.toFixed(3)}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-border text-2xs text-text-muted font-mono">
                  Illustrative values — actual output shown per prediction on the Analyze page.
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      </div>
      );
    }