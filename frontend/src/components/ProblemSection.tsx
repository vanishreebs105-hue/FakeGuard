import { useState } from "react";
import { motion } from "framer-motion";

const problems = [
  { n: "01", title: "Fake Profiles", description: "Accounts created to impersonate real people or fabricate an identity." },
  { n: "02", title: "Spam Accounts", description: "Mass-created accounts designed for automated messaging and link distribution." },
  { n: "03", title: "Impersonation", description: "Cloned accounts that mimic legitimate profiles to deceive followers." },
  { n: "04", title: "Social Engineering", description: "Fake accounts used to manipulate users into revealing sensitive information." },
  { n: "05", title: "Fraudulent Engagement", description: "Artificially inflated followers, likes, and engagement on influencer accounts." },
  { n: "06", title: "Bot Activity", description: "Automated accounts that mimic human behavior at scale to spread content." },
];

function Row({ p, i }: { p: typeof problems[number]; i: number }) {
  const [hover, setHover] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.06, duration: 0.5 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="grid grid-cols-[52px_1fr] sm:grid-cols-[72px_1fr] gap-6 py-6 border-t border-border cursor-default"
    >
      <motion.div
        animate={{ x: hover ? 4 : 0, color: hover ? "#5a6f37" : "#a3a6ae" }}
        transition={{ duration: 0.25 }}
        className="font-mono text-xl sm:text-2xl font-bold pt-0.5"
      >
        {p.n}
      </motion.div>
      <motion.div animate={{ x: hover ? 4 : 0 }} transition={{ duration: 0.3 }}>
        <h3 className="text-[17px] sm:text-[19px] font-semibold tracking-tight text-text-primary mb-1.5">
          {p.title}
        </h3>
        <p className="text-[14px] text-text-secondary leading-relaxed max-w-xl">
          {p.description}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function ProblemSection() {
  return (
    <section className="bg-bg-base">
      <div className="container-content py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] gap-12 lg:gap-16">
          {/* Light olive left panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-24 self-start"
          >
            <div
              className="rounded-2xl p-7 md:p-9 relative overflow-hidden"
              style={{ background: "#dfe4c9" }}
            >
              {/* Soft olive glow */}
              <div
                aria-hidden
                className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-60"
                style={{
                  background:
                    "radial-gradient(circle, rgba(122, 168, 110, 0.55) 0%, transparent 70%)",
                }}
              />
              {/* Faint grid overlay */}
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(71,90,44,0.6) 1px, transparent 1px)",
                  backgroundSize: "60px 100%",
                }}
              />

              <div className="relative">
                <div className="text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-[#5a6f37] mb-6">
                  The Problem
                </div>
                <h2 className="text-[26px] md:text-[34px] font-semibold tracking-tight leading-[1.15] text-text-primary mb-6 text-balance">
                  Fake accounts aren't edge cases.
                </h2>
                <p className="text-[14.5px] text-text-secondary leading-relaxed">
                  They degrade trust, distort engagement, and enable a wide
                  range of abuse patterns. Detecting them reliably requires
                  analyzing signals that distinguish them from genuine users.
                </p>
                <div className="mt-8 pt-6 border-t border-[#a8b48c] flex items-center gap-3">
                  <span className="text-[11px] font-mono text-[#5a6f37] uppercase tracking-wider">
                    Patterns analyzed
                  </span>
                  <span className="ml-auto text-[13px] font-mono font-semibold text-[#475a2c]">
                    06
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial rows (unchanged) */}
          <div className="border-b border-border">
            {problems.map((p, i) => (
              <Row key={p.n} p={p} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}