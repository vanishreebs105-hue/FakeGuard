import { motion } from "framer-motion";
import {
  UserCircle,
  Activity,
  Shield,
  AlertTriangle,
  Circle,
  Check,
} from "lucide-react";
import type { AccountFeatures } from "../lib/api";
import { cn } from "../lib/cn";

interface ProfilePreviewPanelProps {
  features: AccountFeatures;
  hasAnyInput: boolean;
  hasAnalyzed: boolean;
}

/** Compute completeness and signals from raw features (client-side preview only) */
function computeSignals(f: AccountFeatures) {
  // Profile completeness — how many key profile fields are present
  let completeness = 0;
  if (f.profile_pic) completeness += 30;
  if (f.fullname_words > 0) completeness += 20;
  if (f.description_length > 0) completeness += 25;
  if (f.external_url) completeness += 10;
  if (f.name_eq_username) completeness += 15;

  // Activity signal — presence of posts + reasonable follower presence
  let activity = 0;
  if (f.num_posts > 0) activity += 40;
  if (f.num_posts >= 20) activity += 20;
  if (f.num_followers > 0) activity += 20;
  if (f.num_follows > 0) activity += 20;

  // Account structure — based on digit ratios + username cleanliness
  let structure = 100;
  structure -= Math.round(f.nums_length_username * 100);
  structure -= Math.round(f.nums_length_fullname * 50);
  structure = Math.max(0, structure);

  // Risk indicators detected (simple heuristic — for preview only)
  const riskIndicators: string[] = [];
  if (!f.profile_pic) riskIndicators.push("Missing profile picture");
  if (f.num_follows > 0 && f.num_followers / (f.num_follows || 1) < 0.1)
    riskIndicators.push("Low follower-to-following ratio");
  if (f.nums_length_username > 0.3)
    riskIndicators.push("High digit ratio in username");
  if (f.num_posts === 0) riskIndicators.push("No posts");

  return {
    completeness: Math.min(100, completeness),
    activity: Math.min(100, activity),
    structure,
    riskIndicators,
  };
}

interface BarProps {
  label: string;
  value: number;
  color: string;
}

function SignalBar({ label, value, color }: BarProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[12px] text-text-secondary">{label}</span>
        <span className="text-[12px] font-mono text-text-primary">
          {value}%
        </span>
      </div>
      <div className="h-1.5 bg-bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={cn("h-full rounded-full", color)}
        />
      </div>
    </div>
  );
}

export function ProfilePreviewPanel({
  features,
  hasAnyInput,
  hasAnalyzed,
}: ProfilePreviewPanelProps) {
  const signals = computeSignals(features);

  return (
    <div className="card overflow-hidden">
      <div className="px-5 py-3 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity size={13} className="text-coral" />
          <span className="text-[12px] font-medium text-text-primary uppercase tracking-wider">
            Account Signal Preview
          </span>
        </div>
        {hasAnalyzed && (
          <span className="text-2xs text-genuine-text flex items-center gap-1">
            <Check size={10} />
            Analyzed
          </span>
        )}
      </div>

      <div className="p-5">
        {!hasAnyInput ? (
          <div className="py-6 text-center">
            <div className="w-10 h-10 mx-auto rounded-full bg-bg-muted flex items-center justify-center mb-3">
              <Circle
                size={14}
                className="text-text-faint animate-pulse"
              />
            </div>
            <div className="text-[13px] text-text-muted">
              Waiting for account characteristics...
            </div>
            <div className="text-2xs text-text-faint mt-1">
              Live preview appears once you enter data.
            </div>
          </div>
        ) : (
          <>
            {/* Signal bars */}
            <div className="space-y-4">
              <SignalBar
                label="Profile Completeness"
                value={signals.completeness}
                color="bg-olive-500"
              />
              <SignalBar
                label="Activity Signal"
                value={signals.activity}
                color="bg-accent"
              />
              <SignalBar
                label="Account Structure"
                value={signals.structure}
                color="bg-ig-blue"
              />
            </div>

            {/* Risk indicators */}
            <div className="mt-5 pt-5 border-t border-border">
              <div className="flex items-center gap-2 mb-3">
                {signals.riskIndicators.length > 0 ? (
                  <AlertTriangle size={13} className="text-suspicious" />
                ) : (
                  <Shield size={13} className="text-genuine" />
                )}
                <span className="text-[12px] font-medium text-text-primary">
                  Risk Indicators
                </span>
                <span
                  className={cn(
                    "ml-auto text-2xs font-mono",
                    signals.riskIndicators.length > 0
                      ? "text-suspicious-text"
                      : "text-genuine-text"
                  )}
                >
                  {signals.riskIndicators.length} detected
                </span>
              </div>

              {signals.riskIndicators.length > 0 ? (
                <ul className="space-y-1.5">
                  {signals.riskIndicators.map((r) => (
                    <li
                      key={r}
                      className="text-[12px] text-text-secondary flex items-start gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-suspicious mt-1.5 shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-[12px] text-genuine-text">
                  No obvious risk indicators detected.
                </div>
              )}
            </div>

            {/* Disclaimer */}
            <div className="mt-5 pt-4 border-t border-border text-2xs text-text-faint leading-relaxed">
              This preview is a client-side heuristic. The official prediction
              is generated by the ML model.
            </div>
          </>
        )}
      </div>
    </div>
  );
}