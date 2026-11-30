import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Target,
  Zap,
  Search,
  Award,
  TrendingUp,
} from "lucide-react";
import { getMetrics } from "../lib/api";

interface MetricDef {
  key: "accuracy" | "precision" | "recall" | "f1" | "roc_auc";
  label: string;
  sub: string;
  color: string;
  tint: string;
  border: string;
  icon: React.ComponentType<{
    size?: number;
    className?: string;
    strokeWidth?: number;
  }>;
}

const METRICS: MetricDef[] = [
  { key: "accuracy",  label: "Accuracy",  sub: "Correct predictions",   color: "#405de6", tint: "rgba(64, 93, 230, 0.06)",  border: "rgba(64, 93, 230, 0.20)",  icon: Target },
  { key: "precision", label: "Precision", sub: "Fake call reliability", color: "#5851db", tint: "rgba(88, 81, 219, 0.06)",  border: "rgba(88, 81, 219, 0.20)",  icon: Zap },
  { key: "recall",    label: "Recall",    sub: "Fake catch rate",       color: "#8134af", tint: "rgba(129, 52, 175, 0.06)", border: "rgba(129, 52, 175, 0.20)", icon: Search },
  { key: "f1",        label: "F1 Score",  sub: "Precision–recall balance", color: "#0f3a3f", tint: "rgba(15, 58, 63, 0.06)", border: "rgba(15, 58, 63, 0.20)",  icon: Award },
  { key: "roc_auc",   label: "ROC-AUC",   sub: "Class separation",      color: "#0a2c30", tint: "rgba(10, 44, 48, 0.06)",  border: "rgba(10, 44, 48, 0.20)",  icon: TrendingUp },
];

interface RingProps {
  value: number;
  color: string;
  delay: number;
  size?: number;
}

function Ring({ value, color, delay, size = 108 }: RingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState(0);

  const stroke = 6;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - Math.min(value, 1));

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1400, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  const center = size / 2;

  return (
    <div ref={ref} className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#ece7db"
          strokeWidth={stroke}
        />
        {/* Progress */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ delay: 0.2 + delay, duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Inner glow + value */}
      <div
        className="absolute inset-[10px] rounded-full flex items-center justify-center"
        style={{
          background: `radial-gradient(circle, ${color}10 0%, transparent 70%)`,
        }}
      >
        <span
          className="font-bold tracking-tight metric"
          style={{
            color,
            fontSize: size > 100 ? "20px" : "17px",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {display.toFixed(3)}
        </span>
      </div>
    </div>
  );
}

export function CompactMetrics() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getMetrics>> | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const m = await getMetrics();
        if (!cancelled) setData(m);
      } catch {
        if (!cancelled) setError(true);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  if (error) {
    return (
      <div className="text-center text-[13px] text-text-muted py-8">
        Model validation metrics are temporarily unavailable.
      </div>
    );
  }

  if (!data) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-44 rounded-xl bg-bg-muted/50 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {METRICS.map((m, i) => {
        const Icon = m.icon;
        const value = data.metrics[m.key];

        return (
          <motion.div
            key={m.key}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="relative rounded-xl border p-5 flex flex-col items-center text-center transition-shadow duration-200"
            style={{
              background: `linear-gradient(180deg, ${m.tint} 0%, #ffffff 80%)`,
              borderColor: m.border,
              boxShadow: `0 4px 16px -8px ${m.color}25`,
            }}
          >
            {/* Icon badge */}
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
              style={{ background: `${m.color}15`, color: m.color }}
            >
              <Icon size={15} strokeWidth={2} />
            </div>

            {/* Ring */}
            <Ring value={value} color={m.color} delay={i * 0.08} size={108} />

            {/* Labels */}
            <div className="mt-4">
              <div className="text-[13px] font-semibold tracking-tight text-text-primary">
                {m.label}
              </div>
              <div className="text-2xs text-text-muted mt-0.5">
                {m.sub}
              </div>
            </div>

            {/* Bottom accent line */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-12 rounded-t-full"
              style={{ background: m.color }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}