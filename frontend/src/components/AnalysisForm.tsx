import { useState, useEffect } from "react";
import { Loader2, User, Users, Activity, ArrowRight, Wand2, CheckCircle2 } from "lucide-react";
import type { AccountFeatures } from "../lib/api";
import { Tooltip } from "./Tooltip";
import { cn } from "../lib/cn";

interface AnalysisFormProps {
  onSubmit: (features: AccountFeatures, username: string) => void;
  loading: boolean;
  username: string;
  onUsernameChange: (v: string) => void;
  onFeaturesChange?: (features: AccountFeatures) => void;
}

const DEFAULTS: AccountFeatures = {
  profile_pic: 0,
  nums_length_username: 0,
  fullname_words: 0,
  nums_length_fullname: 0,
  name_eq_username: 0,
  description_length: 0,
  external_url: 0,
  private: 0,
  num_posts: 0,
  num_followers: 0,
  num_follows: 0,
};

const MIN_FEATURES = 4;

/* Count how many features have meaningful values */
function countFilledFeatures(f: AccountFeatures): number {
  let count = 0;
  if (f.profile_pic === 1) count++;
  if (f.nums_length_username > 0) count++;
  if (f.fullname_words > 0) count++;
  if (f.nums_length_fullname > 0) count++;
  if (f.name_eq_username === 1) count++;
  if (f.description_length > 0) count++;
  if (f.external_url === 1) count++;
  if (f.private === 1) count++;
  if (f.num_posts > 0) count++;
  if (f.num_followers > 0) count++;
  if (f.num_follows > 0) count++;
  return count;
}

/* Compute digit ratio from a string */
function computeDigitRatio(input: string, stripAt = false): number {
  const raw = input.trim();
  if (!raw) return 0;
  const cleaned = stripAt ? raw.replace(/^@/, "") : raw;
  const digitCount = (cleaned.match(/\d/g) || []).length;
  const total = cleaned.replace(/\s/g, "").length;
  if (total === 0) return 0;
  const ratio = Math.min(1, digitCount / total);
  return Math.round(ratio * 100) / 100;
}

/* ─── Toggle ─── */
function Toggle({
  label,
  tooltip,
  value,
  onChange,
}: {
  label: string;
  tooltip?: string;
  value: number;
  onChange: (v: number) => void;
}) {
  const on = value === 1;
  return (
    <div className="flex items-center justify-between py-2.5 px-3 rounded-lg border border-border bg-bg-surface hover:border-border-strong transition-colors">
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-[13px] text-text-primary truncate">{label}</span>
        {tooltip && (
          <Tooltip content={tooltip}>
            <span className="w-3.5 h-3.5 rounded-full border border-border-strong text-text-faint text-[9px] flex items-center justify-center cursor-help shrink-0">
              ?
            </span>
          </Tooltip>
        )}
      </div>
      <button
        type="button"
        onClick={() => onChange(on ? 0 : 1)}
        className={cn(
          "shrink-0 w-9 h-5 rounded-full relative transition-colors duration-200",
          on ? "bg-accent" : "bg-border-strong"
        )}
        aria-pressed={on}
      >
        <span
          className={cn(
            "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-200",
            on ? "left-[18px]" : "left-0.5"
          )}
        />
      </button>
    </div>
  );
}

