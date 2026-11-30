import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Info } from "lucide-react";
import type { ExplanationResponse } from "../lib/api";

interface ShapChartProps {
  explanation: ExplanationResponse;
}

const FEATURE_LABELS: Record<string, string> = {
  profile_pic: "Profile picture present",
  nums_length_username: "Digit ratio in username",
  fullname_words: "Full name word count",
  nums_length_fullname: "Digit ratio in full name",
  name_eq_username: "Name matches username",
  description_length: "Bio description length",
  external_url: "External URL present",
  private: "Account is private",
  num_posts: "Post count",
  num_followers: "Followers",
  num_follows: "Following",
  follower_following_ratio: "Follower / following ratio",
  posts_per_follower: "Posts per follower",
  zero_posts: "No posts",
  zero_followers: "No followers",
};

export function ShapChart({ explanation }: ShapChartProps) {
  const sorted = [...explanation.contributions]
    .sort((a, b) => Math.abs(b.shap_value) - Math.abs(a.shap_value))
    .slice(0, 8);

  const maxAbs = Math.max(...sorted.map((c) => Math.abs(c.shap_value)), 0.001);

  const fakePushing = sorted.filter((c) => c.shap_value > 0).length;
  const genuinePushing = sorted.length - fakePushing;

  return (
    <div className="card overflow-hidden">
      {/* ── Header ─────────────────────────────────── */}
      <div className="px-6 py-5 border-b border-border bg-bg-muted/40">
        <div className="flex items-start justify-between gap-4 mb-1">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-accent-subtle flex items-center justify-center">
              <Info size={14} className="text-accent" strokeWidth={2} />
            </div>
            <div>
              <div className="text-2xs font-semibold uppercase tracking-[0.14em] text-text-muted">
                Why this prediction?
              </div>
              <h3 className="text-[15px] font-semibold tracking-tight text-text-primary">
                Feature Contributions
              </h3>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-2xs">
            <span className="flex items-center gap-1.5 text-[#8a2c1c] font-medium">
              <TrendingUp size={11} />
              {fakePushing} toward Suspicious
            </span>
            <span className="w-px h-3 bg-border" />
            <span className="flex items-center gap-1.5 text-[#1f5c3d] font-medium">
              <TrendingDown size={11} />
              {genuinePushing} toward Genuine
            </span>
          </div>
        </div>

        <p className="text-[12.5px] text-text-secondary leading-relaxed mt-3 max-w-2xl">
          Each feature's contribution to the model's decision. Bars extending
          right push the prediction toward{" "}
          <strong className="text-[#8a2c1c]">Suspicious</strong>; bars extending
          left push it toward{" "}
          <strong className="text-[#1f5c3d]">Genuine</strong>.
        </p>
      </div>

      {/* ── Contributions ──────────────────────────── */}
      <div className="p-6">
        <div className="space-y-2.5">
          {sorted.map((c, i) => {
            const pct = Math.min((Math.abs(c.shap_value) / maxAbs) * 62, 62);
            const isFakeSignal = c.shap_value > 0;

            // Opposite-end palette — unmistakable in any lighting
            const barColor = isFakeSignal ? "bg-[#a83214]" : "bg-[#1f6b45]";
            const labelColor = isFakeSignal ? "text-[#8a2c1c]" : "text-[#1f5c3d]";
            const rowBg = isFakeSignal
              ? "hover:border-[#e8b5a4]"
              : "hover:border-[#a8c9b5]";

            return (
              <motion.div
                key={c.feature}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className={`bg-bg-surface border border-border rounded-lg px-4 py-3 shadow-[0_1px_2px_rgba(20,22,26,0.04)] hover:shadow-[0_4px_12px_-4px_rgba(20,22,26,0.08)] transition-all duration-200 ${rowBg}`}
              >
                {/* Feature name row */}
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${barColor}`}
                    />
                    <span className="text-[13px] font-medium text-text-primary truncate">
                      {FEATURE_LABELS[c.feature] ?? c.feature}
                    </span>
                  </div>
                  <span
                    className={`text-[11.5px] font-mono font-semibold text-right ${labelColor} tabular-nums shrink-0`}
                  >
                    {c.shap_value > 0 ? "+" : ""}
                    {c.shap_value.toFixed(3)}
                  </span>
                </div>

                {/* Bar track */}
                <div className="relative h-2.5 rounded-full bg-bg-muted overflow-hidden">
                  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border-strong/50 z-10" />
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${pct}%` }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.15 + i * 0.05,
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`absolute top-0 bottom-0 ${barColor} rounded-full ${
                      isFakeSignal ? "left-1/2" : "right-1/2"
                    }`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Legend ──────────────────────────────── */}
        <div className="mt-6 pt-5 border-t border-border flex flex-wrap items-center gap-5 text-2xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-1.5 rounded-full bg-[#a83214]" />
            <span className="text-text-secondary">
              Pushes toward{" "}
              <strong className="text-[#8a2c1c]">Suspicious</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-1.5 rounded-full bg-[#1f6b45]" />
            <span className="text-text-secondary">
              Pushes toward{" "}
              <strong className="text-[#1f5c3d]">Genuine</strong>
            </span>
          </div>
          <span className="ml-auto text-text-faint font-mono">
            SHAP values · model: XGBoost + QI-Encoder
          </span>
        </div>
      </div>
    </div>
  );
}