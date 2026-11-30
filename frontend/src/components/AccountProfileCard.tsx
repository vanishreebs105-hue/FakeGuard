import { Camera, Shield, AtSign } from "lucide-react";

interface AccountProfileCardProps {
  username: string;
  onChange: (v: string) => void;
}

export function AccountProfileCard({
  username,
  onChange,
}: AccountProfileCardProps) {
  return (
    <div className="card overflow-hidden">
      {/* Instagram gradient header band */}
      <div className="relative h-40 overflow-hidden">
        {/* Bold Instagram gradient */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(120deg, #f58529 0%, #feda77 20%, #dd2a7b 55%, #8134af 100%)",
          }}
        />

        {/* Soft radial glow */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 100%, rgba(255,255,255,0.55) 0%, transparent 45%)",
          }}
        />

        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />

        {/* Large camera watermark */}
        <Camera
          size={140}
          className="absolute -bottom-6 right-4 text-white opacity-[0.10]"
          strokeWidth={1}
        />

        {/* Small floating camera + at-sign */}
        <Camera
          size={18}
          className="absolute top-5 right-6 text-white opacity-50"
          strokeWidth={1.8}
        />
        <AtSign
          size={14}
          className="absolute top-7 right-14 text-white opacity-35"
          strokeWidth={1.8}
        />

        {/* "Instagram Account" pill — bold & visible */}
        <div className="absolute top-5 left-5 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/25 backdrop-blur-md border border-white/40">
          <Camera size={12} className="text-white" strokeWidth={2.4} />
          <span className="text-[11px] font-bold text-white tracking-wide uppercase">
            Instagram Account
          </span>
        </div>

        {/* Bottom label */}
        <div className="absolute bottom-4 left-5 right-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 mb-1">
            Account Analysis
          </div>
          <div className="text-[15px] font-medium text-white/95">
            Instagram profile investigation
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="px-6 pt-6 pb-6">
        <div className="flex items-center gap-4 mb-5">
          {/* Instagram-story-style avatar ring */}
          <div className="relative shrink-0">
            <div
              className="w-[72px] h-[72px] rounded-full p-[3px]"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #f58529 0%, #dd2a7b 55%, #8134af 100%)",
                boxShadow: "0 8px 20px -8px rgba(221,42,123,0.4)",
              }}
            >
              <div className="w-full h-full rounded-full bg-bg-surface border-[3px] border-bg-surface flex items-center justify-center">
                <Camera size={22} className="text-text-faint" strokeWidth={1.6} />
              </div>
            </div>
            {/* Shield badge */}
            <div className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-accent flex items-center justify-center border-[2.5px] border-bg-surface">
              <Shield size={10} className="text-white" strokeWidth={2.4} />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="text-[16px] font-semibold text-text-primary tracking-tight leading-tight">
              Account Analysis
            </div>
            <div className="text-2xs text-text-muted mt-1">
              Enter profile characteristics to begin
            </div>
          </div>
        </div>

        <p className="text-[13.5px] text-text-secondary leading-relaxed mb-5 max-w-md">
          Analyze an Instagram account using profile characteristics and
          machine-learning-based detection to assess the likelihood it is
          genuine or fake.
        </p>

        {/* Username input */}
        <label className="label">Username (optional, for reference)</label>
        <div className="relative">
          <AtSign
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-faint"
          />
          <input
            type="text"
            value={username}
            onChange={(e) => onChange(e.target.value)}
            placeholder="sample_account"
            className="input pl-8 font-mono"
          />
        </div>
        <div className="text-2xs text-text-muted mt-2">
          Used only to label this analysis in your history. Not sent to
          Instagram.
        </div>
      </div>
    </div>
  );
}