/* ─── NumberField ─── */
function NumberField({
  label,
  tooltip,
  value,
  onChange,
  step = 1,
  placeholder = "0",
  hint,
}: {
  label: string;
  tooltip?: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  placeholder?: string;
  hint?: string;
}) {
  const [text, setText] = useState<string>(value === 0 ? "" : String(value));

  useEffect(() => {
    const currentNum = text === "" ? 0 : parseFloat(text);
    if (!isNaN(currentNum) && currentNum !== value) {
      setText(value === 0 ? "" : String(value));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setText(raw);
    if (raw === "") {
      onChange(0);
      return;
    }
    const num = parseFloat(raw);
    onChange(isNaN(num) ? 0 : num);
  };

  return (
    <div>
      <div className="flex items-center gap-1.5 mb-1.5">
        <label className="text-[13px] font-medium text-text-primary">
          {label}
        </label>
        {tooltip && (
          <Tooltip content={tooltip}>
            <span className="w-3.5 h-3.5 rounded-full border border-border-strong text-text-faint text-[9px] flex items-center justify-center cursor-help">
              ?
            </span>
          </Tooltip>
        )}
      </div>
      <input
        type="number"
        value={text}
        step={step}
        min={0}
        placeholder={placeholder}
        onChange={handleChange}
        onBlur={() => {
          if (text === "") onChange(0);
        }}
        className="input placeholder:text-text-faint/60"
      />
      {hint && <div className="text-2xs text-text-faint mt-1">{hint}</div>}
    </div>
  );
}

/* ─── RatioField ─── */
function RatioField({
  label,
  tooltip,
  value,
  onChange,
  helperLabel,
  helperPlaceholder,
  prefix,
  autoSource,
}: {
  label: string;
  tooltip?: string;
  value: number;
  onChange: (v: number) => void;
  helperLabel: string;
  helperPlaceholder: string;
  prefix?: string;
  autoSource?: string;
}) {
  const [helperInput, setHelperInput] = useState("");
  const [flash, setFlash] = useState(false);
  const [userOverrode, setUserOverrode] = useState(false);

  useEffect(() => {
    if (autoSource === undefined) return;
    if (userOverrode) return;
    const ratio = computeDigitRatio(autoSource, prefix === "@");
    onChange(ratio);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoSource]);

  const displayValue = value === 0 ? "" : value.toFixed(2);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserOverrode(true);
    const raw = e.target.value;
    if (raw === "") {
      onChange(0);
      return;
    }
    const num = parseFloat(raw);
    if (!isNaN(num)) {
      onChange(Math.max(0, Math.min(1, num)));
    }
  };

  const handleCalculate = () => {
    const raw = helperInput.trim();
    if (!raw) return;
    const ratio = computeDigitRatio(raw, prefix === "@");
    onChange(ratio);
    setUserOverrode(true);
    setFlash(true);
    setTimeout(() => setFlash(false), 1200);
  };

  return (
    <div>
      <div className="flex items-center gap-1.5 mb-1.5">
        <label className="text-[13px] font-medium text-text-primary">
          {label}
        </label>
        {tooltip && (
          <Tooltip content={tooltip}>
            <span className="w-3.5 h-3.5 rounded-full border border-border-strong text-text-faint text-[9px] flex items-center justify-center cursor-help">
              ?
            </span>
          </Tooltip>
        )}
      </div>

      <div className="flex items-stretch gap-2">
        <input
          type="number"
          value={displayValue}
          step={0.01}
          min={0}
          max={1}
          placeholder="0.00"
          onChange={handleChange}
          className="input w-24 shrink-0 font-mono text-center placeholder:text-text-faint/50"
        />

        <div className="relative flex-1">
          <Wand2
            size={12}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-faint"
          />
          <input
            type="text"
            value={helperInput}
            onChange={(e) => setHelperInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleCalculate();
              }
            }}
            placeholder={`Or override: ${helperPlaceholder}`}
            className="input !pl-7 !text-[12px] font-mono w-full placeholder:text-text-faint/70"
          />
        </div>

        <button
          type="button"
          onClick={handleCalculate}
          disabled={!helperInput.trim()}
          className={cn(
            "shrink-0 px-3 rounded-md text-[11px] font-semibold transition-all duration-200",
            flash
              ? "bg-genuine text-white"
              : "bg-accent text-white hover:bg-accent-hover",
            !helperInput.trim() && "opacity-40 cursor-not-allowed"
          )}
        >
          {flash ? "✓" : "Calc"}
        </button>
      </div>

      <div className="text-2xs text-text-faint mt-1">
        0 = no digits · 1 = all digits
      </div>
    </div>
  );
}

