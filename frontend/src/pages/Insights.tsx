import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Radio,
  Sparkles,
  Clock,
  TrendingUp,
} from "lucide-react";

import { fetchHistory } from "../lib/api";
import { Database, Cpu, Rocket, ShieldCheck } from "lucide-react";
interface Item {
  id: number;
  created_at: string;
  prediction: number;
  label: string;
  confidence: number;
  fake_probability: number;
  input_summary: string;
}

/* ─────────────────────────────────────────────
   Warm, persistent background layer
   ───────────────────────────────────────────── */
function AmbientBackground() {
  return (
    <div
      aria-hidden
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
      style={{
        background:
          "linear-gradient(170deg, #fdf2e2 0%, #fbe7d0 30%, #f8ddc0 65%, #fdf0dc 100%)",
      }}
    >
      {/* Warm blob — top right */}
      <div
        className="absolute -top-40 right-[-120px] w-[640px] h-[640px] rounded-full blur-3xl opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(251,164,88,0.15) 0%, rgba(251,164,88,0.08) 45%, transparent 75%)",
        }}
      />
      {/* Warm blob — bottom left */}
      <div
        className="absolute bottom-[-200px] left-[-160px] w-[620px] h-[620px] rounded-full blur-3xl opacity-55"
        style={{
          background:
           "radial-gradient(circle, rgba(122,168,110,0.15) 0%, transparent 70%)"
        }}
      />
      {/* Faint signal waves */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 2000"
        preserveAspectRatio="none"
        style={{ opacity: 0.10 }}
      >
        <path
          d="M0,300 Q360,220 720,320 T1440,340"
          fill="none"
          stroke="#b45309"
          strokeWidth="1.4"
        />
        <path
          d="M0,700 Q360,620 720,720 T1440,740"
          fill="none"
          stroke="#ea7c2f"
          strokeWidth="1"
        />
        <path
          d="M0,1200 Q360,1120 720,1220 T1440,1240"
          fill="none"
          stroke="#d97706"
          strokeWidth="0.8"
        />
        <path
          d="M0,1600 Q360,1520 720,1620 T1440,1640"
          fill="none"
          stroke="#b45309"
          strokeWidth="0.6"
        />
      </svg>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Single timeline event — alternates sides
   ───────────────────────────────────────────── */
function TimelineEvent({
  item,
  index,
}: {
  item: Item;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isFake = item.prediction === 1;
  const isLeft = index % 2 === 0;

  const palette = isFake
    ? {
        dot: "#b91c1c",
        glow: "rgba(185, 28, 28, 0.25)",
        chip: "bg-[#fde8e6] text-[#7c2d12] border-[#f0c9b5]",
        accent: "#8a2c1c",
        verdict: "Potentially Fake",
      }
    : {
        dot: "#15803d",
        glow: "rgba(21, 128, 61, 0.22)",
        chip: "bg-[#e9eee2] text-[#1f5c3d] border-[#c4d1b6]",
        accent: "#1f5c3d",
        verdict: "Genuine",
      };

  const date = new Date(item.created_at);

  return (
    <div
      ref={ref}
      className="relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-6 items-center py-4 md:py-6"
    >
      {/* ── Left content (desktop) ── */}
      <div className={`hidden md:block ${isLeft ? "text-right" : ""}`}>
        {isLeft && <EventCard item={item} palette={palette} date={date} align="right" index={index} />}
      </div>

      {/* ── Spine node ── */}
      <div className="relative flex justify-center shrink-0 mx-auto md:mx-0">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          {/* Pulsing glow ring */}
          <div
            className="absolute inset-0 rounded-full animate-pulse"
            style={{ background: palette.glow, transform: "scale(1.8)" }}
          />
          {/* Node dot */}
          <div
            className="relative w-5 h-5 rounded-full border-[3px] border-bg-surface"
            style={{ background: palette.dot }}
          />
        </motion.div>
      </div>

      {/* ── Right content (desktop) ── */}
      <div className={`hidden md:block ${!isLeft ? "" : ""}`}>
        {!isLeft && <EventCard item={item} palette={palette} date={date} align="left" index={index} />}
      </div>

      {/* ── Mobile content (always on right) ── */}
      <div className="md:hidden pl-10">
        <EventCard item={item} palette={palette} date={date} align="left" index={index} />
      </div>
    </div>
  );
}

function EventCard({
  item,
  palette,
  date,
  align,
  index,
}: {
  item: Item;
  palette: { accent: string; chip: string; verdict: string };
  date: Date;
  align: "left" | "right";
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: align === "right" ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="inline-block max-w-[420px] w-full"
    >
      <div
        className="rounded-xl border bg-bg-surface/85 backdrop-blur-md p-5 transition-shadow hover:shadow-[0_16px_40px_-20px_rgba(180,83,9,0.35)]"
        style={{ borderColor: "#efd9bd" }}
      >
        {/* Header row */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span
              className="text-[10px] font-mono font-semibold"
              style={{ color: palette.accent }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="w-px h-3 bg-[#e5cda8]" />
            <span
              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-semibold uppercase tracking-wider ${palette.chip}`}
            >
              <span
                className="w-1 h-1 rounded-full"
                style={{ background: palette.accent }}
              />
              {palette.verdict}
            </span>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-text-muted">
            <Clock size={10} />
            {date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </div>
        </div>

        {/* Username */}
        <div className="font-mono text-[14px] text-text-primary truncate mb-3">
          {item.input_summary || `Analysis #${item.id}`}
        </div>

        {/* Confidence bar */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-1.5 rounded-full bg-[#f2e6d2] overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: `${item.confidence * 100}%` } : {}}
              transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full"
              style={{ background: palette.accent }}
            />
          </div>
          <div
            className="text-[12px] font-mono font-semibold shrink-0"
            style={{ color: palette.accent }}
          >
            {(item.confidence * 100).toFixed(1)}%
          </div>
        </div>

        <div className="mt-2 text-[10px] text-text-muted">
          {date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Main page
   ───────────────────────────────────────────── */
export function Insights() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchHistory(50);
        if (!cancelled) setItems(data.items ?? []);
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const total = items.length;
  const fakeCount = items.filter((i) => i.prediction === 1).length;
  const genuineCount = total - fakeCount;
  const avgConfidence =
    total > 0 ? items.reduce((s, i) => s + i.confidence, 0) / total : 0;
  const fakeRate = total > 0 ? (fakeCount / total) * 100 : 0;

  const INITIAL = 3;
  const visible = showAll ? items : items.slice(0, INITIAL);

  return (
    <div className="relative">
      <AmbientBackground />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative">
        {/* Soft amber/peach background for the hero band */}
<div
  aria-hidden
  className="absolute inset-0"
  style={{
    background:
      "linear-gradient(160deg, #fdfbf6 0%, #faf8f1 40%, #f7f4eb 100%)",
  }}
/>
{/* Faint grid overlay */}
<div
  aria-hidden
  className="absolute inset-0"
  style={{
    backgroundImage:
      "linear-gradient(90deg, rgba(46,102,58,0.08) 1px, transparent 1px)",
    backgroundSize: "80px 100%",
  }}
/>
{/* Warm glow blob top-right */}
<div
  aria-hidden
  className="absolute -top-40 -right-32 w-[500px] h-[500px] rounded-full blur-3xl opacity-[0.55] pointer-events-none"
  style={{
    background:
      "radial-gradient(circle, rgba(251,164,88,0.55) 0%, transparent 70%)",
  }}
/>
        <div className="container-content relative pt-16 pb-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xs font-semibold uppercase tracking-[0.16em] text-[#b45309]">
                Signal Trail
              </span>
              <span className="w-8 h-px bg-[#b45309]/40" />
              <Sparkles size={12} className="text-[#ea7c2f]" />
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-[58px] font-semibold tracking-tight leading-[1.02] text-text-primary mb-5 text-balance">
              Patterns across
              <br />
              analyzed accounts.
            </h1>

            <p className="text-[17px] text-[#5c4634] leading-relaxed max-w-xl text-pretty">
              Every prediction you run leaves a trace. This is the story of
              your analysis history — chronological, transparent, and drawn
              from real backend data.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════ SUMMARY STRIP ═══════════ */}
      <section className="relative overflow-hidden">
        <div className="container-content pb-14">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-[#efd9bd] bg-bg-surface/70 backdrop-blur-md overflow-hidden"
            style={{ boxShadow: "0 20px 50px -30px rgba(180,83,9,0.25)" }}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[#efd9bd]">
              {[
                { label: "Total analyzed", value: loading ? "—" : total, color: "#b45309", icon: Radio },
                { label: "Potentially fake", value: loading ? "—" : fakeCount, color: "#b91c1c", icon: AlertTriangle },
                { label: "Genuine", value: loading ? "—" : genuineCount, color: "#15803d", icon: Activity },
                { label: "Avg confidence", value: loading ? "—" : `${(avgConfidence * 100).toFixed(1)}%`, color: "#7c2d12", icon: TrendingUp },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.4 }}
                    className="p-5 md:p-6"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Icon size={13} style={{ color: s.color }} strokeWidth={2} />
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8a6a4a]">
                        {s.label}
                      </span>
                    </div>
                    <div
                      className="text-3xl font-bold tracking-tight metric"
                      style={{ color: s.color }}
                    >
                      {s.value}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {!loading && total > 0 && (
              <div className="border-t border-[#efd9bd] px-6 py-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8a6a4a]">
                    Detection distribution
                  </span>
                  <span className="text-[11px] font-mono text-[#8a6a4a]">
                    {fakeRate.toFixed(1)}% flagged
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-genuine-subtle flex">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${100 - fakeRate}%` }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-genuine"
                  />
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${fakeRate}%` }}
                    transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-suspicious"
                  />
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ═══════════ TIMELINE ═══════════ */}
      <section className="relative">
        <div className="container-content pb-16">
          <div className="mb-10 max-w-2xl">
            <div className="eyebrow mb-2 !text-[#b45309]">The Journey</div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary mb-2">
              Analysis timeline.
            </h2>
            <p className="text-[14px] text-[#5c4634] leading-relaxed">
              Scroll to follow your history chronologically. Each event shows
              the account, its verdict, and the model's confidence.
            </p>
          </div>

          {/* Loading skeleton */}
          {loading && (
            <div className="rounded-2xl border border-[#efd9bd] bg-bg-surface/60 p-12 text-center text-[13px] text-[#8a6a4a]">
              Loading your timeline…
            </div>
          )}

          {/* Empty state */}
          {!loading && (error || total === 0) && (
            <div className="rounded-2xl border border-[#efd9bd] bg-bg-surface/70 p-12 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#fdf0dc] border border-[#efd9bd] flex items-center justify-center mb-4">
                <Radio size={20} className="text-[#b45309]" />
              </div>
              <div className="text-[15px] font-semibold text-text-primary mb-1">
                No timeline yet
              </div>
              <p className="text-[13px] text-[#8a6a4a] mb-6 max-w-sm mx-auto">
                Run your first prediction and it will appear here — the
                beginning of your analysis story.
              </p>
              <Link to="/analyze" className="btn btn-primary">
                Analyze an Account <ArrowRight size={14} />
              </Link>
            </div>
          )}

          {/* Timeline */}
          {!loading && total > 0 && (
            <div className="relative">
              {/* Vertical spine */}
              <div
                className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden md:block"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(180,83,9,0.05) 0%, rgba(180,83,9,0.35) 8%, rgba(180,83,9,0.35) 92%, rgba(180,83,9,0.05) 100%)",
                }}
              />
              <div
                className="absolute left-[18px] top-0 bottom-0 w-px md:hidden"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(180,83,9,0.05) 0%, rgba(180,83,9,0.35) 8%, rgba(180,83,9,0.35) 92%, rgba(180,83,9,0.05) 100%)",
                }}
              />

              {/* Events */}
              <div className="relative">
                <AnimatePresence initial={false}>
                  {visible.map((item, i) => (
                    <TimelineEvent key={item.id} item={item} index={i} />
                  ))}
                </AnimatePresence>
              </div>

              {/* Footer with load more */}
              {total > INITIAL && (
                <div className="mt-10 flex justify-center">
                  <button
                    onClick={() => setShowAll((v) => !v)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#e0c9a8] bg-bg-surface/80 backdrop-blur-sm text-[13px] font-semibold text-[#b45309] hover:bg-bg-surface hover:border-[#b45309]/40 transition-colors"
                  >
                    {showAll ? (
                      <>
                        <ChevronUp size={14} />
                        Show fewer events
                      </>
                    ) : (
                      <>
                        <ChevronDown size={14} />
                        View all {total} events
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
{/* ═══════════ ABOUT THE DATA ═══════════ */}
<section className="relative">
  <div className="container-content pb-20">
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="eyebrow mb-2 !text-[#b45309]">
          About the Data
        </div>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary mb-3 text-balance">
          How FakeGuard was trained.
        </h2>
        <p className="text-[14.5px] text-[#5c4634] leading-relaxed max-w-2xl">
          FakeGuard is a research project — not a live Instagram
          integration. Here's exactly what powers its predictions, and
          what's reserved for future scope.
        </p>
      </div>

      {/* Two-column detail */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Training data */}
        <div className="rounded-2xl border border-[#efd9bd] bg-bg-surface/70 backdrop-blur-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#405de6]/10">
              <Database size={15} className="text-[#405de6]" strokeWidth={2} />
            </div>
            <h3 className="text-[15px] font-semibold text-text-primary tracking-tight">
              Training Data
            </h3>
          </div>
          <ul className="space-y-2.5 text-[13px] text-text-secondary leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#405de6] mt-2 shrink-0" />
              A balanced corpus of <strong className="text-text-primary">5,000</strong> labelled accounts
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#405de6] mt-2 shrink-0" />
              <span><strong className="text-text-primary">2,500 genuine</strong> + <strong className="text-text-primary">2,500 fake</strong> — no class bias</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#405de6] mt-2 shrink-0" />
              Eleven measurable account characteristics per sample
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#405de6] mt-2 shrink-0" />
              Sourced from a public research corpus — not scraped at runtime
            </li>
          </ul>
        </div>

        {/* Model artifacts */}
        <div className="rounded-2xl border border-[#efd9bd] bg-bg-surface/70 backdrop-blur-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#8134af]/10">
              <Cpu size={15} className="text-[#8134af]" strokeWidth={2} />
            </div>
            <h3 className="text-[15px] font-semibold text-text-primary tracking-tight">
              Model Artifacts
            </h3>
          </div>
          <ul className="space-y-2.5 text-[13px] text-text-secondary leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#8134af] mt-2 shrink-0" />
              Training runs once, offline — produces <code className="font-mono text-[11.5px] bg-bg-muted px-1.5 py-0.5 rounded">model.pkl</code>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#8134af] mt-2 shrink-0" />
              Encoder and feature metadata saved alongside
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#8134af] mt-2 shrink-0" />
              Backend loads these at startup — predictions run in milliseconds
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#8134af] mt-2 shrink-0" />
              No live dataset queries at inference time
            </li>
          </ul>
        </div>

        {/* How predictions work */}
        <div className="rounded-2xl border border-[#efd9bd] bg-bg-surface/70 backdrop-blur-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#0f3a3f]/10">
              <ShieldCheck size={15} className="text-[#0f3a3f]" strokeWidth={2} />
            </div>
            <h3 className="text-[15px] font-semibold text-text-primary tracking-tight">
              How Predictions Work
            </h3>
          </div>
          <ul className="space-y-2.5 text-[13px] text-text-secondary leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#0f3a3f] mt-2 shrink-0" />
              User-entered account characteristics are the input
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#0f3a3f] mt-2 shrink-0" />
              The trained model evaluates them against learned patterns
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#0f3a3f] mt-2 shrink-0" />
              Every result includes a confidence score and SHAP explanation
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#0f3a3f] mt-2 shrink-0" />
              Predictions are risk assessments — not definitive proof
            </li>
          </ul>
        </div>

        {/* Future scope */}
        <div className="rounded-2xl border border-[#efd9bd] bg-bg-surface/70 backdrop-blur-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#b45309]/10">
              <Rocket size={15} className="text-[#b45309]" strokeWidth={2} />
            </div>
            <h3 className="text-[15px] font-semibold text-text-primary tracking-tight">
              Future Scope
            </h3>
          </div>
          <ul className="space-y-2.5 text-[13px] text-text-secondary leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#b45309] mt-2 shrink-0" />
              Live account data through platform-permitted APIs
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#b45309] mt-2 shrink-0" />
              Behavioral and temporal feature expansion
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#b45309] mt-2 shrink-0" />
              Graph-based detection using follower networks
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-[#b45309] mt-2 shrink-0" />
              Continuous retraining as new patterns emerge
            </li>
          </ul>
        </div>
      </div>

      {/* Closing line */}
      <div className="mt-8 text-center">
        <p className="text-[13px] text-[#8a6a4a] italic max-w-2xl mx-auto">
          FakeGuard analyzes user-provided characteristics only. It does
          not connect to Instagram, does not scrape accounts, and does
          not store any credentials.
        </p>
      </div>
    </div>
  </div>
</section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="relative">
        <div className="container-content pb-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-[#e8d5b7] overflow-hidden relative"
            style={{
              background:
                "linear-gradient(135deg, #eaf3e4 0%, #dcebd2 45%, #cfe2c2 100%)",
            }}
          >
            <div
              className="absolute inset-0 opacity-[0.10]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(120,53,15,0.8) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
            <div className="relative px-8 py-12 md:px-12 md:py-14 flex flex-col md:flex-row md:items-center gap-8 justify-between">
              <div className="max-w-lg">
                <div className="text-2xs font-semibold uppercase tracking-[0.16em] text-[#7c2d12] mb-2">
                  Write the next event
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#4a1e08] mb-3 text-balance">
                  Every analysis becomes part of the story.
                </h2>
                <p className="text-[14.5px] text-[#5c3419] leading-relaxed">
                  Run a new prediction and watch it join your timeline — with
                  confidence, verdict, and full feature-level explanation.
                </p>
              </div>
              <Link
                to="/analyze"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#4a1e08] text-white text-[14px] font-semibold hover:bg-[#3d1806] transition-colors shrink-0 self-start md:self-auto"
              >
                Analyze an Account
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}