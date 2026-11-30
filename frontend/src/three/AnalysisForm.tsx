import { useState } from "react";
import { Loader2 } from "lucide-react";
import type { AccountFeatures } from "../lib/api";

interface AnalysisFormProps {
  onSubmit: (features: AccountFeatures, username: string) => void;
  loading: boolean;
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

interface BinaryFieldProps {
  label: string;
  name: keyof AccountFeatures;
  value: number;
  onChange: (name: keyof AccountFeatures, value: number) => void;
}

function BinaryField({ label, name, value, onChange }: BinaryFieldProps) {
  return (
    <button
      type="button"
      onClick={() => onChange(name, value === 1 ? 0 : 1)}
      className={`flex items-center justify-between px-3 py-2 rounded-md border text-[13px] transition-colors ${
        value === 1
          ? "border-accent bg-accent-subtle text-accent-text"
          : "border-border bg-bg-surface text-text-secondary hover:border-border-strong"
      }`}
    >
      <span>{label}</span>
      <span
        className={`w-8 h-4 rounded-full relative transition-colors ${
          value === 1 ? "bg-accent" : "bg-border-strong"
        }`}
      >
        <span
          className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${
            value === 1 ? "left-4" : "left-0.5"
          }`}
        />
      </span>
    </button>
  );
}

interface NumberFieldProps {
  label: string;
  name: keyof AccountFeatures;
  value: number;
  onChange: (name: keyof AccountFeatures, value: number) => void;
  step?: number;
  placeholder?: string;
}

function NumberField({
  label,
  name,
  value,
  onChange,
  step = 1,
  placeholder,
}: NumberFieldProps) {
  return (
    <div>
      <label className="label">{label}</label>
      <input
        type="number"
        value={value}
        step={step}
        min={0}
        placeholder={placeholder}
        onChange={(e) => onChange(name, parseFloat(e.target.value) || 0)}
        className="input"
      />
    </div>
  );
}

export function AnalysisForm({ onSubmit, loading }: AnalysisFormProps) {
  const [username, setUsername] = useState("");
  const [features, setFeatures] = useState<AccountFeatures>(DEFAULTS);

  const update = (name: keyof AccountFeatures, value: number) => {
    setFeatures((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(features, username.trim() || "@unknown");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* ── Account identity ───────────────────────── */}
      <div className="card p-5">
        <div className="eyebrow mb-4">Account Identity</div>
        <div>
          <label className="label">Username (optional, for reference)</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="@sample_account"
            className="input font-mono"
          />
        </div>
      </div>

      {/* ── Profile signals ───────────────────────── */}
      <div className="card p-5">
        <div className="eyebrow mb-4">Profile Signals</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <BinaryField
            label="Has profile picture"
            name="profile_pic"
            value={features.profile_pic}
            onChange={update}
          />
          <BinaryField
            label="Name equals username"
            name="name_eq_username"
            value={features.name_eq_username}
            onChange={update}
          />
          <BinaryField
            label="Has external URL"
            name="external_url"
            value={features.external_url}
            onChange={update}
          />
          <BinaryField
            label="Account is private"
            name="private"
            value={features.private}
            onChange={update}
          />
          <NumberField
            label="Full name word count"
            name="fullname_words"
            value={features.fullname_words}
            onChange={update}
          />
          <NumberField
            label="Bio description length"
            name="description_length"
            value={features.description_length}
            onChange={update}
          />
        </div>
      </div>

      {/* ── Username / name digit ratios ──────────── */}
      <div className="card p-5">
        <div className="eyebrow mb-4">Character Composition</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <NumberField
            label="Digits ratio in username"
            name="nums_length_username"
            value={features.nums_length_username}
            onChange={update}
            step={0.01}
            placeholder="0.00 – 1.00"
          />
          <NumberField
            label="Digits ratio in full name"
            name="nums_length_fullname"
            value={features.nums_length_fullname}
            onChange={update}
            step={0.01}
            placeholder="0.00 – 1.00"
          />
        </div>
      </div>

      {/* ── Activity ─────────────────────────────── */}
      <div className="card p-5">
        <div className="eyebrow mb-4">Activity Signals</div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <NumberField
            label="Posts"
            name="num_posts"
            value={features.num_posts}
            onChange={update}
          />
          <NumberField
            label="Followers"
            name="num_followers"
            value={features.num_followers}
            onChange={update}
          />
          <NumberField
            label="Following"
            name="num_follows"
            value={features.num_follows}
            onChange={update}
          />
        </div>
      </div>

      {/* ── Submit ───────────────────────────────── */}
      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary btn-lg w-full sm:w-auto"
      >
        {loading ? (
          <>
            <Loader2 size={15} className="animate-spin" />
            Analyzing…
          </>
        ) : (
          "Analyze Account"
        )}
      </button>
    </form>
  );
}