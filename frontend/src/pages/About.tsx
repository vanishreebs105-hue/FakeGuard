import { Link } from "react-router-dom";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { ArrowRight, Sparkles, ChevronDown, ChevronUp } from "lucide-react";

function DirectionalCard({
  children,
  direction,
  delay = 0,
}: {
  children: ReactNode;
  direction: "left" | "right";
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        inView
          ? { opacity: 1, x: 0 }
          : { opacity: 0, x: direction === "left" ? -80 : 80 }
      }
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mb-6"
    >
      {children}
    </motion.div>
  );
}

function CollapsibleCard({
  n,
  category,
  title,
  paragraphs,
  tint,
  border,
  tagColor,
}: {
  n: string;
  category: string;
  title: string;
  paragraphs: ReactNode[];
  tint: string;
  border: string;
  tagColor: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = paragraphs.length > 1;
  const firstPara = paragraphs[0];
  const restParas = paragraphs.slice(1);

  return (
    <div
      className="rounded-2xl border overflow-hidden relative"
      style={{
        background: tint,
        borderColor: border,
        boxShadow: "0 10px 30px -18px rgba(20, 22, 26, 0.12)",
      }}
    >
      <div
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{ background: tagColor, opacity: 0.9 }}
      />

      <div className="pl-8 pr-7 md:pl-10 md:pr-10 py-7 md:py-9">
        <div className="flex items-center gap-3 mb-4">
          <span
            className="text-[11px] font-mono font-semibold tracking-widest uppercase"
            style={{ color: tagColor }}
          >
            {n} / {category}
          </span>
          <span
            className="flex-1 h-px"
            style={{
              background: `linear-gradient(90deg, ${tagColor}50, transparent)`,
            }}
          />
        </div>

        <h3 className="text-xl sm:text-2xl md:text-[28px] font-semibold tracking-tight leading-[1.2] text-text-primary mb-5 text-balance">
          {title}
        </h3>

        <div className="text-[15px] md:text-[16px] text-text-secondary leading-relaxed max-w-3xl">
          {firstPara}
        </div>

        <AnimatePresence initial={false}>
          {expanded && restParas.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-4 text-[15px] md:text-[16px] text-text-secondary leading-relaxed max-w-3xl pt-4">
                {restParas.map((p, i) => (
                  <div key={i}>{p}</div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {hasMore && (
          <button
            onClick={() => setExpanded((v) => !v)}
            className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold transition-opacity hover:opacity-75"
            style={{ color: tagColor }}
          >
            {expanded ? (
              <>
                <ChevronUp size={14} />
                Read less
              </>
            ) : (
              <>
                <ChevronDown size={14} />
                Read more
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

interface SectionData {
  n: string;
  category: string;
  title: string;
  paragraphs: ReactNode[];
  direction: "left" | "right";
  tint: string;
  border: string;
  tagColor: string;
}

const sections: SectionData[] = [
  {
    n: "01",
    category: "Context",
    title: "Fake accounts are not a niche problem.",
    direction: "left",
    tint: "linear-gradient(135deg, #fef5e0 0%, #ffffff 70%)",
    border: "rgba(217, 119, 6, 0.30)",
    tagColor: "#b45309",
    paragraphs: [
      <>
        They impersonate real people, inflate engagement metrics, enable
        coordinated spam, and serve as infrastructure for social engineering.
        Every large social platform deals with them — but the signals that
        separate a fake account from a genuine one are subtle, distributed,
        and easy to miss at scale.
      </>,
      <>
        Most of those signals live in the structure of the account: what it
        looks like, what it does, what it links to, and how it behaves
        relative to the accounts around it. That's where FakeGuard focuses.
      </>,
    ],
  },
  {
    n: "02",
    category: "Approach",
    title: "A classifier that shows its work.",
    direction: "right",
    tint: "linear-gradient(135deg, #e8f1f1 0%, #ffffff 70%)",
    border: "rgba(15, 58, 63, 0.30)",
    tagColor: "#0f3a3f",
    paragraphs: [
      <>
        FakeGuard analyzes eleven measurable characteristics of an Instagram
        account — profile presence, follower and following counts, username
        composition, bio activity, privacy status, and structural ratios
        derived from these.
      </>,
      <>
        Those characteristics are transformed through a{" "}
        <strong className="text-text-primary">
          quantum-inspired feature encoder
        </strong>{" "}
        that maps them into a richer representation, and then passed to a
        gradient-boosted classifier that estimates the probability an account
        exhibits patterns associated with fraud.
      </>,
      <>
        Every prediction comes with a per-feature explanation, produced with
        SHAP. That means the system doesn't just say "suspicious" — it tells
        you <em>which characteristics drove that judgment and by how much.</em>
      </>,
    ],
  },
  {
    n: "03",
    category: "Method",
    title: 'Why "quantum-inspired" — and what that actually means.',
    direction: "left",
    tint: "linear-gradient(135deg, #efe9fc 0%, #ffffff 70%)",
    border: "rgba(124, 58, 237, 0.30)",
    tagColor: "#7c3aed",
    paragraphs: [
      <>
        Quantum machine learning uses mathematical transformations that map
        classical data into higher-dimensional spaces, where patterns that are
        hard to separate in the original representation become easier to
        distinguish.
      </>,
      <>
        Running those transformations on real quantum hardware is impractical
        today. But the <em>mathematics</em> of quantum feature encoding can be
        reproduced on classical computers — a well-established research
        direction in the NISQ era.
      </>,
      <>
        FakeGuard applies one such technique:{" "}
        <strong className="text-text-primary">angle encoding</strong> combined
        with{" "}
        <strong className="text-text-primary">
          interaction-inspired terms
        </strong>
        . Our eleven base features become fifteen engineered features, then
        fifty-one encoded features. The classifier trains on that enriched
        representation.
      </>,
      <span key="note" className="block mt-2 text-[14.5px] text-text-muted italic">
        This is not quantum computing. It's the mathematical idea behind
        quantum feature maps, adapted to classical hardware.
      </span>,
    ],
  },
  {
    n: "04",
    category: "Honesty",
    title: "What FakeGuard is — and isn't.",
    direction: "right",
    tint: "linear-gradient(135deg, #fdeadf 0%, #ffffff 70%)",
    border: "rgba(161, 74, 44, 0.30)",
    tagColor: "#8a2c1c",
    paragraphs: [
      <>
        FakeGuard produces{" "}
        <strong className="text-text-primary">
          model-based risk assessments
        </strong>{" "}
        — not definitive proof. A high-confidence "fake" verdict means the
        account's characteristics closely match patterns observed in
        fraudulent accounts during training. It does not mean the account is
        certainly fraudulent.
      </>,
      <>
        The system analyzes user-provided characteristics. It does not connect
        to Instagram, does not scrape accounts, and does not store any
        personal credentials. What it does store is a log of your own
        analyses — for your own reference.
      </>,
      <>
        We believe a detection system is only useful if it can be inspected.
        Every prediction FakeGuard makes is human-readable and reviewable. If
        you can't see <em>why</em> a decision was reached, you shouldn't trust
        it.
      </>,
    ],
  },
  {
    n: "05",
    category: "Ahead",
    title: "Where this could go.",
    direction: "left",
    tint: "linear-gradient(135deg, #e6f2e6 0%, #ffffff 70%)",
    border: "rgba(54, 80, 38, 0.30)",
    tagColor: "#365026",
    paragraphs: [
      <>
        The current implementation is a complete, working pipeline — trained
        on a balanced corpus, evaluated on held-out test data, served through
        a real backend, and presented through this interface. It works, and it
        can be verified.
      </>,
      <>
        From here, the natural directions are richer: integrating live account
        data through platform-permitted APIs, expanding the feature set to
        include behavioral and temporal signals, exploring graph-based
        detection using follower networks, and moving toward deep-learning
        architectures that can learn patterns we didn't hand-engineer.
      </>,
      <>
        But the core idea stays the same: build a system that can spot what
        doesn't look right — and show you exactly why.
      </>,
    ],
  },
];

export function About() {
  return (
    <div className="bg-bg-base">
      {/* ═══════════════════════════════════════════
          HERO — very light olive background
         ═══════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #f4f6ed 0%, #eef1e6 50%, #f4f6ed 100%)",
        }}
      >
        {/* Soft olive glows */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 70% at 85% 15%, rgba(168,180,140,0.30) 0%, transparent 65%), radial-gradient(ellipse 55% 60% at 5% 90%, rgba(223,228,201,0.35) 0%, transparent 60%)",
          }}
        />

        {/* Subtle olive grid pattern */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(71,90,44,0.08) 1px, transparent 1px), linear-gradient(0deg, rgba(71,90,44,0.04) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            opacity: 0.6,
            maskImage:
              "linear-gradient(180deg, black 0%, black 60%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, black 0%, black 60%, transparent 100%)",
          }}
        />

        {/* Accent dots */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(rgba(90,111,55,0.35) 1.2px, transparent 1.2px)",
            backgroundSize: "80px 80px",
            backgroundPosition: "0 0",
          }}
        />

        <div className="container-content relative pt-20 pb-24 md:pt-24 md:pb-28">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xs font-semibold uppercase tracking-[0.18em] text-olive-700">
                About FakeGuard
              </span>
              <span className="w-8 h-px bg-olive-700/40" />
              <Sparkles size={12} className="text-olive-600" />
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-[56px] font-semibold tracking-tight leading-[1.05] text-text-primary mb-7 text-balance">
              Instagram wasn't designed for
              <br />
              fake accounts. We trained a
              <br />
              system that notices them.
            </h1>

            <p className="text-[17px] md:text-lg text-text-secondary leading-relaxed max-w-2xl text-pretty">
              FakeGuard is a final-year engineering project that studies how
              machine learning can identify fraudulent Instagram accounts from
              their measurable characteristics — and how quantum-inspired
              feature representations can make that detection more reliable.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-text-muted text-[12px] font-mono">
              <span>Final Year Research</span>
              <span className="w-6 h-px bg-border-strong" />
              <span>Quantum-Inspired ML</span>
              <span className="w-6 h-px bg-border-strong" />
              <span>Explainable Detection</span>
            </div>
          </div>
        </div>

        {/* Olive hairline */}
        <div
          aria-hidden
          className="absolute bottom-0 left-0 right-0 h-[3px]"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, #5a6f37 20%, #748c47 50%, #5a6f37 80%, transparent 100%)",
          }}
        />
      </section>

      {/* ═══════════════════════════════════════════
          BODY — directional cards
         ═══════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.20] blur-3xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(168,180,140,0.45) 0%, transparent 70%)",
          }}
        />

        <div className="container-content py-20 md:py-24 relative">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-14 text-center"
            >
              <div className="eyebrow mb-3 !text-olive-700">The Story</div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary mb-3 text-balance">
                Five things worth knowing about this project.
              </h2>
              <p className="text-[15px] text-text-secondary leading-relaxed max-w-xl mx-auto">
                Scroll to see each idea in motion — context, approach, method,
                honesty, and what comes next.
              </p>
            </motion.div>

            {sections.map((s, idx) => (
              <DirectionalCard
                key={s.n}
                direction={s.direction}
                delay={idx * 0.05}
              >
                <CollapsibleCard
                  n={s.n}
                  category={s.category}
                  title={s.title}
                  paragraphs={s.paragraphs}
                  tint={s.tint}
                  border={s.border}
                  tagColor={s.tagColor}
                />
              </DirectionalCard>
            ))}
          </div>
        </div>
      </section>

      {/* Signature line */}
      <section className="border-t border-border">
        <div className="container-content py-14">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <div className="text-[11px] font-mono font-semibold tracking-widest text-olive-700 uppercase mb-2">
                Final Year Research Project
              </div>
              <div className="text-[15px] text-text-primary font-medium">
                Quantum-Inspired Machine Learning for Instagram Fake Account
                Detection
              </div>
            </div>
            <div className="text-[12px] text-text-muted font-mono">
              FakeGuard · 2026
            </div>
          </div>
        </div>
      </section>

      {/* CTA — warm amber band */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #f8dfbe 0%, #fbd9a8 45%, #f7c994 100%)",
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(120,53,15,0.9) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="container-content relative py-16 md:py-20">
          <div className="max-w-2xl">
            <div className="text-2xs font-semibold uppercase tracking-[0.18em] text-[#7c2d12] mb-3">
              See it work
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#4a1e08] mb-5 text-balance">
              Run the model on a real account.
            </h2>
            <p className="text-[16px] text-[#5c3419] leading-relaxed mb-8 max-w-xl">
              Enter account characteristics and receive a full prediction with
              feature-level explanation. Everything you see is generated live
              by the trained model.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/analyze"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#4a1e08] text-white text-[14px] font-semibold hover:bg-[#3d1806] transition-colors group"
              >
                Analyze an Account
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                to="/model"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#7c2d12]/25 text-[#4a1e08] text-[14px] font-semibold hover:bg-[#7c2d12]/8 transition-colors"
              >
                View Model
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}