import { motion } from "framer-motion";
import { ScanSearch, Brain, ShieldAlert, Eye } from "lucide-react";

interface Highlight {
  n: string;
  headline: string;
  body: string;
  icon: React.ComponentType<{
    size?: number;
    className?: string;
    strokeWidth?: number;
    style?: React.CSSProperties;
  }>;
  color: string;
}

const highlights: Highlight[] = [
  {
    n: "01",
    headline: "Analyzes account signals",
    body: "Profile presence, follower and following ratios, username composition, bio activity, and account privacy — 11 measurable characteristics in total.",
    icon: ScanSearch,
    color: "#0f3a3f",
  },
  {
    n: "02",
    headline: "Detects fraudulent patterns",
    body: "A trained machine-learning classifier estimates the probability an account exhibits the same structural patterns observed in known fake accounts.",
    icon: Brain,
    color: "#1f5c3d",
  },
  {
    n: "03",
    headline: "Assigns a calibrated risk level",
    body: "Every prediction is mapped to one of three risk levels — low, moderate, or high — so the output is immediately interpretable.",
    icon: ShieldAlert,
    color: "#a14a2c",
  },
  {
    n: "04",
    headline: "Explains every prediction",
    body: "Each result is accompanied by per-feature contributions — showing exactly which characteristics pushed the model in which direction.",
    icon: Eye,
    color: "#8134af",
  },
];

function HighlightCell({
  item,
  index,
}: {
  item: Highlight;
  index: number;
}) {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      whileHover={{ y: -4 }}
      className="bg-bg-surface p-6 md:p-7 relative group"
    >
      {/* Top row — number + icon */}
      <div className="flex items-start justify-between mb-6">
        <span className="text-[10px] font-mono font-semibold tracking-widest text-text-faint">
          {item.n}
        </span>
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{ background: `${item.color}14` }}
        >
          <Icon size={16} strokeWidth={1.9} style={{ color: item.color }} />
        </div>
      </div>

      {/* Headline */}
      <h3 className="text-[15.5px] md:text-[16.5px] font-semibold tracking-tight text-text-primary mb-3 leading-snug">
        {item.headline}
      </h3>

      {/* Body */}
      <p className="text-[13px] text-text-secondary leading-relaxed">
        {item.body}
      </p>

      {/* Colored accent bar — reveals on hover */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
        style={{ background: item.color }}
      />
    </motion.div>
  );
}

export function HighlightsStrip() {
  return (
    <section className="bg-bg-base border-b border-border">
      <div className="container-content py-14 md:py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-10 flex items-end justify-between gap-6 flex-wrap"
        >
          <div>
            <div className="text-2xs font-semibold uppercase tracking-[0.16em] text-coral mb-2">
              Core Capabilities
            </div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-text-primary text-balance max-w-lg">
              What FakeGuard measures and decides.
            </h2>
          </div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-text-faint hidden sm:inline">
            V1.0 · Detection Engine
          </span>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden border border-border">
          {highlights.map((h, i) => (
            <HighlightCell key={h.n} item={h} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}