import { motion } from "framer-motion";
import {
  ShieldAlert,
  ShieldCheck,
  ShieldQuestion,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";
import type { PredictionResponse } from "../lib/api";

interface PredictionCardProps {
  result: PredictionResponse;
  username: string;
}

export function PredictionCard({ result, username }: PredictionCardProps) {
  const isFake = result.label === "Fake";
  const isInconclusive = result.label === "Inconclusive";

  const palette = isInconclusive
    ? {
        verdictBg: "bg-[#b45309]",
        panelBg: "bg-[#fdf6e8]",
        panelBorder: "border-[#f0d9a8]",
        numberColor: "text-[#b45309]",
        barColor: "bg-[#d97706]",
        barTrack: "bg-[#f0d9a8]",
        noteBg: "bg-[#fdf6e8]",
        noteBorder: "border-[#f0d9a8]",
        noteText: "text-[#b45309]",
        label: "Inconclusive",
        Icon: ShieldQuestion,
        TrendIcon: Minus,
      }
    : isFake
    ? {
        verdictBg: "bg-[#7c2d12]",
        panelBg: "bg-[#fdf1e9]",
        panelBorder: "border-[#f0cdb5]",
        numberColor: "text-[#7c2d12]",
        barColor: "bg-[#a14a2c]",
        barTrack: "bg-[#f0cdb5]",
        noteBg: "bg-[#fdf1e9]",
        noteBorder: "border-[#f0cdb5]",
        noteText: "text-[#7c2d12]",
        label: "Potentially Fake",
        Icon: ShieldAlert,
        TrendIcon: TrendingUp,
      }
    : {
        verdictBg: "bg-[#365026]",
        panelBg: "bg-[#eef4e6]",
        panelBorder: "border-[#c4d1b6]",
        numberColor: "text-[#365026]",
        barColor: "bg-[#4d6b3f]",
        barTrack: "bg-[#c4d1b6]",
        noteBg: "bg-[#eef4e6]",
        noteBorder: "border-[#c4d1b6]",
        noteText: "text-[#365026]",
        label: "Genuine Account",
        Icon: ShieldCheck,
        TrendIcon: TrendingDown,
      };

  const { Icon, TrendIcon } = palette;

  // Certainty band
  const rawConfidence = result.confidence;
  const certaintyBand =
    rawConfidence >= 0.95
      ? { label: "Very High", pct: 96 }
      : rawConfidence >= 0.80
      ? { label: "High", pct: 82 }
      : rawConfidence >= 0.60
      ? { label: "Moderate", pct: 62 }
      : { label: "Low", pct: 35 };

  // Capped confidence — never shows 100%
  const displayPct = Math.min(rawConfidence * 100, 99.9).toFixed(2);

  const riskPct =
    result.risk_level === "high" ? 92 :
    result.risk_level === "moderate" ? 58 : 22;

  const interpretation = isInconclusive
    ? "The model's certainty falls within the uncertain range. The account characteristics do not strongly match either class."
    : isFake
    ? "The model estimates a high likelihood that this account exhibits patterns commonly seen in fake accounts."
    : "The model estimates a high likelihood that this account matches typical genuine-account behavior.";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl overflow-hidden border border-border shadow-elevated bg-bg-surface"
    >
      {/* Verdict banner */}
      <div className={`${palette.verdictBg} px-5 py-5 relative overflow-hidden`}>
        <div
          className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%)" }}
        />
        <div className="relative flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
              <Icon size={15} className="text-white" strokeWidth={2} />
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
              Analysis Complete
            </span>
          </div>
          <span className="text-[10px] font-mono text-white/60 truncate max-w-[110px]">
            {username}
          </span>
        </div>
        <div className="relative">
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60 mb-1.5">
            Prediction
          </div>
          <div className="text-[26px] font-bold tracking-tight text-white leading-tight">
            {palette.label}
          </div>
        </div>
      </div>

      {/* Certainty panel — word headline + bar */}
      <div className={`${palette.panelBg} ${palette.panelBorder} border-b px-5 py-5`}>
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-secondary">
            Model Certainty
          </span>
          <span className={`text-[10px] font-mono ${palette.numberColor} opacity-70`}>
            qualitative estimate
          </span>
        </div>

        <div className={`text-[34px] font-bold tracking-tight leading-none ${palette.numberColor} mb-3`}>
          {certaintyBand.label}
        </div>

        <div className={`h-2 rounded-full overflow-hidden ${palette.barTrack}`}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${certaintyBand.pct}%` }}
            transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className={`h-full ${palette.barColor} rounded-full`}
          />
        </div>

        {/* Risk level */}
        <div className="mt-5 pt-4 border-t border-black/5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-secondary">
              Risk Level
            </span>
            <span className={`text-[12px] font-bold uppercase tracking-wide ${palette.numberColor}`}>
              {result.risk_level}
            </span>
          </div>
          <div className={`h-2 rounded-full overflow-hidden ${palette.barTrack}`}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${riskPct}%` }}
              transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className={`h-full ${palette.barColor} rounded-full`}
            />
          </div>
        </div>
      </div>

      {/* Details — includes tiny model-output percentage near the bottom */}
      <div className="px-5 py-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[12px]">
            <span className="text-text-muted">Model</span>
            <span className="font-medium text-text-primary text-right">
              XGBoost + QI-Encoder
            </span>
          </div>
          <div className="flex items-center justify-between text-[12px]">
            <span className="text-text-muted">Decision</span>
            <span className="font-medium text-text-primary">{result.label}</span>
          </div>
          {/* Small subtle model-output percentage — right below the decision */}
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-text-faint">Model output</span>
            <span className="font-mono text-text-faint">
              {displayPct}%
            </span>
          </div>
        </div>

        <div className={`mt-4 rounded-md p-3 border ${palette.noteBorder} ${palette.noteBg} flex items-start gap-2`}>
          <TrendIcon size={13} className={`${palette.noteText} mt-0.5 shrink-0`} />
          <p className="text-[11.5px] leading-relaxed text-text-secondary">
            {interpretation}
          </p>
        </div>

        <p className="text-[10px] text-text-faint mt-3 text-center italic">
          Model-estimated likelihood · not definitive proof
        </p>
      </div>
    </motion.div>
  );
}