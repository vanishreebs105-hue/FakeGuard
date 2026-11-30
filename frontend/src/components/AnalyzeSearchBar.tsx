import { useState } from "react";
import {
  AtSign,
  Search,
  X,
  ArrowRight,
  Loader2,
  Sparkles,
  Camera,
} from "lucide-react";
import { cn } from "../lib/cn";

interface AnalyzeSearchBarProps {
  username: string;
  onUsernameChange: (v: string) => void;
  onAnalyze: () => void;
  loading: boolean;
  disabled?: boolean;
}

export function AnalyzeSearchBar({
  username,
  onUsernameChange,
  onAnalyze,
  loading,
  disabled,
}: AnalyzeSearchBarProps) {
  const [focused, setFocused] = useState(false);
  const hasInput = username.trim().length > 0;

  return (
    <div className="card overflow-hidden relative">
      {/* Subtle Instagram dot pattern top edge */}
      <div
        className="h-1.5"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #f58529 0%, #feda77 25%, #dd2a7b 55%, #8134af 100%)",
        }}
      />

      <div className="p-6 md:p-7">
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-2">
            <Camera size={12} className="text-coral" strokeWidth={2.2} />
            <span className="text-2xs font-semibold uppercase tracking-[0.14em] text-text-muted">
              Investigate an Account
            </span>
            <Sparkles size={11} className="text-coral" />
          </div>
          <h3 className="text-[20px] md:text-[22px] font-semibold tracking-tight text-text-primary mb-1.5">
            Enter the Instagram username
          </h3>
          <p className="text-[13.5px] text-text-secondary">
            Provide the account username and profile characteristics to begin
            investigation.
          </p>
        </div>

        {/* Search field with Instagram gradient border */}
        <div
          className={cn(
            "relative rounded-2xl p-[2px] transition-all duration-200",
            focused ? "shadow-[0_8px_28px_-10px_rgba(221,42,123,0.45)]" : ""
          )}
          style={{
            backgroundImage: focused
              ? "linear-gradient(135deg, #f58529 0%, #dd2a7b 50%, #8134af 100%)"
              : "linear-gradient(135deg, #f0dcc3 0%, #e8dcc8 50%, #f0dcc3 100%)",
          }}
        >
          <div className="rounded-2xl bg-bg-surface flex items-center gap-2 px-4 md:px-5">
            {/* Search icon */}
            <Search
              size={18}
              className={cn(
                "shrink-0 transition-colors",
                focused ? "text-[#dd2a7b]" : "text-text-faint"
              )}
            />

            {/* At-sign */}
            <AtSign
              size={15}
              className={cn(
                "shrink-0 transition-colors",
                focused ? "text-[#dd2a7b]" : "text-text-faint"
              )}
            />

            {/* Input */}
            <input
              type="text"
              value={username}
              onChange={(e) => onUsernameChange(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !loading) onAnalyze();
              }}
              placeholder="sample_account"
              className="flex-1 py-4 bg-transparent text-[16px] font-mono text-text-primary placeholder:text-text-faint focus:outline-none"
              disabled={disabled}
            />

            {/* Clear button */}
            {hasInput && (
              <button
                type="button"
                onClick={() => onUsernameChange("")}
                className="shrink-0 w-6 h-6 rounded-full bg-bg-muted hover:bg-border-strong flex items-center justify-center transition-colors"
                aria-label="Clear username"
              >
                <X size={12} className="text-text-secondary" />
              </button>
            )}

            {/* Investigate button with Instagram gradient */}
            <button
              type="button"
              onClick={onAnalyze}
              disabled={disabled || loading}
              className={cn(
                "shrink-0 ml-1 inline-flex items-center gap-2 px-5 py-3 rounded-xl",
                "text-white text-[13.5px] font-semibold transition-all duration-200",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                "hover:shadow-[0_6px_20px_-6px_rgba(221,42,123,0.55)] active:translate-y-px"
              )}
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #f58529 0%, #dd2a7b 55%, #8134af 100%)",
              }}
            >
              {loading ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Analyzing…
                </>
              ) : (
                <>
                  Investigate
                  <ArrowRight size={14} />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Live preview chip when username is entered */}
        {hasInput && (
          <div className="mt-4 flex items-center gap-3 p-3 rounded-xl bg-bg-muted/60 border border-border">
            <div
              className="w-9 h-9 rounded-full p-[2px] shrink-0"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #f58529 0%, #dd2a7b 55%, #8134af 100%)",
              }}
            >
              <div className="w-full h-full rounded-full bg-bg-surface flex items-center justify-center">
                <Camera size={13} className="text-text-faint" strokeWidth={1.8} />
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-mono font-semibold text-text-primary truncate">
                @{username.replace(/^@/, "")}
              </div>
              <div className="text-2xs text-text-muted">
                Ready for feature analysis
              </div>
            </div>
          </div>
        )}

        <div className="text-2xs text-text-muted mt-3 flex items-center gap-1.5">
          <span className="w-1 h-1 rounded-full bg-text-faint" />
          The username is used as a label for this analysis. It is not sent to
          Instagram.
        </div>
      </div>
    </div>
  );
}