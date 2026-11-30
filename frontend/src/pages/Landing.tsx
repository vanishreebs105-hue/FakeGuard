import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Hero } from "../components/Hero";
import { HighlightsStrip } from "../components/HighlightsStrip";
import { ProblemSection } from "../components/ProblemSection";
import { ProcessSection } from "../components/ProcessSection";

/* Terminal-style technical proof block */
function TechCallout() {
  const json = `{
  "prediction": 1,
  "label": "Fake",
  "confidence": 0.99,
  "risk_level": "high",
  "top_features": [
    { "feature": "profile_pic",      "shap": +0.281 },
    { "feature": "follower_ratio",   "shap": +0.164 },
    { "feature": "num_posts",        "shap": +0.098 }
  ]
}`;

  return (
    <section className="bg-bg-base border-y border-border">
      <div className="container-content py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <div className="text-2xs font-semibold uppercase tracking-[0.16em] text-coral mb-4">
              Real Output
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1] text-text-primary mb-5 text-balance">
              Every prediction comes with its reasoning.
            </h2>
            <p className="text-[16px] text-text-secondary leading-relaxed mb-6 max-w-lg">
              FakeGuard doesn't just return a verdict. Each result includes a
              confidence score, a calibrated risk level, and the specific
              features that pushed the model toward its decision.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/analyze" className="btn btn-primary">
                Try it live
                <ArrowRight size={15} />
              </Link>
              <Link to="/model" className="btn btn-secondary">
                See the model
              </Link>
            </div>
          </motion.div>

          {/* Right: terminal block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl overflow-hidden border border-border shadow-elevated bg-[#14161a]"
          >
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#fbbf24]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
              <span className="ml-4 text-[11px] font-mono text-white/40 tracking-wide">
                POST /api/predict → 200 OK
              </span>
            </div>
            {/* Terminal body */}
            <pre className="p-5 md:p-6 text-[11.5px] md:text-[12.5px] leading-relaxed font-mono text-emerald-300/90 overflow-x-auto">
              {json}
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Landing() {
  return (
    <div>
      {/* 1. HERO — deep teal, 3D shield (unchanged) */}
      <Hero />

      {/* 2. TRUST STRIP — mono metrics row */}
      <HighlightsStrip />

      {/* 3. THE PROBLEM — split: dark panel + editorial rows */}
      <ProblemSection />

      {/* 4. HOW IT WORKS — dark band, connected flow */}
      <ProcessSection />

      {/* 5. TECHNICAL PROOF — terminal-style callout */}
      <TechCallout />

      {/* 6. FINAL CTA */}
      <section className="bg-bg-sage">
        <div className="container-content py-20 md:py-24 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="eyebrow mb-3">Get Started</div>
            <h2 className="heading-2 mb-4 text-balance">
              Run an analysis on any Instagram account.
            </h2>
            <p className="lede mb-8 text-pretty">
              Enter account characteristics and receive a classification with
              full explanation of the contributing factors.
            </p>
            <Link to="/analyze" className="btn btn-primary btn-lg group">
              Analyze an Account
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}