/* ─── SectionCard ─── */
function SectionCard({
  title,
  subtitle,
  icon: Icon,
  accent,
  children,
}: {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card overflow-hidden">
      <div className="flex">
        <div className={cn("w-1 shrink-0", accent)} />
        <div className="flex-1 p-5">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-bg-muted flex items-center justify-center shrink-0">
              <Icon size={15} className="text-text-secondary" />
            </div>
            <div>
              <h3 className="text-[14px] font-semibold text-text-primary tracking-tight">
                {title}
              </h3>
              <p className="text-2xs text-text-muted mt-0.5">{subtitle}</p>
            </div>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

/* ─── Main form ─── */
export function AnalysisForm({
  onSubmit,
  loading,
  username,
  onFeaturesChange,
}: AnalysisFormProps) {
  const [features, setFeatures] = useState<AccountFeatures>(DEFAULTS);

  useEffect(() => {
    onFeaturesChange?.(features);
  }, [features, onFeaturesChange]);

  const update = (name: keyof AccountFeatures, value: number) => {
    setFeatures((prev) => ({ ...prev, [name]: value }));
  };

  const filledCount = countFilledFeatures(features);
  const ready = filledCount >= MIN_FEATURES;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready) return;
    onSubmit(features, username.trim() || "@unknown");
  };

  const followerRatio =
    features.num_follows > 0
      ? (features.num_followers / features.num_follows).toFixed(2)
      : "—";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <SectionCard
        title="Identity Signals"
        subtitle="Profile presence, name structure, and bio."
        icon={User}
        accent="bg-coral"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Toggle
            label="Has profile picture"
            tooltip="Indicates whether the account displays a profile photo."
            value={features.profile_pic}
            onChange={(v) => update("profile_pic", v)}
          />
          <Toggle
            label="Name equals username"
            tooltip="Indicates whether the profile name matches the username."
            value={features.name_eq_username}
            onChange={(v) => update("name_eq_username", v)}
          />
          <NumberField
            label="Full name word count"
            tooltip="Number of words in the account's full name."
            value={features.fullname_words}
            onChange={(v) => update("fullname_words", v)}
          />
          <NumberField
            label="Bio description length"
            tooltip="Number of characters in the account bio."
            value={features.description_length}
            onChange={(v) => update("description_length", v)}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Character Composition"
        subtitle="Auto-fills from the username you entered above."
        icon={Activity}
        accent="bg-olive-500"
      >
        <div className="space-y-5">
          <RatioField
            label="Digits ratio in username"
            tooltip="Auto-calculated from the username you entered at the top."
            value={features.nums_length_username}
            onChange={(v) => update("nums_length_username", v)}
            helperLabel="username"
            helperPlaceholder="@user_938271"
            prefix="@"
            autoSource={username}
          />
          <RatioField
            label="Digits ratio in full name"
            tooltip="Ratio of numeric characters to total full name length."
            value={features.nums_length_fullname}
            onChange={(v) => update("nums_length_fullname", v)}
            helperLabel="full name"
            helperPlaceholder="John Smith 42"
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Account Signals"
        subtitle="Privacy setting and external URL presence."
        icon={Users}
        accent="bg-accent"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Toggle
            label="Account is private"
            tooltip="Indicates whether the account is marked as private."
            value={features.private}
            onChange={(v) => update("private", v)}
          />
          <Toggle
            label="Has external URL"
            tooltip="Indicates whether the profile links to an external website."
            value={features.external_url}
            onChange={(v) => update("external_url", v)}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Activity Signals"
        subtitle="Posts, followers, following — plus automatic ratio."
        icon={Activity}
        accent="bg-ig-pink"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <NumberField
            label="Posts"
            value={features.num_posts}
            onChange={(v) => update("num_posts", v)}
          />
          <NumberField
            label="Followers"
            value={features.num_followers}
            onChange={(v) => update("num_followers", v)}
          />
          <NumberField
            label="Following"
            value={features.num_follows}
            onChange={(v) => update("num_follows", v)}
          />
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <Tooltip content="A large imbalance between followers and following may be considered a suspicious profile signal.">
              <span className="text-[12px] text-text-muted cursor-help border-b border-dotted border-border-strong">
                Follower / Following Ratio
              </span>
            </Tooltip>
            <span className="text-[15px] font-mono font-semibold text-text-primary">
              {followerRatio}
            </span>
          </div>
        </div>
      </SectionCard>

      {/* Requirements indicator */}
      <div
        className={cn(
          "rounded-xl border px-4 py-3 flex items-center gap-3 transition-colors",
          ready
            ? "border-genuine-border bg-genuine-subtle"
            : "border-border bg-bg-muted/50"
        )}
      >
        {ready ? (
          <CheckCircle2 size={16} className="text-genuine-text shrink-0" />
        ) : (
          <div className="w-4 h-4 rounded-full border-2 border-border-strong shrink-0" />
        )}
        <div className="flex-1 min-w-0">
          <div
            className={cn(
              "text-[12.5px] font-medium",
              ready ? "text-genuine-text" : "text-text-primary"
            )}
          >
            {ready
              ? "Ready to run analysis"
              : `Please fill at least ${MIN_FEATURES} characteristics`}
          </div>
          <div className="text-2xs text-text-muted mt-0.5">
            {filledCount} of {MIN_FEATURES} required · {filledCount} filled
          </div>
        </div>
        <div
          className={cn(
            "text-[13px] font-mono font-semibold shrink-0",
            ready ? "text-genuine-text" : "text-text-muted"
          )}
        >
          {filledCount}/{MIN_FEATURES}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading || !ready}
        className={cn(
          "btn btn-lg w-full group !rounded-full transition-opacity",
          ready
            ? "btn-primary"
            : "bg-border-strong text-white/70 cursor-not-allowed"
        )}
      >
        {loading ? (
          <>
            <Loader2 size={15} className="animate-spin" />
            Analyzing account…
          </>
        ) : !ready ? (
          <>Fill {MIN_FEATURES - filledCount} more to continue</>
        ) : (
          <>
            Run Account Analysis
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </>
        )}
      </button>
    </form>
  );
}