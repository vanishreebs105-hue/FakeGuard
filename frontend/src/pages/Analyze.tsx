import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, BarChart3, Download } from "lucide-react";

import { PageHeader } from "../components/PageHeader";
import { AnalyzeOverlay } from "../components/AnalyzeOverlay";
import { AccountProfileCard } from "../components/AccountProfileCard";
import { AnalyzeSearchBar } from "../components/AnalyzeSearchBar";
import { AnalysisForm } from "../components/AnalysisForm";
import { ProfilePreviewPanel } from "../components/ProfilePreviewPanel";
import { RecentAnalyses } from "../components/RecentAnalyses";
import { PredictionCard } from "../components/PredictionCard";
import { ShapChart } from "../components/ShapChart";
import { EngineInfoStrip } from "../components/EngineInfoStrip";
import { detectAccount, explainAccount } from "../lib/api";
import { generateReport } from "../lib/reportGenerator";
import type {
  AccountFeatures,
  PredictionResponse,
  ExplanationResponse,
} from "../lib/api";

const ANALYSIS_STAGES = [
  "Collecting account features",
  "Extracting characteristics",
  "Running detection model",
  "Evaluating risk",
  "Generating explanation",
];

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

export function Analyze() {
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState(-1);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [explanation, setExplanation] = useState<ExplanationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [analyzedUsername, setAnalyzedUsername] = useState("");
  const [analyzedFeatures, setAnalyzedFeatures] = useState<AccountFeatures | null>(null);
  const [username, setUsername] = useState("");
  const [features, setFeatures] = useState<AccountFeatures>(DEFAULTS);

  const handleFeaturesChange = useCallback((f: AccountFeatures) => {
    setFeatures(f);
  }, []);

  const hasAnyInput = Object.values(features).some((v) => v !== 0) || !!username;

  const runAnalysis = async (
    submittedFeatures: AccountFeatures,
    submittedUsername: string
  ) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setExplanation(null);
    setAnalyzedUsername(submittedUsername);
    setAnalyzedFeatures(submittedFeatures);
    setStage(0);

    try {
      for (let i = 0; i < ANALYSIS_STAGES.length - 1; i++) {
        await new Promise((r) => setTimeout(r, 420));
        setStage(i + 1);
      }

      const [pred, expl] = await Promise.all([
        detectAccount(submittedFeatures),
        explainAccount(submittedFeatures),
      ]);

      await new Promise((r) => setTimeout(r, 320));

      setResult(pred);
      setExplanation(expl);
      setStage(-1);
    } catch (e: any) {
      console.error(e);
      setError(
        e?.message ??
          "Analysis failed. Ensure the backend is running on port 8000."
      );
      setStage(-1);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (
    submittedFeatures: AccountFeatures,
    submittedUsername: string
  ) => {
    runAnalysis(submittedFeatures, submittedUsername);
  };

  const handleSearchSubmit = () => {
    runAnalysis(features, username.trim() || "@unknown");
  };

  const handleRetry = () => {
    setError(null);
    runAnalysis(features, analyzedUsername || username || "@unknown");
  };

  const handleDownloadReport = () => {
    if (!result || !explanation || !analyzedFeatures) return;
    generateReport({
      username: analyzedUsername,
      features: analyzedFeatures,
      result,
      explanation,
    });
  };

  return (
    <div>
      {/* Full-screen loading overlay */}
      <AnalyzeOverlay
        visible={loading}
        stage={stage}
        stageLabels={ANALYSIS_STAGES}
      />

      <PageHeader
        eyebrow="Account Investigation"
        title="Analyze an Instagram Account"
        description="Investigate profile characteristics using FakeGuard's detection engine — verdict, confidence, and per-feature explanation."
      />

      <div className="container-content py-12">
        {/* Row 1: search bar + recent analyses */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-8 items-start mb-10">
          <AnalyzeSearchBar
            username={username}
            onUsernameChange={setUsername}
            onAnalyze={handleSearchSubmit}
            loading={loading}
          />
          <RecentAnalyses />
        </div>

        {/* Row 2: form + result panel */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px] gap-10 items-start">
          {/* Left column */}
          <div className="space-y-6">
            <AccountProfileCard username={username} onChange={setUsername} />

            <AnalysisForm
              onSubmit={handleFormSubmit}
              loading={loading}
              username={username}
              onUsernameChange={setUsername}
              onFeaturesChange={handleFeaturesChange}
            />
          </div>

          {/* Right column */}
          <div className="lg:sticky lg:top-24 space-y-6">
            <AnimatePresence mode="wait">
              {/* Idle */}
              {!loading && !result && !error && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProfilePreviewPanel
                    features={features}
                    hasAnyInput={hasAnyInput}
                    hasAnalyzed={false}
                  />
                </motion.div>
              )}

              {/* Error */}
              {error && !loading && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="card border-suspicious-border bg-suspicious-subtle p-5 flex items-start gap-3"
                >
                  <AlertCircle
                    size={16}
                    className="text-suspicious-text mt-0.5 shrink-0"
                  />
                  <div>
                    <div className="text-[13px] font-medium text-suspicious-text mb-1">
                      Analysis failed
                    </div>
                    <div className="text-[13px] text-text-secondary">
                      {error}
                    </div>
                    <button
                      onClick={handleRetry}
                      className="mt-3 text-[12px] font-semibold text-accent hover:underline"
                    >
                      Try again
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Result */}
              {result && !loading && (
                <PredictionCard
                  key="result"
                  result={result}
                  username={analyzedUsername}
                />
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Download Report bar */}
        {result && explanation && analyzedFeatures && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-xl border border-border bg-bg-muted/40"
          >
            <div>
              <div className="text-[13px] font-semibold text-text-primary">
                Analysis complete
              </div>
              <div className="text-[12px] text-text-secondary mt-0.5">
                Download a full PDF report with all inputs and feature
                contributions.
              </div>
            </div>
            <button
              onClick={handleDownloadReport}
              className="btn btn-primary !rounded-full group"
            >
              <Download size={14} />
              Download Report
            </button>
          </motion.div>
        )}

        {/* SHAP explanation */}
        {explanation && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-12"
          >
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 size={16} className="text-coral" />
              <span className="text-[13px] font-medium text-text-primary">
                Why was this prediction made?
              </span>
            </div>
            <ShapChart explanation={explanation} />
          </motion.div>
        )}
      </div>

      {/* Detection engine info strip */}
      <EngineInfoStrip />
    </div>
  );
}