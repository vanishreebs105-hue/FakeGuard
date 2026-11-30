import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Loader2,
  AlertCircle,
  Eye,
  EyeOff,
  UserPlus,
  Mail,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { registerInit, registerVerify } from "../lib/auth";
import { OTPInput } from "../components/OTPInput";

export function Register() {
  const navigate = useNavigate();

  // Step 1: credentials
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Step 2: OTP
  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [otp, setOtp] = useState("");
  const [emailHint, setEmailHint] = useState("");
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await registerInit({
        username: username.trim(),
        password,
        email: email.trim(),
        full_name: fullName.trim() || undefined,
      });
      setEmailHint(res.email_hint);
      setStep("otp");
    } catch (err: any) {
      setError(
        err?.response?.data?.detail ||
          "Could not create account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await registerVerify(email.trim(), otp);
      navigate("/analyze", { replace: true });
    } catch (err: any) {
      setError(
        err?.response?.data?.detail ||
          "Verification failed. Please check the code."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setError(null);
    try {
      const res = await registerInit({
        username: username.trim(),
        password,
        email: email.trim(),
        full_name: fullName.trim() || undefined,
      });
      setEmailHint(res.email_hint);
      setResent(true);
      setTimeout(() => setResent(false), 3000);
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Could not resend code.");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center px-6 py-12">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div
          className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full blur-3xl opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(221, 42, 123, 0.30) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full blur-3xl opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(15, 58, 63, 0.30) 0%, transparent 70%)",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center mb-4 shadow-lg">
            <Shield size={22} className="text-white" strokeWidth={2.2} />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-text-primary">
            {step === "credentials"
              ? "Create your account"
              : "Verify your email"}
          </h1>
          <p className="text-[13px] text-text-muted mt-1.5">
            {step === "credentials"
              ? "Get access to the FakeGuard detection engine"
              : `Enter the code sent to ${emailHint}`}
          </p>
        </div>

        <div className="card p-7">
          <AnimatePresence mode="wait">
            {step === "credentials" ? (
              <motion.form
                key="credentials"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div>
                  <label className="label">Username *</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="choose_a_username"
                    autoComplete="username"
                    required
                    minLength={3}
                    className="input font-mono"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="label">Email *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="input"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="label">Full name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="input"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="label">Password *</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      autoComplete="new-password"
                      required
                      minLength={6}
                      className="input pr-10 font-mono"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-faint hover:text-text-secondary transition-colors"
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-md border border-suspicious-border bg-suspicious-subtle p-3 flex items-start gap-2"
                  >
                    <AlertCircle
                      size={14}
                      className="text-suspicious-text mt-0.5 shrink-0"
                    />
                    <span className="text-[12.5px] text-suspicious-text">
                      {error}
                    </span>
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary w-full !rounded-full"
                >
                  {loading ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Sending code…
                    </>
                  ) : (
                    <>
                      <UserPlus size={14} />
                      Create Account
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.form
                key="otp"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleVerify}
                className="space-y-6"
              >
                <div className="flex items-center justify-center gap-2 text-[12px] text-text-secondary">
                  <Mail size={13} className="text-coral" />
                  Verification code sent
                </div>

                <OTPInput value={otp} onChange={setOtp} disabled={loading} />

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-md border border-suspicious-border bg-suspicious-subtle p-3 flex items-start gap-2"
                  >
                    <AlertCircle
                      size={14}
                      className="text-suspicious-text mt-0.5 shrink-0"
                    />
                    <span className="text-[12.5px] text-suspicious-text">
                      {error}
                    </span>
                  </motion.div>
                )}

                {resent && (
                  <div className="rounded-md border border-genuine-border bg-genuine-subtle p-3 flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-genuine-text" />
                    <span className="text-[12.5px] text-genuine-text">
                      New code sent.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || otp.length < 6}
                  className="btn btn-primary w-full !rounded-full"
                >
                  {loading ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Verifying…
                    </>
                  ) : (
                    "Verify & Create Account"
                  )}
                </button>

                <div className="flex items-center justify-between text-[12px]">
                  <button
                    type="button"
                    onClick={() => {
                      setStep("credentials");
                      setOtp("");
                      setError(null);
                    }}
                    className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-primary transition-colors"
                  >
                    <ArrowLeft size={12} />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={resending}
                    className="text-accent font-semibold hover:underline disabled:opacity-50"
                  >
                    {resending ? "Sending…" : "Resend code"}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {step === "credentials" && (
            <div className="mt-6 pt-5 border-t border-border text-center">
              <p className="text-[13px] text-text-secondary">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-accent hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </div>
          )}
        </div>

        <div className="text-center mt-6">
          <Link
            to="/"
            className="text-[12px] text-text-muted hover:text-text-primary transition-colors"
          >
            ← Back to home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}